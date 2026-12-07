import { useState } from 'react';
import { AlertCircle, ArrowLeft, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import { DEFAULT_GITHUB_CONFIG, verifyGitHubOwner } from '../utils/githubPublish';

export default function AdminLogin({ onAuthenticated, onBack }) {
  const [username, setUsername] = useState('');
  const [token, setToken] = useState('');
  const [rememberDevice, setRememberDevice] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const cleanUser = username.trim();
    const cleanToken = token.trim();

    if (!cleanUser || !cleanToken) {
      setError('Enter both your owner username and GitHub access token.');
      return;
    }

    if (cleanUser.toLowerCase() !== DEFAULT_GITHUB_CONFIG.owner.toLowerCase()) {
      setError(`Unauthorized username. Only "${DEFAULT_GITHUB_CONFIG.owner}" can log in.`);
      return;
    }

    setIsVerifying(true);
    try {
      const { user } = await verifyGitHubOwner({
        expectedOwner: DEFAULT_GITHUB_CONFIG.owner,
        repo: DEFAULT_GITHUB_CONFIG.repo,
        token: cleanToken,
      });

      onAuthenticated({
        username: user.login,
        token: cleanToken,
        rememberDevice,
      });
    } catch (err) {
      setError(err.message || 'Verification failed. Check your GitHub token permissions.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8f9fa] px-4 py-12 text-[#212529] dark:bg-[#070b14] dark:text-slate-100">
      <div className="w-full max-w-md rounded-lg border border-[#dee2e6] bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#0d1424] sm:p-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6c757d] transition hover:text-[#0d3b6e] dark:text-slate-400 dark:hover:text-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </button>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0d3b6e] text-white shadow">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-semibold text-[#212529] dark:text-white">
              Owner Admin Login
            </h1>
            <p className="text-xs text-[#6c757d] dark:text-slate-400">
              Verified via GitHub — only {DEFAULT_GITHUB_CONFIG.owner} can edit &amp; publish
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wide text-[#6c757d] dark:text-slate-400">
              Owner Username
            </label>
            <input
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="iamsharvesh26"
              className="w-full rounded border border-[#dee2e6] bg-white px-3 py-2 text-sm outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900"
            />
          </div>

          <div>
            <label className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wide text-[#6c757d] dark:text-slate-400">
              GitHub Personal Access Token
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="github_pat_..."
              className="w-full rounded border border-[#dee2e6] bg-white px-3 py-2 font-mono text-sm outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-[#495057] dark:text-slate-300">
            <input
              type="checkbox"
              checked={rememberDevice}
              onChange={(e) => setRememberDevice(e.target.checked)}
            />
            Keep me signed in on this browser only
          </label>

          {error && (
            <div className="flex items-start gap-2 rounded border border-rose-300 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isVerifying}
            className="flex w-full items-center justify-center gap-2 rounded bg-[#0d3b6e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c7500a] disabled:opacity-50"
          >
            <ShieldCheck className="h-4 w-4" />
            {isVerifying ? 'Verifying with GitHub...' : 'Sign In as Owner'}
          </button>
        </form>

        <div className="mt-5 rounded border border-[#b6d4f5] bg-[#f0f7ff] p-3.5 text-xs text-[#343a40] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <div className="font-semibold text-[#0d3b6e] dark:text-cyan-300">
            Why GitHub Token Login?
          </div>
          <p className="mt-1 leading-relaxed">
            Static sites have public source code, so hardcoded passwords aren&apos;t safe. Signing in
            with your scoped GitHub token verifies your real identity and lets you publish edits
            straight to the live site.
          </p>
          <a
            href="https://github.com/settings/personal-access-tokens/new"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 font-semibold text-[#005a9e] underline dark:text-cyan-300"
          >
            Create token (Contents: Read &amp; Write on {DEFAULT_GITHUB_CONFIG.repo})
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
