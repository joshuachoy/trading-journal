// GitHub API integration for reading/writing JSON files

interface GitHubConfig {
  token: string;
  owner: string;
  repo: string;
}



class GitHubAPI {
  private config: GitHubConfig | null = null;
  private baseUrl = 'https://api.github.com';

  setConfig(token: string, owner: string, repo: string) {
    this.config = { token, owner, repo };
    localStorage.setItem('github_config', JSON.stringify({ token, owner, repo }));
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

  async readFile(path: string): Promise<string | null> {
    const config = this.getConfig();
    if (!config) throw new Error('GitHub config not set');

    const url = `${this.baseUrl}/repos/${config.owner}/${config.repo}/contents/${path}`;
    const response = await fetch(url, {
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null; // File doesn't exist
      }
      throw new Error(`Failed to read file: ${response.statusText}`);
    }

    const data = await response.json();
    // GitHub returns base64 encoded content
    return atob(data.content);
  }

  async writeFile(path: string, content: string, message: string): Promise<void> {
    const config = this.getConfig();
    if (!config) throw new Error('GitHub config not set');

    // First, try to get the current file to get its SHA
    let sha = undefined;
    try {
      const url = `${this.baseUrl}/repos/${config.owner}/${config.repo}/contents/${path}`;
      const response = await fetch(url, {
        headers: this.getHeaders(),
      });
      if (response.ok) {
        const data = await response.json();
        sha = data.sha;
      }
    } catch (e) {
      // File doesn't exist, that's fine
    }

    const url = `${this.baseUrl}/repos/${config.owner}/${config.repo}/contents/${path}`;
    const body = {
      message,
      content: btoa(content), // Base64 encode
      ...(sha && { sha }),
    };

    const response = await fetch(url, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`Failed to write file: ${response.statusText}`);
    }
  }

  async deleteFile(path: string, message: string): Promise<void> {
    const config = this.getConfig();
    if (!config) throw new Error('GitHub config not set');

    // Get the file SHA first
    const url = `${this.baseUrl}/repos/${config.owner}/${config.repo}/contents/${path}`;
    const getResponse = await fetch(url, {
      headers: this.getHeaders(),
    });

    if (!getResponse.ok) {
      throw new Error(`File not found: ${path}`);
    }

    const data = await getResponse.json();

    const body = {
      message,
      sha: data.sha,
    };

    const deleteResponse = await fetch(url, {
      method: 'DELETE',
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });

    if (!deleteResponse.ok) {
      throw new Error(`Failed to delete file: ${deleteResponse.statusText}`);
    }
  }

  async listFiles(path: string): Promise<string[]> {
    const config = this.getConfig();
    if (!config) throw new Error('GitHub config not set');

    const url = `${this.baseUrl}/repos/${config.owner}/${config.repo}/contents/${path}`;
    const response = await fetch(url, {
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 404) {
        return [];
      }
      throw new Error(`Failed to list files: ${response.statusText}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data.map((f: any) => f.name) : [];
  }

  async readJSON<T>(path: string): Promise<T | null> {
    try {
      const content = await this.readFile(path);
      if (content === null) return null;
      return JSON.parse(content);
    } catch (e) {
      console.error(`Failed to read JSON from ${path}:`, e);
      return null;
    }
  }

  async writeJSON<T>(path: string, data: T, message: string): Promise<void> {
    const content = JSON.stringify(data, null, 2);
    await this.writeFile(path, content, message);
  }
}

export const githubAPI = new GitHubAPI();
