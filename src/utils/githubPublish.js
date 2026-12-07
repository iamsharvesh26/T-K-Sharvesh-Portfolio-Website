/**
 * UTF-8 safe base64 encoder for GitHub Contents API payloads.
 */
function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export const DEFAULT_GITHUB_CONFIG = {
  owner: 'iamsharvesh26',
  repo: 'T-K-Sharvesh-Portfolio-Website',
  branch: 'main',
  filePath: 'public/portfolio-data.json',
};

/**
 * Verifies token & repo write permission.
 */
export async function testGitHubConnection({ owner, repo, token }) {
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `GitHub API returned ${res.status}`);
  }

  const repoInfo = await res.json();
  if (repoInfo.permissions && !repoInfo.permissions.push) {
    throw new Error('Token is valid, but lacks write (Contents: Read & Write) permission on this repository.');
  }

  return repoInfo;
}

/**
 * Commits updated portfolio-data.json directly to GitHub,
 * triggering GitHub Actions to rebuild & update the hosted site by default.
 */
export async function publishPortfolioToGitHub({
  owner,
  repo,
  branch,
  filePath,
  token,
  data,
  commitMessage = 'Update portfolio content via Admin Edit Page',
}) {
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;

  // 1. Fetch existing file SHA if present
  let existingSha = undefined;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
    },
  });

  if (getRes.ok) {
    const existing = await getRes.json();
    existingSha = existing.sha;
  } else if (getRes.status !== 404) {
    const err = await getRes.json().catch(() => ({}));
    throw new Error(err.message || `Failed reading ${filePath} (${getRes.status})`);
  }

  // 2. Commit updated JSON
  const content = encodeBase64Utf8(JSON.stringify(data, null, 2) + '\n');
  const putRes = await fetch(apiUrl, {
    method: 'PUT',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: commitMessage,
      content,
      branch,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!putRes.ok) {
    const err = await putRes.json().catch(() => ({}));
    throw new Error(err.message || `Publish failed with HTTP ${putRes.status}`);
  }

  return putRes.json();
}
