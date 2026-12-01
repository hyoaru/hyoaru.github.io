export interface Actor {
  id: number;
  username: string;
  avatarUrl: string;
}

export interface Repository {
  id: number;
  name: string;
  url: string;
}

export interface Event {
  id: string;
  type: string;
  actor: Actor;
  repository: Repository;
  createdAt: Date;
  payload?: {
    ref?: string;
    size?: number;
    commits?: Array<{ sha: string; message: string }>;
  };
}

export interface User {
  username: string;
  publicRepositories: number;
  company?: string;
  location?: string;
  hireable?: boolean;
  createdAt: Date;
  updatedAt: string;
}

export interface Contribution {
  date: string;
  count: number;
  level: number;
}

export interface Commit {
  sha: string;
  message: string;
}

export interface GithubClient {
  getUserEvents(username: string): Promise<Event[]>;
  getUserInformation(username: string): Promise<User>;
  getUserContributions(username: string): Promise<Contribution[]>;
  getLatestCommit(repository: string, branch: string | null): Promise<Commit | null>;
}
