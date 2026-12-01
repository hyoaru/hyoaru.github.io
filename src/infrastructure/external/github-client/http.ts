import axios from "axios";
import type {
  Commit,
  Contribution,
  Event,
  GithubClient,
  User,
} from "./interface";

type HttpActor = {
  id: number;
  login: string;
  avatar_url: string;
};

type HttpRepository = {
  id: number;
  name: string;
  url: string;
};

type HttpEvent = {
  id: string;
  type: string;
  actor: HttpActor;
  repo: HttpRepository;
  created_at: string;
  payload?: {
    ref?: string;
    size?: number;
    commits?: Array<{ sha: string; message: string }>;
  };
};

export type HttpUser = {
  login: string;
  public_repos: number;
  company?: string;
  location?: string;
  hireable?: boolean;
  created_at: string;
  updated_at: string;
};

type HttpContribution = {
  date: string;
  count: number;
  level: number;
};

type HttpContributions = {
  total: Record<string, number>;
  contributions: HttpContribution[];
};

export class HttpGithubClient implements GithubClient {
  public async getUserEvents(username: string): Promise<Event[]> {
    const { data } = await axios.get<HttpEvent[]>(
      `https://api.github.com/users/${username}/events`,
    );

    const events = data.map((event) => ({
      id: event.id,
      type: event.type,
      actor: {
        id: event.actor.id,
        username: event.actor.login,
        avatarUrl: event.actor.avatar_url,
      },
      repository: {
        id: event.repo.id,
        name: event.repo.name,
        url: event.repo.url,
      },
      createdAt: new Date(event.created_at),
      payload: event.payload
        ? {
            ref: event.payload.ref,
            size: event.payload.size,
            commits: (event.payload.commits ?? []).map((commit) => ({
              sha: commit.sha,
              message: commit.message,
            })),
          }
        : undefined,
    }));

    return events;
  }

  public async getUserInformation(username: string): Promise<User> {
    const { data } = await axios.get<HttpUser>(
      `https://api.github.com/users/${username}`,
    );

    return {
      username: data.login,
      publicRepositories: data.public_repos,
      company: data.company,
      location: data.location,
      hireable: data.hireable,
      createdAt: new Date(data.created_at),
      updatedAt: data.updated_at,
    };
  }

  public async getLatestCommit(
    repository: string,
    branch: string | null,
  ): Promise<Commit | null> {
    try {
      const { data } = await axios.get<
        Array<{ sha: string; commit: { message: string } }>
      >(
        `https://api.github.com/repos/${repository}/commits?per_page=1${branch ? `&sha=${branch}` : ""}`,
      );

      const latest = data[0];
      if (!latest) return null;

      return { sha: latest.sha, message: latest.commit.message };
    } catch {
      return null;
    }
  }

  public async getUserContributions(username: string): Promise<Contribution[]> {
    const { data } = await axios.get<HttpContributions>(
      `https://github-contributions-api.jogruber.de/v4/${username}`,
    );

    return data.contributions;
  }
}
