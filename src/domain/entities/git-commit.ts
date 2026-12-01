interface GitCommitProps {
  id: string;
  username: string;
  repository: string;
  createdAt: Date;
  message: string | null;
  branch: string | null;
  sha: string | null;
}

export class GitCommit {
  public readonly id: string;
  public readonly username: string;
  public readonly repository: string;
  public readonly createdAt: Date;
  public readonly message: string | null;
  public readonly branch: string | null;
  public readonly sha: string | null;

  public constructor(init: GitCommitProps) {
    this.id = init.id;
    this.username = init.username;
    this.repository = init.repository;
    this.createdAt = init.createdAt;
    this.message = init.message;
    this.branch = init.branch;
    this.sha = init.sha;
  }
}
