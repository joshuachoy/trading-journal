// GitHub Contents API integration for reading/writing JSON data files.

interface GitHubConfig {
  token: string;
  owner: string;
  repo: string;
  branch: string;
}

class GitHubAPI {
  private config: GitHubConfig | null = null;
  private baseUrl = 'https://api.github.com';

  setConfig(token: string, owner: string, repo: string, branch: string) {
    this.config = { token, owner, repo, branch };
    localStorage.setItem('github_config', JSON.stringify({ token, owner, repo, branch }));
  }

  getConfig(): GitHubConfig | null {
    if (this.config) return this.config;
    const stored = localStorage.getItem('github_config');
    if (stored) {
      this.config = JSON.parse(stored);
      return this.config;
    }
    return null;
  }

  clearConfig() {
    this.config = null;
    localStorage.removeItem('github_config');
  }

  private getHeaders() {
    const config = this.getConfig();
    if (!config) throw new Error('GitHub config not set');
    return {
      Authorization: `token ${config.token}`,
      'Content-Type': 'application/json',
      Accept: 'application/vnd.github.v3+json',
    };
  }

  private contentsUrl(path: string) {
    const config = this.getConfig();
    if (!config) throw new Error('GitHub config not set');
    return `${this.baseUrl}/repos/${config.owner}/${config.repo}/contents/${path}?ref=${config.branch}`;
  }

  async readFile(path: string): Promise<string | null> {
    const response = await fetch(this.contentsUrl(path), { headers: this.getHeaders() });

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error(`Failed to read ${path}: ${response.statusText}`);
    }

    const data = await response.json();
    // GitHub returns base64-encoded content with newlines; decode as UTF-8.
    return decodeURIComponent(escape(atob(data.content)));
  }

  async writeFile(path: string, content: string, message: string): Promise<void> {
    const config = this.getConfig();
    if (!config) throw new Error('GitHub config not set');

    let sha: string | undefined;
    const existing = await fetch(this.contentsUrl(path), { headers: this.getHeaders() });
    if (existing.ok) {
      const data = await existing.json();
      sha = data.sha;
    }

    const url = `${this.baseUrl}/repos/${config.owner}/${config.repo}/contents/${path}`;
    const body = {
      message,
      content: btoa(unescape(encodeURIComponent(content))),
      branch: config.branch,
      ...(sha && { sha }),
    };

    const response = await fetch(url, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => null);
      throw new Error(`Failed to write ${path}: ${err?.message || response.statusText}`);
    }
  }

  async deleteFile(path: string, message: string): Promise<void> {
    const config = this.getConfig();
    if (!config) throw new Error('GitHub config not set');

    const getResponse = await fetch(this.contentsUrl(path), { headers: this.getHeaders() });
    if (!getResponse.ok) {
      if (getResponse.status === 404) return; // Already gone.
      throw new Error(`File not found: ${path}`);
    }
    const data = await getResponse.json();

    const url = `${this.baseUrl}/repos/${config.owner}/${config.repo}/contents/${path}`;
    const response = await fetch(url, {
      method: 'DELETE',
      headers: this.getHeaders(),
      body: JSON.stringify({ message, sha: data.sha, branch: config.branch }),
    });

    if (!response.ok) {
      throw new Error(`Failed to delete ${path}: ${response.statusText}`);
    }
  }

  async listFiles(path: string): Promise<string[]> {
    const response = await fetch(this.contentsUrl(path), { headers: this.getHeaders() });

    if (!response.ok) {
      if (response.status === 404) return [];
      throw new Error(`Failed to list ${path}: ${response.statusText}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data.map((f: { name: string }) => f.name) : [];
  }

  async readJSON<T>(path: string): Promise<T | null> {
    const content = await this.readFile(path);
    if (content === null) return null;
    return JSON.parse(content) as T;
  }

  async writeJSON<T>(path: string, data: T, message: string): Promise<void> {
    await this.writeFile(path, JSON.stringify(data, null, 2) + '\n', message);
  }
}

export const githubAPI = new GitHubAPI();
