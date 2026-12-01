import {
  type GitRepository,
  GitRepositoryError,
  GitRepositoryNoRecentCommitError,
} from "@/application/ports/git-repository";
import { GitCommit, GitUser } from "@/domain/entities";
import type { GitContribution } from "@/domain/value-objects";
import type { GithubClient } from "@/infrastructure/external/github-client";

export class GithubGitRepository implements GitRepository {
  private githubClient: GithubClient;

  public constructor(githubClient: GithubClient) {
    this.githubClient = githubClient;
  }

  public async getUserInformation(username: string): Promise<GitUser> {
    try {
      const response = await this.githubClient.getUserInformation(username);

      return new GitUser({
        username: response.username,
        publicRepositories: response.publicRepositories,
        company: response.company,
        location: response.location,
        hireable: response.hireable,
        createdAt: response.createdAt,
        updatedAt: response.updatedAt,
      });
    } catch (error) {
      if (error instanceof GitRepositoryError) {
        throw error;
      }

      const message = error instanceof Error ? error.message : String(error);
      throw new GitRepositoryError(`Get user information error: ${message}`, {
        cause: error,
      });
    }
  }

  public async getRecentCommit(username: string): Promise<GitCommit> {
    try {
      const response = await this.githubClient.getUserEvents(username);

      const recentPushEvent = response.find(
        (event) => event.type === "PushEvent",
      );

      if (!recentPushEvent)
        throw new GitRepositoryNoRecentCommitError(username);

      const commits = recentPushEvent.payload?.commits ?? [];
      const latest = commits.at(-1);
      const branch =
        recentPushEvent.payload?.ref?.replace(/^refs\/heads\//, "") ?? null;
      const repository = recentPushEvent.repository.name;

      // The events feed omits commit details, so fetch the tip directly.
      // A failure here degrades to the event data, never to an error.
      const tip = await this.githubClient.getLatestCommit(repository, branch);

      return new GitCommit({
        id: recentPushEvent.id,
        username: recentPushEvent.actor.username,
        createdAt: recentPushEvent.createdAt,
        repository,
        message:
          tip?.message.split("\n")[0].trim() ||
          latest?.message.split("\n")[0].trim() ||
          null,
        branch,
        sha: tip?.sha ?? latest?.sha ?? null,
      });
    } catch (error) {
      if (error instanceof GitRepositoryError) {
        throw error;
      }

      const message = error instanceof Error ? error.message : String(error);
      throw new GitRepositoryError(`Get recent commit error: ${message}`, {
        cause: error,
      });
    }
  }

  public async getContributions(username: string): Promise<GitContribution[]> {
    try {
      return await this.githubClient.getUserContributions(username);
    } catch (error) {
      if (error instanceof GitRepositoryError) {
        throw error;
      }

      const message = error instanceof Error ? error.message : String(error);
      throw new GitRepositoryError(`Get contributions error: ${message}`, {
        cause: error,
      });
    }
  }
}
