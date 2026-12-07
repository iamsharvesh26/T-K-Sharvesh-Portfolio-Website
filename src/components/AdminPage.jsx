import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CloudUpload,
  Download,
  ExternalLink,
  FolderKanban,
  Github,
  KeyRound,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
} from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import {
  DEFAULT_GITHUB_CONFIG,
  publishPortfolioToGitHub,
  testGitHubConnection,
} from '../utils/githubPublish';

const GITHUB_SETTINGS_KEY = 'ks_portfolio_gh_config_v1';

const TABS = [
  { id: 'profile', label: 'Profile & Bio' },
  { id: 'ticker', label: 'Ticker & KPIs' },
  { id: 'projects', label: 'Projects' },
  { id: 'internships', label: 'Internships' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'awards', label: 'Awards, Edu & Clubs' },
  { id: 'skills', label: 'Skills' },
];

function InputField({ label, value, onChange, placeholder = '', type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wide text-[#6c757d] dark:text-slate-400">
        {label}
      </span>
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded border border-[#dee2e6] bg-white px-3 py-2 text-sm text-[#212529] outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      />
    </label>
  );
}

function TextareaField({ label, value, onChange, rows = 3 }) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-[11px] font-semibold uppercase tracking-wide text-[#6c757d] dark:text-slate-400">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-[#dee2e6] bg-white px-3 py-2 text-sm text-[#212529] outline-none focus:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      />
    </label>
  );
}

export default function AdminPage({ onClose, authSession, onLogout }) {
  const { data, hasLocalDraft, saveLocalDraft, clearLocalDraft, markPublished } =
    usePortfolioData();

  const [draft, setDraft] = useState(() => structuredClone(data));
  const [activeTab, setActiveTab] = useState('profile');
  const [ghConfig, setGhConfig] = useState(() => {
    let base = { ...DEFAULT_GITHUB_CONFIG, token: '', rememberToken: false };
    try {
      const saved = localStorage.getItem(GITHUB_SETTINGS_KEY);
      if (saved) base = { ...base, ...JSON.parse(saved) };
    } catch {
      // Ignore invalid stored config
    }
    if (authSession?.token) {
      base.token = authSession.token;
    }
    return base;
  });
  const [showGhPanel, setShowGhPanel] = useState(false);
  const [status, setStatus] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    setDraft(structuredClone(data));
  }, [data]);

  const persistGhSettings = (next) => {
    setGhConfig(next);
    const toStore = next.rememberToken
      ? next
      : { ...next, token: '' };
    localStorage.setItem(GITHUB_SETTINGS_KEY, JSON.stringify(toStore));
  };

  const handleSaveLocal = () => {
    saveLocalDraft(draft);
    setStatus({
      type: 'success',
      text: 'Saved local preview! Changes are visible immediately in your browser. Click "Publish Live to GitHub" to update the hosted site for all visitors.',
    });
  };

  const handleReset = () => {
    clearLocalDraft();
    setStatus({
      type: 'info',
      text: 'Reverted local edits back to the currently published portfolio data.',
    });
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2) + '\n'], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleTestConnection = async () => {
    if (!ghConfig.token?.trim()) {
      setStatus({ type: 'error', text: 'Enter your GitHub Personal Access Token first.' });
      return;
    }
    setStatus({ type: 'info', text: 'Testing GitHub repository access...' });
    try {
      const repo = await testGitHubConnection({
        owner: ghConfig.owner.trim(),
        repo: ghConfig.repo.trim(),
        token: ghConfig.token.trim(),
      });
      setStatus({
        type: 'success',
        text: `Connected to ${repo.full_name} with write access! Ready to publish.`,
      });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const handlePublishToGitHub = async () => {
    if (!ghConfig.token?.trim()) {
      setShowGhPanel(true);
      setStatus({
        type: 'error',
        text: 'Please enter a GitHub Personal Access Token (with Contents: Read & Write) in the GitHub Publisher panel below.',
      });
      return;
    }

    setIsPublishing(true);
    setStatus({ type: 'info', text: 'Committing updated portfolio-data.json to GitHub...' });

    try {
      const result = await publishPortfolioToGitHub({
        owner: ghConfig.owner.trim(),
        repo: ghConfig.repo.trim(),
        branch: ghConfig.branch.trim() || 'main',
        filePath: ghConfig.filePath.trim() || 'public/portfolio-data.json',
        token: ghConfig.token.trim(),
        data: draft,
      });

      markPublished(draft);
      setStatus({
        type: 'success',
        text: 'Published to GitHub! GitHub Actions is rebuilding the hosted site (~45–60s) so every visitor sees your changes by default.',
        commitUrl: result?.commit?.html_url,
        actionsUrl: `https://github.com/${ghConfig.owner}/${ghConfig.repo}/actions`,
      });
    } catch (err) {
      setStatus({ type: 'error', text: `Publish failed: ${err.message}` });
    } finally {
      setIsPublishing(false);
    }
  };

  // Helper updaters
  const updateProfile = (field, value) => {
    setDraft((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value },
    }));
  };

  const updateArrayItem = (key, idx, patch) => {
    setDraft((prev) => ({
      ...prev,
      [key]: prev[key].map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  const removeArrayItem = (key, idx) => {
    setDraft((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== idx),
    }));
  };

  const addArrayItem = (key, newItem) => {
    setDraft((prev) => ({
      ...prev,
      [key]: [newItem, ...(prev[key] || [])],
    }));
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#212529] dark:bg-[#070b14] dark:text-slate-100">
      {/* Sticky Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#dee2e6] bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#0b1120]/95">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded border border-[#dee2e6] bg-[#f8f9fa] px-3 py-1.5 text-xs font-semibold text-[#343a40] hover:border-[#005a9e] hover:text-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </button>

            <div>
              <div className="flex items-center gap-2 font-serif text-lg font-semibold text-[#0d3b6e] dark:text-cyan-300">
                <span>Admin Edit Page</span>
                {hasLocalDraft && (
                  <span className="rounded bg-[#fff3e0] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#c7500a]">
                    LOCAL PREVIEW ACTIVE
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#6c757d] dark:text-slate-400">
                Edit content visually &amp; publish directly to GitHub Pages (default for all visitors)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGhPanel((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#343a40] hover:border-[#0d3b6e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub Settings
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 rounded border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#343a40] hover:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              Export JSON
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#6c757d] hover:border-[#c7500a] hover:text-[#c7500a] dark:border-slate-700 dark:bg-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>

            <button
              type="button"
              onClick={handleSaveLocal}
              className="inline-flex items-center gap-1.5 rounded bg-[#005a9e] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0d3b6e]"
            >
              <Save className="h-3.5 w-3.5" />
              Save Preview
            </button>

            <button
              type="button"
              disabled={isPublishing}
              onClick={handlePublishToGitHub}
              className="inline-flex items-center gap-1.5 rounded bg-[#c7500a] px-4 py-1.5 text-xs font-semibold text-white shadow transition hover:bg-[#a84008] disabled:opacity-50"
            >
              <CloudUpload className="h-3.5 w-3.5" />
              {isPublishing ? 'Publishing...' : 'Publish Live to GitHub'}
            </button>

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                title="Sign out & lock Admin page"
                className="inline-flex items-center gap-1.5 rounded border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900 dark:bg-slate-900 dark:text-rose-300"
              >
                <LogOut className="h-3.5 w-3.5" />
                Lock
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-6">
        {/* Status Banner */}
        {status && (
          <div
            className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-md border p-3.5 text-xs sm:text-sm ${
              status.type === 'success'
                ? 'border-[#c8e6c9] bg-[#f2fbf4] text-[#2e7d32] dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                : status.type === 'error'
                ? 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                : 'border-[#b6d4f5] bg-[#e7f1fb] text-[#0d3b6e] dark:border-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-200'
            }`}
          >
            <div className="flex items-center gap-2">
              {status.type === 'error' ? (
                <AlertCircle className="h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              )}
              <span>{status.text}</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              {status.commitUrl && (
                <a
                  href={status.commitUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline"
                >
                  View Commit <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {status.actionsUrl && (
                <a
                  href={status.actionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline"
                >
                  Watch Deploy <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        )}

        {/* GitHub Live Publisher Settings */}
        {showGhPanel && (
          <div className="mb-6 rounded-md border border-[#b6d4f5] border-l-4 border-l-[#0d3b6e] bg-white p-5 shadow-sm dark:border-slate-700 dark:border-l-cyan-400 dark:bg-[#0d1424]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-[#0d3b6e] dark:text-cyan-300" />
                <h2 className="font-serif text-base font-semibold">
                  GitHub Live Publishing Configuration
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#6c757d]">
                Target: {ghConfig.owner}/{ghConfig.repo} ({ghConfig.filePath})
              </span>
            </div>

            <p className="mt-1 text-xs text-[#495057] dark:text-slate-400">
              To make edits reflect on your hosted GitHub Pages website by default for every visitor,
              create a GitHub Fine-Grained Token (
              <a
                href="https://github.com/settings/personal-access-tokens/new"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#005a9e] underline"
              >
                github.com/settings/personal-access-tokens/new
              </a>
              ) scoped only to <strong>{ghConfig.repo}</strong> with{' '}
              <strong>Contents: Read and write</strong>, then paste it below:
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              <InputField
                label="GitHub Owner"
                value={ghConfig.owner}
                onChange={(v) => persistGhSettings({ ...ghConfig, owner: v })}
              />
              <InputField
                label="Repository"
                value={ghConfig.repo}
                onChange={(v) => persistGhSettings({ ...ghConfig, repo: v })}
              />
              <InputField
                label="Branch"
                value={ghConfig.branch}
                onChange={(v) => persistGhSettings({ ...ghConfig, branch: v })}
              />
              <InputField
                label="Personal Access Token"
                type="password"
                value={ghConfig.token}
                onChange={(v) => persistGhSettings({ ...ghConfig, token: v })}
                placeholder="github_pat_..."
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-[#495057] dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={Boolean(ghConfig.rememberToken)}
                  onChange={(e) =>
                    persistGhSettings({ ...ghConfig, rememberToken: e.target.checked })
                  }
                />
                Remember token in this browser only (never committed to GitHub)
              </label>

              <button
                type="button"
                onClick={handleTestConnection}
                className="inline-flex items-center gap-1.5 rounded border border-[#005a9e] px-3 py-1.5 text-xs font-semibold text-[#005a9e] hover:bg-[#e7f1fb] dark:text-cyan-300"
              >
                <Settings className="h-3.5 w-3.5" />
                Test Connection
              </button>
            </div>
          </div>
        )}

        {/* Section Tabs */}
        <div className="mb-5 flex flex-wrap gap-1.5 border-b border-[#dee2e6] pb-3 dark:border-slate-800">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-[#0d3b6e] text-white shadow-sm'
                  : 'border border-[#dee2e6] bg-white text-[#495057] hover:border-[#005a9e] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Profile & Bio */}
        {activeTab === 'profile' && (
          <div className="space-y-4 rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]">
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField
                label="Full Name"
                value={draft.profile.name}
                onChange={(v) => updateProfile('name', v)}
              />
              <InputField
                label="Subtitle / Role & College"
                value={draft.profile.subtitle}
                onChange={(v) => updateProfile('subtitle', v)}
              />
              <InputField
                label="Tagline"
                value={draft.profile.tagline}
                onChange={(v) => updateProfile('tagline', v)}
              />
              <InputField
                label="Location"
                value={draft.profile.location}
                onChange={(v) => updateProfile('location', v)}
              />
              <InputField
                label="Email"
                value={draft.profile.email}
                onChange={(v) => updateProfile('email', v)}
              />
              <InputField
                label="Phone"
                value={draft.profile.phone}
                onChange={(v) => updateProfile('phone', v)}
              />
              <InputField
                label="GitHub URL"
                value={draft.profile.github}
                onChange={(v) => updateProfile('github', v)}
              />
              <InputField
                label="LinkedIn URL"
                value={draft.profile.linkedin}
                onChange={(v) => updateProfile('linkedin', v)}
              />
              <InputField
                label="Blog URL"
                value={draft.profile.blog}
                onChange={(v) => updateProfile('blog', v)}
              />
              <InputField
                label="Rotating Roles (comma separated)"
                value={(draft.profile.roles || []).join(', ')}
                onChange={(v) =>
                  updateProfile(
                    'roles',
                    v
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
              />
            </div>

            <TextareaField
              label="Primary Bio Summary"
              rows={3}
              value={draft.profile.summary}
              onChange={(v) => updateProfile('summary', v)}
            />
            <TextareaField
              label="Secondary Bio Paragraph"
              rows={3}
              value={draft.profile.secondaryBio}
              onChange={(v) => updateProfile('secondaryBio', v)}
            />
            <InputField
              label="Interest Pills (comma separated)"
              value={(draft.interests || []).join(', ')}
              onChange={(v) =>
                setDraft((prev) => ({
                  ...prev,
                  interests: v
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                }))
              }
            />
          </div>
        )}

        {/* Tab 2: Ticker & KPI Chips */}
        {activeTab === 'ticker' && (
          <div className="space-y-6">
            <div className="rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold">Sticky Highlights Ticker</h3>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('tickerItems', { label: 'New Highlight Item', href: '#about' })
                  }
                  className="inline-flex items-center gap-1 rounded bg-[#0d3b6e] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Ticker Item
                </button>
              </div>
              <div className="space-y-2.5">
                {draft.tickerItems.map((item, idx) => (
                  <div key={idx} className="grid items-end gap-2 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <InputField
                        label={`Headline #${idx + 1}`}
                        value={item.label}
                        onChange={(v) => updateArrayItem('tickerItems', idx, { label: v })}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <InputField
                        label="Link Anchor"
                        value={item.href}
                        onChange={(v) => updateArrayItem('tickerItems', idx, { href: v })}
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => removeArrayItem('tickerItems', idx)}
                        className="flex h-9 w-full items-center justify-center rounded border border-rose-200 text-rose-600 hover:bg-rose-50"
                        aria-label="Remove ticker item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]">
              <h3 className="mb-3 font-serif text-lg font-semibold">Hero KPI Stat Chips (8)</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {draft.kpiChips.map((chip, idx) => (
                  <div
                    key={idx}
                    className="space-y-2 rounded border border-[#dee2e6] bg-[#f8f9fa] p-3 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <InputField
                      label="Chip Label"
                      value={chip.label}
                      onChange={(v) => updateArrayItem('kpiChips', idx, { label: v })}
                    />
                    {chip.numValue !== undefined ? (
                      <div className="grid grid-cols-2 gap-2">
                        <InputField
                          label="Numeric Value"
                          type="number"
                          value={chip.numValue}
                          onChange={(v) =>
                            updateArrayItem('kpiChips', idx, { numValue: Number(v) || 0 })
                          }
                        />
                        <InputField
                          label="Suffix"
                          value={chip.suffix || ''}
                          onChange={(v) => updateArrayItem('kpiChips', idx, { suffix: v })}
                        />
                      </div>
                    ) : (
                      <InputField
                        label="Text Value"
                        value={chip.textValue || ''}
                        onChange={(v) => updateArrayItem('kpiChips', idx, { textValue: v })}
                      />
                    )}
                    <InputField
                      label="Subtext"
                      value={chip.subtext}
                      onChange={(v) => updateArrayItem('kpiChips', idx, { subtext: v })}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Projects */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  addArrayItem('projects', {
                    id: `proj-${Date.now()}`,
                    title: 'New Project Title',
                    period: '2026',
                    category: 'Web Development',
                    role: 'Developer',
                    objective: 'Describe project objective',
                    description: 'Describe implementation details',
                    outcome: 'Describe measurable outcome',
                    tags: ['React JS'],
                    badge: 'New Build',
                    visualType: 'portal',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded bg-[#0d3b6e] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Project
              </button>
            </div>

            {draft.projects.map((proj, idx) => (
              <div
                key={proj.id || idx}
                className="space-y-3 rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-serif text-base font-semibold text-[#0d3b6e] dark:text-cyan-300">
                    <FolderKanban className="h-4 w-4" />
                    {proj.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeArrayItem('projects', idx)}
                    className="inline-flex items-center gap-1 rounded border border-rose-200 px-2.5 py-1 text-xs text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <InputField
                    label="Title"
                    value={proj.title}
                    onChange={(v) => updateArrayItem('projects', idx, { title: v })}
                  />
                  <InputField
                    label="Period"
                    value={proj.period}
                    onChange={(v) => updateArrayItem('projects', idx, { period: v })}
                  />
                  <InputField
                    label="Badge"
                    value={proj.badge}
                    onChange={(v) => updateArrayItem('projects', idx, { badge: v })}
                  />
                  <InputField
                    label="Category"
                    value={proj.category}
                    onChange={(v) => updateArrayItem('projects', idx, { category: v })}
                  />
                  <InputField
                    label="Role"
                    value={proj.role}
                    onChange={(v) => updateArrayItem('projects', idx, { role: v })}
                  />
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-semibold uppercase text-[#6c757d]">
                      Visual Style
                    </span>
                    <select
                      value={proj.visualType || 'portal'}
                      onChange={(e) =>
                        updateArrayItem('projects', idx, { visualType: e.target.value })
                      }
                      className="w-full rounded border border-[#dee2e6] bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option value="sattam">Mobile App (Sattam UI)</option>
                      <option value="portal">Web Dashboard (Portal UI)</option>
                      <option value="robot">Hardware / Robotics Radar</option>
                    </select>
                  </label>
                </div>

                <InputField
                  label="Objective"
                  value={proj.objective}
                  onChange={(v) => updateArrayItem('projects', idx, { objective: v })}
                />
                <TextareaField
                  label="Description"
                  rows={2}
                  value={proj.description}
                  onChange={(v) => updateArrayItem('projects', idx, { description: v })}
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <InputField
                    label="Outcome"
                    value={proj.outcome}
                    onChange={(v) => updateArrayItem('projects', idx, { outcome: v })}
                  />
                  <InputField
                    label="Tags (comma separated)"
                    value={(proj.tags || []).join(', ')}
                    onChange={(v) =>
                      updateArrayItem('projects', idx, {
                        tags: v
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Internships */}
        {activeTab === 'internships' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  addArrayItem('internships', {
                    id: `intern-${Date.now()}`,
                    role: 'Software Developer Intern',
                    company: 'Company Name',
                    location: 'Coimbatore',
                    period: '2026',
                    domain: 'Software',
                    accent: 'blue',
                    bullets: ['Built core features and documentation.'],
                    tags: ['React JS'],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded bg-[#0d3b6e] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Internship
              </button>
            </div>

            {draft.internships.map((intern, idx) => (
              <div
                key={intern.id || idx}
                className="space-y-3 rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-base font-semibold">
                    {intern.role} — {intern.company}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeArrayItem('internships', idx)}
                    className="inline-flex items-center gap-1 rounded border border-rose-200 px-2.5 py-1 text-xs text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <InputField
                    label="Role"
                    value={intern.role}
                    onChange={(v) => updateArrayItem('internships', idx, { role: v })}
                  />
                  <InputField
                    label="Company"
                    value={intern.company}
                    onChange={(v) => updateArrayItem('internships', idx, { company: v })}
                  />
                  <InputField
                    label="Period"
                    value={intern.period}
                    onChange={(v) => updateArrayItem('internships', idx, { period: v })}
                  />
                  <InputField
                    label="Location"
                    value={intern.location}
                    onChange={(v) => updateArrayItem('internships', idx, { location: v })}
                  />
                  <InputField
                    label="Domain"
                    value={intern.domain}
                    onChange={(v) => updateArrayItem('internships', idx, { domain: v })}
                  />
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-semibold uppercase text-[#6c757d]">
                      Card Accent
                    </span>
                    <select
                      value={intern.accent || 'blue'}
                      onChange={(e) =>
                        updateArrayItem('internships', idx, { accent: e.target.value })
                      }
                      className="w-full rounded border border-[#dee2e6] bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option value="blue">Institutional Blue</option>
                      <option value="orange">Burnt Orange</option>
                      <option value="green">Emerald Green</option>
                    </select>
                  </label>
                </div>

                <TextareaField
                  label="Key Contributions (one bullet per line)"
                  rows={3}
                  value={(intern.bullets || []).join('\n')}
                  onChange={(v) =>
                    updateArrayItem('internships', idx, {
                      bullets: v
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
                <InputField
                  label="Tags (comma separated)"
                  value={(intern.tags || []).join(', ')}
                  onChange={(v) =>
                    updateArrayItem('internships', idx, {
                      tags: v
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
            ))}
          </div>
        )}

        {/* Tab 5: Timeline */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  addArrayItem('timelineByYear', {
                    year: String(new Date().getFullYear()),
                    entries: [
                      {
                        date: '2026',
                        badge: 'PROJECT',
                        highlight: true,
                        title: 'New Milestone',
                        detail: 'Milestone details',
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded bg-[#0d3b6e] px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Year Group
              </button>
            </div>

            {draft.timelineByYear.map((group, gIdx) => (
              <div
                key={gIdx}
                className="space-y-3 rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="w-32">
                    <InputField
                      label="Year"
                      value={group.year}
                      onChange={(v) => updateArrayItem('timelineByYear', gIdx, { year: v })}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const updated = [
                          {
                            date: group.year,
                            badge: 'PROJECT',
                            highlight: false,
                            title: 'New Entry',
                            detail: 'Entry description',
                          },
                          ...group.entries,
                        ];
                        updateArrayItem('timelineByYear', gIdx, { entries: updated });
                      }}
                      className="inline-flex items-center gap-1 rounded bg-[#005a9e] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Entry
                    </button>
                    <button
                      type="button"
                      onClick={() => removeArrayItem('timelineByYear', gIdx)}
                      className="inline-flex items-center gap-1 rounded border border-rose-200 px-2.5 py-1.5 text-xs text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove Year
                    </button>
                  </div>
                </div>

                {group.entries.map((entry, eIdx) => (
                  <div
                    key={eIdx}
                    className="grid gap-2.5 rounded border border-[#dee2e6] bg-[#f8f9fa] p-3 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <InputField
                        label="Date"
                        value={entry.date}
                        onChange={(v) => {
                          const entries = group.entries.map((it, i) =>
                            i === eIdx ? { ...it, date: v } : it
                          );
                          updateArrayItem('timelineByYear', gIdx, { entries });
                        }}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block">
                        <span className="mb-1 block font-mono text-[11px] font-semibold uppercase text-[#6c757d]">
                          Badge
                        </span>
                        <select
                          value={entry.badge}
                          onChange={(e) => {
                            const entries = group.entries.map((it, i) =>
                              i === eIdx ? { ...it, badge: e.target.value } : it
                            );
                            updateArrayItem('timelineByYear', gIdx, { entries });
                          }}
                          className="w-full rounded border border-[#dee2e6] bg-white px-2 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                        >
                          <option value="PROJECT">PROJECT</option>
                          <option value="INTERNSHIP">INTERNSHIP</option>
                          <option value="AWARD">AWARD</option>
                          <option value="PUBLICATION">PUBLICATION</option>
                          <option value="EDUCATION">EDUCATION</option>
                        </select>
                      </label>
                    </div>
                    <div className="sm:col-span-6">
                      <InputField
                        label="Title"
                        value={entry.title}
                        onChange={(v) => {
                          const entries = group.entries.map((it, i) =>
                            i === eIdx ? { ...it, title: v } : it
                          );
                          updateArrayItem('timelineByYear', gIdx, { entries });
                        }}
                      />
                    </div>
                    <div className="flex items-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => {
                          const entries = group.entries.filter((_, i) => i !== eIdx);
                          updateArrayItem('timelineByYear', gIdx, { entries });
                        }}
                        className="flex h-9 w-full items-center justify-center rounded border border-rose-200 text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="sm:col-span-12">
                      <InputField
                        label="Detail"
                        value={entry.detail}
                        onChange={(v) => {
                          const entries = group.entries.map((it, i) =>
                            i === eIdx ? { ...it, detail: v } : it
                          );
                          updateArrayItem('timelineByYear', gIdx, { entries });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Tab 6: Awards, Education & Leadership */}
        {activeTab === 'awards' && (
          <div className="space-y-6">
            {/* Awards */}
            <div className="rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold">Awards &amp; Honors</h3>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('awardsList', {
                      year: '2026',
                      title: 'New Award Title',
                      org: 'Organization / Department',
                    })
                  }
                  className="inline-flex items-center gap-1 rounded bg-[#0d3b6e] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Award
                </button>
              </div>
              <div className="space-y-2.5">
                {draft.awardsList.map((award, idx) => (
                  <div key={idx} className="grid items-end gap-2 sm:grid-cols-12">
                    <div className="sm:col-span-2">
                      <InputField
                        label="Year"
                        value={award.year}
                        onChange={(v) => updateArrayItem('awardsList', idx, { year: v })}
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <InputField
                        label="Award Title"
                        value={award.title}
                        onChange={(v) => updateArrayItem('awardsList', idx, { title: v })}
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <InputField
                        label="Organization"
                        value={award.org}
                        onChange={(v) => updateArrayItem('awardsList', idx, { org: v })}
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => removeArrayItem('awardsList', idx)}
                        className="flex h-9 w-full items-center justify-center rounded border border-rose-200 text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold">Academic Credentials</h3>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('education', {
                      id: `edu-${Date.now()}`,
                      degree: 'Degree / Program',
                      institution: 'Institution Name',
                      period: '2024 – Present',
                      metric: 'CGPA',
                      status: 'Ongoing',
                      highlights: [],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded bg-[#0d3b6e] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Education
                </button>
              </div>
              <div className="space-y-3">
                {draft.education.map((edu, idx) => (
                  <div
                    key={edu.id || idx}
                    className="grid items-end gap-2 rounded border border-[#dee2e6] bg-[#f8f9fa] p-3 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <InputField
                        label="Degree"
                        value={edu.degree}
                        onChange={(v) => updateArrayItem('education', idx, { degree: v })}
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <InputField
                        label="Institution"
                        value={edu.institution}
                        onChange={(v) => updateArrayItem('education', idx, { institution: v })}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <InputField
                        label="Period"
                        value={edu.period}
                        onChange={(v) => updateArrayItem('education', idx, { period: v })}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <InputField
                        label="Score / CGPA"
                        value={edu.metric}
                        onChange={(v) => updateArrayItem('education', idx, { metric: v })}
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => removeArrayItem('education', idx)}
                        className="flex h-9 w-full items-center justify-center rounded border border-rose-200 text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership */}
            <div className="rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold">Leadership &amp; Clubs</h3>
                <button
                  type="button"
                  onClick={() =>
                    addArrayItem('leadershipRoles', {
                      role: 'Lead / Coordinator',
                      org: 'Club Name',
                      institution: 'PSG College of Technology',
                      period: '2025 – Present',
                    })
                  }
                  className="inline-flex items-center gap-1 rounded bg-[#0d3b6e] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Role
                </button>
              </div>
              <div className="space-y-2.5">
                {draft.leadershipRoles.map((role, idx) => (
                  <div key={idx} className="grid items-end gap-2 sm:grid-cols-12">
                    <div className="sm:col-span-2">
                      <InputField
                        label="Role"
                        value={role.role}
                        onChange={(v) => updateArrayItem('leadershipRoles', idx, { role: v })}
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <InputField
                        label="Club / Association"
                        value={role.org}
                        onChange={(v) => updateArrayItem('leadershipRoles', idx, { org: v })}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <InputField
                        label="Institution"
                        value={role.institution}
                        onChange={(v) =>
                          updateArrayItem('leadershipRoles', idx, { institution: v })
                        }
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <InputField
                        label="Duration"
                        value={role.period}
                        onChange={(v) => updateArrayItem('leadershipRoles', idx, { period: v })}
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <button
                        type="button"
                        onClick={() => removeArrayItem('leadershipRoles', idx)}
                        className="flex h-9 w-full items-center justify-center rounded border border-rose-200 text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 7: Skills */}
        {activeTab === 'skills' && (
          <div className="space-y-4">
            {draft.skillCategories.map((cat, cIdx) => (
              <div
                key={cat.id}
                className="space-y-3 rounded-md border border-[#dee2e6] bg-white p-5 dark:border-slate-800 dark:bg-[#0d1424]"
              >
                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <InputField
                      label="Category Title"
                      value={cat.title}
                      onChange={(v) => updateArrayItem('skillCategories', cIdx, { title: v })}
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <InputField
                      label="Description"
                      value={cat.description}
                      onChange={(v) =>
                        updateArrayItem('skillCategories', cIdx, { description: v })
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <InputField
                      label="Donut Share %"
                      type="number"
                      value={cat.share}
                      onChange={(v) =>
                        updateArrayItem('skillCategories', cIdx, { share: Number(v) || 0 })
                      }
                    />
                  </div>
                  <div className="flex items-end sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => {
                        const nextSkills = [
                          ...cat.skills,
                          { name: 'New Skill', level: 85, tag: 'Skill Tag' },
                        ];
                        updateArrayItem('skillCategories', cIdx, { skills: nextSkills });
                      }}
                      className="flex h-9 w-full items-center justify-center rounded bg-[#005a9e] text-white"
                      title="Add skill to category"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="grid items-end gap-2 rounded border border-[#dee2e6] bg-[#f8f9fa] p-2.5 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-4">
                        <InputField
                          label="Skill Name"
                          value={skill.name}
                          onChange={(v) => {
                            const skills = cat.skills.map((sk, i) =>
                              i === sIdx ? { ...sk, name: v } : sk
                            );
                            updateArrayItem('skillCategories', cIdx, { skills });
                          }}
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <InputField
                          label="Tag"
                          value={skill.tag}
                          onChange={(v) => {
                            const skills = cat.skills.map((sk, i) =>
                              i === sIdx ? { ...sk, tag: v } : sk
                            );
                            updateArrayItem('skillCategories', cIdx, { skills });
                          }}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <InputField
                          label="Level (0–100)"
                          type="number"
                          value={skill.level}
                          onChange={(v) => {
                            const skills = cat.skills.map((sk, i) =>
                              i === sIdx
                                ? { ...sk, level: Math.min(100, Math.max(0, Number(v) || 0)) }
                                : sk
                            );
                            updateArrayItem('skillCategories', cIdx, { skills });
                          }}
                        />
                      </div>
                      <div className="sm:col-span-1">
                        <button
                          type="button"
                          onClick={() => {
                            const skills = cat.skills.filter((_, i) => i !== sIdx);
                            updateArrayItem('skillCategories', cIdx, { skills });
                          }}
                          className="flex h-9 w-full items-center justify-center rounded border border-rose-200 text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
