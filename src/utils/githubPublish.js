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
 * Verifies that the token belongs to the repository owner and has push permission.
 */
export async function verifyGitHubOwner({ expectedOwner, repo, token }) {
  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
  };

  const repoRes = await fetch(`https://api.github.com/repos/${expectedOwner}/${repo}`, {
    headers,
  });
  if (!repoRes.ok) {
    const err = await repoRes.json().catch(() => ({}));
    throw new Error(err.message || `Authentication failed (HTTP ${repoRes.status})`);
  }

  const repoInfo = await repoRes.json();
  if (!repoInfo.permissions?.push) {
    throw new Error(
      'Access denied: this token does not have write permission on this repository.'
    );
  }

  // Verify token owner identity when accessible (classic & standard fine-grained PATs)
  let user = { login: expectedOwner };
  const userRes = await fetch('https://api.github.com/user', { headers });
  if (userRes.ok) {
    user = await userRes.json();
    if (!user?.login || user.login.toLowerCase() !== expectedOwner.toLowerCase()) {
      throw new Error(
        `Access denied: token belongs to "${user?.login || 'unknown'}", expected "${expectedOwner}".`
      );
    }
  }

  return { user, repoInfo };
}

/**
 * Verifies token & repo write permission.
 */
export async function testGitHubConnection({ owner, repo, token }) {
  const { repoInfo } = await verifyGitHubOwner({
    expectedOwner: owner,
    repo,
    token,
  });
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
