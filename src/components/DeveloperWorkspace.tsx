import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Command,
  Download,
  FileCode2,
  FileJson,
  FileText,
  Folder,
  FolderOpen,
  Palette,
  Send,
  Sparkles,
  Terminal as TerminalIcon,
  X,
} from 'lucide-react';
import {
  CAPABILITIES,
  CV_CERTIFICATIONS_SUMMARY,
  EDUCATION_ITEMS,
  ENGINEERING_PROJECTS,
  EXPERIENCE_ITEMS,
  SKILLS_GROUPS,
  STUDIO_INFO,
} from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface DeveloperWorkspaceProps {
  onSwitchToCreative: () => void;
  onOpenCharacterSelector: () => void;
}

type FileId =
  | 'home.tsx'
  | 'about.md'
  | 'projects.ts'
  | 'skills.json'
  | 'experience.ts'
  | 'contact.tsx';

interface WorkspaceFile {
  id: FileId;
  name: string;
  dir: '' | 'src' | 'data';
  lang: string;
}

const FILES: WorkspaceFile[] = [
  { id: 'home.tsx', name: 'home.tsx', dir: 'src', lang: 'TypeScript React' },
  { id: 'about.md', name: 'about.md', dir: 'src', lang: 'Markdown' },
  { id: 'projects.ts', name: 'projects.ts', dir: 'src', lang: 'TypeScript' },
  { id: 'skills.json', name: 'skills.json', dir: 'data', lang: 'JSON' },
  { id: 'experience.ts', name: 'experience.ts', dir: 'data', lang: 'TypeScript' },
  { id: 'contact.tsx', name: 'contact.tsx', dir: 'src', lang: 'TypeScript React' },
];

interface IdeTheme {
  id: string;
  name: string;
  bg: string;
  side: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  card: string;
  code: string;
}

const IDE_THEMES: IdeTheme[] = [
  {
    id: 'obsidian',
    name: 'Obsidian Brass',
    bg: '#090B0E',
    side: '#0F1319',
    border: '#1E2430',
    text: '#F4F6FB',
    muted: '#8D95A5',
    accent: '#E5A93C',
    accentText: '#090B0E',
    card: '#12161F',
    code: '#3B82F6',
  },
  {
    id: 'paper',
    name: 'Drafting Paper',
    bg: '#F7F5F0',
    side: '#EFECE6',
    border: '#E0DBD1',
    text: '#111214',
    muted: '#6E6B64',
    accent: '#1B4965',
    accentText: '#FFFFFF',
    card: '#FFFFFF',
    code: '#B45309',
  },
  {
    id: 'blueprint',
    name: 'Prussian Blueprint',
    bg: '#0C1729',
    side: '#08111F',
    border: '#1E3354',
    text: '#E6EEF8',
    muted: '#8DA4C4',
    accent: '#E5A93C',
    accentText: '#090B0E',
    card: '#112038',
    code: '#60A5FA',
  },
  {
    id: 'slate',
    name: 'Graphite Slate',
    bg: '#181A1F',
    side: '#13151A',
    border: '#2A2E37',
    text: '#E4E6EB',
    muted: '#8C93A0',
    accent: '#38BDF8',
    accentText: '#090B0E',
    card: '#1E2128',
    code: '#E5A93C',
  },
];

const HERO_PHRASES = [
  'Web, Mobile & IoT Engineering.',
  'Laravel, MySQL & Server Systems.',
  'Reliable & responsive tech solutions.',
];

interface TermLine {
  prompt?: string;
  text: string;
  tone?: 'normal' | 'accent' | 'error';
}

export const DeveloperWorkspace: React.FC<DeveloperWorkspaceProps> = ({
  onSwitchToCreative,
  onOpenCharacterSelector,
}) => {
  const [theme, setTheme] = useState<IdeTheme>(IDE_THEMES[0]);
  const [openTabs, setOpenTabs] = useState<FileId[]>(['home.tsx', 'projects.ts', 'skills.json']);
  const [activeFile, setActiveFile] = useState<FileId>('home.tsx');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [srcOpen, setSrcOpen] = useState(true);
  const [dataOpen, setDataOpen] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [panelTab, setPanelTab] = useState<'TERMINAL' | 'PROBLEMS' | 'OUTPUT'>('TERMINAL');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  // Typewriter phrase
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(HERO_PHRASES[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const current = HERO_PHRASES[phraseIdx];
    const timer = window.setTimeout(
      () => {
        if (!deleting) {
          if (charIdx < current.length) {
            setCharIdx((c) => c + 1);
          } else {
            window.setTimeout(() => setDeleting(true), 1600);
          }
        } else {
          if (charIdx > 0) {
            setCharIdx((c) => c - 1);
          } else {
            setDeleting(false);
            setPhraseIdx((p) => (p + 1) % HERO_PHRASES.length);
          }
        }
      },
      deleting ? 30 : 58
    );

    return () => clearTimeout(timer);
  }, [phraseIdx, charIdx, deleting]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setThemeMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openFile = (id: FileId) => {
    soundEngine.play('hit');
    if (!openTabs.includes(id)) {
      setOpenTabs((prev) => [...prev, id]);
    }
    setActiveFile(id);
  };

  const closeTab = (id: FileId, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = openTabs.filter((t) => t !== id);
    setOpenTabs(next);
    if (activeFile === id && next.length > 0) {
      setActiveFile(next[next.length - 1]);
    }
  };

  // Terminal state
  const [cwd, setCwd] = useState<'' | 'src' | 'data'>('');
  const [termInput, setTermInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState(-1);
  const [termLines, setTermLines] = useState<TermLine[]>([
    { text: "Yazid Kamil Engineering Terminal ready. Type 'help' to inspect workspace commands.", tone: 'accent' },
  ]);
  const termEndRef = useRef<HTMLDivElement | null>(null);
  const termInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ block: 'end' });
  }, [termLines, panelTab]);

  const promptLabel = `yazid@studio:${cwd ? `~/${cwd}` : '~'}$`;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmd, ...args] = trimmed.split(/\s+/);
    const arg = args.join(' ').replace(/\/$/, '');
    const out: TermLine[] = [];
    let nextCwd = cwd;

    if (cmd === 'help') {
      out.push(
        { text: 'Available commands:', tone: 'accent' },
        { text: '  ls                 list directory contents' },
        { text: '  cd <dir>           change directory (src, data, ..)' },
        { text: '  cat <file>         open file in editor (e.g. cat projects.ts)' },
        { text: '  open <file>        alias for cat' },
        { text: '  theme <name>       switch theme (obsidian, paper, blueprint, slate)' },
        { text: '  certificates       switch to Certificate Documentation vault' },
        { text: '  git log            view recent studio commits' },
        { text: '  whoami             print visitor profile' },
        { text: '  clear              clear terminal output' }
      );
    } else if (cmd === 'ls') {
      const target = arg && arg !== '.' ? (arg.replace(/^~?\/?/, '') as '' | 'src' | 'data') : cwd;
      const matched = FILES.filter((f) => f.dir === target);
      if (target && matched.length === 0) {
        out.push({ text: `ls: ${arg}: No such directory`, tone: 'error' });
      } else {
        const dirs = target ? [] : ['src/', 'data/'];
        out.push({ text: [...dirs, ...matched.map((f) => f.name)].join('   ') });
      }
    } else if (cmd === 'pwd') {
      out.push({ text: `/workspace/yazid-kamil${cwd ? `/${cwd}` : ''}` });
    } else if (cmd === 'cd') {
      const clean = arg.replace(/^~\/?/, '').replace(/^\.\//, '');
      if (!clean || clean === '..' || clean === '/') {
        nextCwd = '';
      } else if (clean === 'src' || clean === 'data') {
        nextCwd = clean;
      } else {
        out.push({ text: `cd: ${arg}: No such directory`, tone: 'error' });
      }
    } else if (cmd === 'cat' || cmd === 'open') {
      const clean = arg.replace(/^~\/?/, '').replace(/^\.\//, '');
      const fileName = clean.split('/').pop();
      const found = FILES.find((f) => f.name === fileName);
      if (found) {
        openFile(found.id);
        out.push({ text: `Opened ${found.dir}/${found.name} in editor.`, tone: 'accent' });
      } else {
        out.push({ text: `${cmd}: ${arg || 'missing file'}: File not found`, tone: 'error' });
      }
    } else if (cmd === 'theme') {
      const found = IDE_THEMES.find(
        (t) => t.id === arg.toLowerCase() || t.name.toLowerCase().includes(arg.toLowerCase())
      );
      if (found) {
        setTheme(found);
        out.push({ text: `Theme switched to ${found.name}.`, tone: 'accent' });
      } else {
        out.push({
          text: `Available themes: ${IDE_THEMES.map((t) => t.id).join(', ')}`,
          tone: 'normal',
        });
      }
    } else if (cmd === 'certificates' || cmd === 'creative') {
      onSwitchToCreative();
      return;
    } else if (cmd === 'whoami') {
      out.push({ text: `${STUDIO_INFO.creator} — ${STUDIO_INFO.role} (${STUDIO_INFO.location})` });
    } else if (cmd === 'echo') {
      out.push({ text: args.join(' ') });
    } else if (cmd === 'date') {
      out.push({ text: new Date().toString() });
    } else if (cmd === 'git' && arg.startsWith('log')) {
      out.push(
        { text: 'a94d21f (HEAD -> main) feat(bsn): Laravel SPK control & data standardization' },
        { text: '7c3b80e feat(iot): Smart Aquaponik sensors (suhu, pH, TDS, ultrasonik)' },
        { text: '4e12a9c feat(tmmin): real-time QCC monitoring portal in PHP & MySQL' },
        { text: '1b88f04 infra(metrocom): physical server setup & network troubleshooting' }
      );
    } else if (cmd === 'git' && arg === 'status') {
      out.push({ text: 'On branch main — working tree clean.', tone: 'accent' });
    } else if (cmd === 'clear') {
      setTermLines([]);
      setCwd(nextCwd);
      return;
    } else {
      out.push({ text: `${cmd}: command not found. Type 'help' for options.`, tone: 'error' });
    }

    setCwd(nextCwd);
    setTermLines((prev) => [...prev, { prompt: promptLabel, text: trimmed }, ...out]);
  };

  // Contact form state inside contact.tsx
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // Command palette filtering
  const [paletteQuery, setPaletteQuery] = useState('');
  const paletteItems = useMemo(() => {
    const q = paletteQuery.toLowerCase().trim();
    const fileActions = FILES.map((f) => ({
      id: f.id,
      label: `${f.dir}/${f.name}`,
      hint: f.lang,
      run: () => openFile(f.id),
    }));
    const commands = [
      {
        id: 'cmd-creative',
        label: 'View: Open Certificate Documentation Vault',
        hint: 'Mode',
        run: onSwitchToCreative,
      },
      {
        id: 'cmd-terminal',
        label: terminalOpen ? 'Panel: Hide Terminal' : 'Panel: Show Terminal',
        hint: 'Toggle',
        run: () => setTerminalOpen((v) => !v),
      },
      ...IDE_THEMES.map((t) => ({
        id: `theme-${t.id}`,
        label: `Theme: ${t.name}`,
        hint: 'Palette',
        run: () => setTheme(t),
      })),
    ];

    const all = [...commands, ...fileActions];
    if (!q) return all;
    return all.filter((item) => item.label.toLowerCase().includes(q));
  }, [paletteQuery, terminalOpen, onSwitchToCreative]);

  const activeMeta = FILES.find((f) => f.id === activeFile) ?? FILES[0];

  const FileIcon = ({ name }: { name: string }) => {
    if (name.endsWith('.json')) return <FileJson className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accent }} />;
    if (name.endsWith('.md')) return <FileText className="h-3.5 w-3.5 shrink-0" style={{ color: theme.code }} />;
    return <FileCode2 className="h-3.5 w-3.5 shrink-0" style={{ color: theme.accent }} />;
  };

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
        borderColor: theme.border,
      }}
      className="fixed inset-0 z-30 flex flex-col font-mono text-[13px] transition-colors duration-200"
    >
      {/* IDE Top Menu & Command Bar */}
      <header
        style={{ backgroundColor: theme.side, borderColor: theme.border }}
        className="flex h-12 shrink-0 items-center justify-between gap-4 border-b px-4"
      >
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={() => openFile('home.tsx')}
            className="cursor-pointer font-display text-sm font-bold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: theme.text }}
          >
            {STUDIO_INFO.brand}
          </button>
          <div className="hidden items-center gap-3 text-xs lg:flex" style={{ color: theme.muted }}>
            <button type="button" onClick={() => setSidebarOpen((v) => !v)} className="cursor-pointer hover:underline">
              Explorer
            </button>
            <button type="button" onClick={() => setTerminalOpen((v) => !v)} className="cursor-pointer hover:underline">
              Terminal
            </button>
          </div>
        </div>

        {/* Center Command Search Bar */}
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          style={{
            backgroundColor: theme.bg,
            borderColor: theme.border,
            color: theme.muted,
          }}
          className="hidden h-7 w-72 cursor-pointer items-center justify-between border px-3 text-xs transition-colors sm:flex"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Command className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Search files or run command…</span>
          </span>
          <kbd className="text-[11px]">⌘K</kbd>
        </button>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((v) => !v)}
              style={{ borderColor: theme.border, color: theme.text }}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border px-2.5 py-1 text-xs"
            >
              <Palette className="h-3.5 w-3.5" aria-hidden="true" style={{ color: theme.accent }} />
              <span className="hidden sm:inline">{theme.name}</span>
            </button>
            {themeMenuOpen && (
              <div
                style={{
                  backgroundColor: theme.side,
                  borderColor: theme.border,
                }}
                className="absolute right-0 top-9 z-50 w-48 border shadow-xl"
              >
                {IDE_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      soundEngine.play('hit');
                      setTheme(t);
                      setThemeMenuOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs transition-opacity hover:opacity-80"
                    style={{
                      color: theme.id === t.id ? theme.accent : theme.text,
                    }}
                  >
                    <span>{t.name}</span>
                    <span
                      className="h-2.5 w-2.5 border"
                      style={{ backgroundColor: t.bg, borderColor: t.accent }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('open');
              onSwitchToCreative();
            }}
            style={{
              backgroundColor: theme.accent,
              color: theme.accentText,
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-3 py-1 text-xs font-semibold transition-opacity hover:opacity-90"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Certificates</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Area */}
      <div className="flex min-h-0 flex-1">
        {/* Explorer Sidebar */}
        {sidebarOpen && (
          <aside
            style={{ backgroundColor: theme.side, borderColor: theme.border }}
            className="hidden w-56 shrink-0 flex-col border-r md:flex"
          >
            <div
              className="flex items-center justify-between border-b px-3 py-2 text-[11px] font-semibold tracking-wider uppercase"
              style={{ borderColor: theme.border, color: theme.muted }}
            >
              <span>Workspace</span>
              <button
                type="button"
                onClick={onOpenCharacterSelector}
                className="cursor-pointer text-[11px] normal-case underline-offset-2 hover:underline"
                style={{ color: theme.accent }}
              >
                Switch
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-2 text-xs">
              {/* src/ folder */}
              <button
                type="button"
                onClick={() => setSrcOpen((v) => !v)}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left font-medium"
                style={{ color: theme.text }}
              >
                {srcOpen ? (
                  <FolderOpen className="h-3.5 w-3.5" style={{ color: theme.accent }} />
                ) : (
                  <Folder className="h-3.5 w-3.5" style={{ color: theme.accent }} />
                )}
                <span>src</span>
              </button>
              {srcOpen &&
                FILES.filter((f) => f.dir === 'src').map((file) => {
                  const active = activeFile === file.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => openFile(file.id)}
                      style={{
                        backgroundColor: active ? theme.bg : 'transparent',
                        color: active ? theme.text : theme.muted,
                      }}
                      className="flex w-full cursor-pointer items-center gap-2 py-1.5 pr-3 pl-7 text-left transition-colors hover:opacity-90"
                    >
                      <FileIcon name={file.name} />
                      <span className="truncate">{file.name}</span>
                    </button>
                  );
                })}

              {/* data/ folder */}
              <button
                type="button"
                onClick={() => setDataOpen((v) => !v)}
                className="mt-1 flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left font-medium"
                style={{ color: theme.text }}
              >
                {dataOpen ? (
                  <FolderOpen className="h-3.5 w-3.5" style={{ color: theme.code }} />
                ) : (
                  <Folder className="h-3.5 w-3.5" style={{ color: theme.code }} />
                )}
                <span>data</span>
              </button>
              {dataOpen &&
                FILES.filter((f) => f.dir === 'data').map((file) => {
                  const active = activeFile === file.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => openFile(file.id)}
                      style={{
                        backgroundColor: active ? theme.bg : 'transparent',
                        color: active ? theme.text : theme.muted,
                      }}
                      className="flex w-full cursor-pointer items-center gap-2 py-1.5 pr-3 pl-7 text-left transition-colors hover:opacity-90"
                    >
                      <FileIcon name={file.name} />
                      <span className="truncate">{file.name}</span>
                    </button>
                  );
                })}
            </div>
          </aside>
        )}

        {/* Editor & Terminal Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Open File Tabs */}
          <div
            style={{ backgroundColor: theme.side, borderColor: theme.border }}
            className="flex h-9 shrink-0 items-center overflow-x-auto border-b"
          >
            {openTabs.map((tabId) => {
              const isActive = tabId === activeFile;
              return (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => openFile(tabId)}
                  style={{
                    backgroundColor: isActive ? theme.bg : 'transparent',
                    borderColor: theme.border,
                    borderTopColor: isActive ? theme.accent : 'transparent',
                    color: isActive ? theme.text : theme.muted,
                  }}
                  className="flex h-full cursor-pointer items-center gap-2 border-r border-t-2 px-3.5 text-xs whitespace-nowrap shrink-0"
                >
                  <FileIcon name={tabId} />
                  <span>{tabId}</span>
                  {openTabs.length > 1 && (
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label={`Close ${tabId}`}
                      onClick={(e) => closeTab(tabId, e)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') closeTab(tabId, e as unknown as React.MouseEvent);
                      }}
                      className="ml-1 opacity-60 hover:opacity-100"
                    >
                      ×
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Breadcrumb */}
          <div
            style={{ borderColor: theme.border, color: theme.muted }}
            className="flex h-7 shrink-0 items-center justify-between border-b px-4 text-[11px]"
          >
            <span>
              yazid-kamil › {activeMeta.dir} › {activeMeta.name}
            </span>
            <button
              type="button"
              onClick={() => setTerminalOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1 hover:underline"
              style={{ color: theme.accent }}
            >
              <TerminalIcon className="h-3 w-3" aria-hidden="true" />
              <span>{terminalOpen ? 'Hide Terminal' : 'Open Terminal'}</span>
            </button>
          </div>

          {/* Editor Scroll Content */}
          <main className="min-h-0 flex-1 overflow-y-auto px-6 py-8 font-sans md:px-10">
            <div className="mx-auto max-w-4xl">
              {activeFile === 'home.tsx' && (
                <div className="animate-rise space-y-8">
                  <div>
                    <p className="font-mono text-xs" style={{ color: theme.accent }}>
                      01 · {STUDIO_INFO.university} · S1 Teknologi Informasi (IPK {STUDIO_INFO.gpa})
                    </p>
                    <h1 className="mt-3 min-h-[2.4em] text-balance font-display text-3xl leading-[1.12] tracking-tight sm:text-5xl">
                      {HERO_PHRASES[phraseIdx].slice(0, charIdx)}
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-[0.85em] w-[2px] align-middle"
                        style={{ backgroundColor: theme.accent }}
                      />
                    </h1>
                    <p
                      className="mt-4 max-w-2xl text-base leading-relaxed"
                      style={{ color: theme.muted }}
                    >
                      {STUDIO_INFO.tagline}
                    </p>
                  </div>

                  {/* Full-width KPI Strip */}
                  <div
                    style={{ borderColor: theme.border }}
                    className="grid grid-cols-2 gap-6 border-y py-6 sm:grid-cols-4"
                  >
                    <div>
                      <p className="font-display text-2xl tabular-nums">
                        {String(EXPERIENCE_ITEMS.length).padStart(2, '0')}
                      </p>
                      <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                        Work &amp; Intern Roles
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl tabular-nums">
                        {String(ENGINEERING_PROJECTS.length).padStart(2, '0')}
                      </p>
                      <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                        Featured Projects
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl tabular-nums">3.64</p>
                      <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                        GPA · S1 TI (2022–2026)
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl tabular-nums">Jakarta</p>
                      <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                        Jakarta Utara, ID
                      </p>
                    </div>
                  </div>

                  {/* Core Capabilities */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {CAPABILITIES.map((cap, idx) => (
                      <div
                        key={cap.title}
                        style={{
                          backgroundColor: theme.card,
                          borderColor: theme.border,
                        }}
                        className="border p-5"
                      >
                        <p className="font-mono text-xs" style={{ color: theme.accent }}>
                          0{idx + 1}.
                        </p>
                        <h2 className="mt-1 font-display text-lg">{cap.title}</h2>
                        <p className="mt-2 text-xs leading-relaxed" style={{ color: theme.muted }}>
                          {cap.items.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openFile('experience.ts')}
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.accentText,
                      }}
                      className="cursor-pointer px-5 py-2.5 text-xs font-semibold"
                    >
                      Inspect experience.ts
                    </button>
                    <button
                      type="button"
                      onClick={() => openFile('projects.ts')}
                      style={{ borderColor: theme.border, color: theme.text }}
                      className="cursor-pointer border px-5 py-2.5 text-xs font-semibold"
                    >
                      Inspect projects.ts
                    </button>
                    <a
                      href={STUDIO_INFO.cvUrl}
                      download
                      style={{ borderColor: theme.border, color: theme.text }}
                      className="inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold transition-opacity hover:opacity-80"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download CV (PDF)</span>
                    </a>
                  </div>
                </div>
              )}

              {activeFile === 'about.md' && (
                <div className="animate-rise space-y-6">
                  <div>
                    <p className="font-mono text-xs" style={{ color: theme.code }}>
                      src/about.md
                    </p>
                    <h1 className="mt-2 font-display text-3xl">
                      {STUDIO_INFO.creator} — Curriculum Vitae Overview
                    </h1>
                    <p className="mt-1 font-mono text-xs" style={{ color: theme.muted }}>
                      {STUDIO_INFO.address} · {STUDIO_INFO.email}
                    </p>
                  </div>
                  <div
                    style={{
                      backgroundColor: theme.card,
                      borderColor: theme.border,
                    }}
                    className="space-y-4 border p-6 text-sm leading-relaxed"
                  >
                    <p>{STUDIO_INFO.tagline}</p>
                  </div>

                  {/* Education */}
                  <div
                    style={{ borderColor: theme.border }}
                    className="space-y-3 border-t pt-6"
                  >
                    <h2 className="font-display text-lg">Education</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {EDUCATION_ITEMS.map((edu) => (
                        <div
                          key={edu.institution}
                          style={{
                            backgroundColor: theme.card,
                            borderColor: theme.border,
                          }}
                          className="border p-4"
                        >
                          <p className="font-mono text-[11px]" style={{ color: theme.accent }}>
                            {edu.period} · {edu.location}
                          </p>
                          <h3 className="mt-1 font-display text-base">{edu.institution}</h3>
                          <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                            {edu.program}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{ borderColor: theme.border }}
                    className="grid gap-6 border-t pt-6 sm:grid-cols-2"
                  >
                    <div>
                      <h2 className="font-display text-base">Certifications in CV</h2>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed" style={{ color: theme.muted }}>
                        {CV_CERTIFICATIONS_SUMMARY.map((cert) => (
                          <li key={cert}>· {cert}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h2 className="font-display text-base">Direct Actions</h2>
                      <ul className="mt-3 space-y-2.5 text-xs">
                        <li>
                          <a
                            href={STUDIO_INFO.cvUrl}
                            download
                            className="inline-flex items-center gap-1.5 font-semibold underline"
                            style={{ color: theme.accent }}
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Download Full CV (PDF)</span>
                          </a>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={onSwitchToCreative}
                            className="cursor-pointer underline"
                            style={{ color: theme.accent }}
                          >
                            Open Certificate Documentation Vault
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => openFile('experience.ts')}
                            className="cursor-pointer underline"
                            style={{ color: theme.accent }}
                          >
                            Inspect Work Experiences (experience.ts)
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeFile === 'projects.ts' && (
                <div className="animate-rise space-y-6">
                  <div>
                    <p className="font-mono text-xs" style={{ color: theme.code }}>
                      export const shippedSystems
                    </p>
                    <h1 className="mt-2 font-display text-3xl">Engineering &amp; Tooling</h1>
                  </div>
                  <div className="grid gap-5 lg:grid-cols-2">
                    {ENGINEERING_PROJECTS.map((proj) => (
                      <article
                        key={proj.id}
                        style={{
                          backgroundColor: theme.card,
                          borderColor: theme.border,
                        }}
                        className="flex flex-col justify-between border p-6"
                      >
                        <div>
                          <div className="flex items-baseline justify-between gap-3">
                            <p className="font-mono text-[11px]" style={{ color: theme.muted }}>
                              {proj.kind}
                            </p>
                            <span className="font-mono text-[11px] tabular-nums" style={{ color: theme.accent }}>
                              {proj.year}
                            </span>
                          </div>
                          <h2 className="mt-2 font-display text-xl">{proj.name}</h2>
                          <p className="mt-2.5 text-xs leading-relaxed" style={{ color: theme.muted }}>
                            {proj.about}
                          </p>
                          <p className="mt-3 font-mono text-[11px]" style={{ color: theme.code }}>
                            Architecture: {proj.architecture}
                          </p>
                        </div>
                        <div
                          style={{ borderColor: theme.border }}
                          className="mt-5 flex items-center justify-between border-t pt-3 text-[11px]"
                        >
                          <span style={{ color: theme.muted }}>
                            {proj.stack.join(' · ')}
                          </span>
                          <span className="font-mono font-medium tabular-nums" style={{ color: theme.accent }}>
                            {proj.metrics}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {activeFile === 'skills.json' && (
                <div className="animate-rise space-y-6">
                  <div>
                    <p className="font-mono text-xs" style={{ color: theme.code }}>
                      data/skills.json
                    </p>
                    <h1 className="mt-2 font-display text-3xl">Skills &amp; Additional Information</h1>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {SKILLS_GROUPS.map((group) => (
                      <div
                        key={group.title}
                        style={{
                          backgroundColor: theme.card,
                          borderColor: theme.border,
                        }}
                        className="border p-5"
                      >
                        <h2 className="font-display text-base">{group.title}</h2>
                        <ul className="mt-4 space-y-2.5">
                          {group.items.map((skill) => (
                            <li
                              key={skill.name}
                              className="flex items-center justify-between gap-3 text-xs"
                            >
                              <span>{skill.name}</span>
                              <span
                                className="shrink-0 font-mono text-[11px]"
                                style={{ color: theme.accent }}
                              >
                                {skill.level}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeFile === 'experience.ts' && (
                <div className="animate-rise space-y-8">
                  <div>
                    <p className="font-mono text-xs" style={{ color: theme.code }}>
                      data/experience.ts
                    </p>
                    <h1 className="mt-2 font-display text-3xl">Work Experiences &amp; Education</h1>
                  </div>
                  <div className="space-y-4">
                    {EXPERIENCE_ITEMS.map((exp) => (
                      <div
                        key={`${exp.title}-${exp.org}`}
                        style={{
                          backgroundColor: theme.card,
                          borderColor: theme.border,
                        }}
                        className="border p-6"
                      >
                        <p className="font-mono text-xs" style={{ color: theme.accent }}>
                          {exp.meta}
                        </p>
                        <h2 className="mt-1.5 font-display text-xl">
                          {exp.title} · {exp.org}
                        </h2>
                        {exp.highlights && exp.highlights.length > 0 ? (
                          <ul
                            className="mt-3 space-y-1.5 text-xs leading-relaxed"
                            style={{ color: theme.muted }}
                          >
                            {exp.highlights.map((item) => (
                              <li key={item}>• {item}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-2.5 text-xs leading-relaxed" style={{ color: theme.muted }}>
                            {exp.about}
                          </p>
                        )}
                        <p className="mt-4 font-mono text-[11px]" style={{ color: theme.code }}>
                          {exp.stack.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Education Section */}
                  <div style={{ borderColor: theme.border }} className="border-t pt-6">
                    <h2 className="font-display text-xl">Education</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {EDUCATION_ITEMS.map((edu) => (
                        <div
                          key={edu.institution}
                          style={{
                            backgroundColor: theme.card,
                            borderColor: theme.border,
                          }}
                          className="border p-5"
                        >
                          <p className="font-mono text-xs" style={{ color: theme.accent }}>
                            {edu.period} · {edu.location}
                          </p>
                          <h3 className="mt-1.5 font-display text-lg">{edu.institution}</h3>
                          <p className="mt-1 text-xs" style={{ color: theme.muted }}>
                            {edu.program}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeFile === 'contact.tsx' && (
                <div className="animate-rise space-y-6">
                  <div>
                    <p className="font-mono text-xs" style={{ color: theme.code }}>
                      src/contact.tsx
                    </p>
                    <h1 className="mt-2 font-display text-3xl">Contact &amp; CV</h1>
                    <p className="mt-2 text-sm" style={{ color: theme.muted }}>
                      {STUDIO_INFO.address} · {STUDIO_INFO.email}
                    </p>
                    <div className="mt-3">
                      <a
                        href={STUDIO_INFO.cvUrl}
                        download
                        style={{
                          backgroundColor: theme.accent,
                          color: theme.accentText,
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download CV Yazid Kamil (PDF)</span>
                      </a>
                    </div>
                  </div>

                  {contactSent ? (
                    <div
                      style={{
                        backgroundColor: theme.card,
                        borderColor: theme.accent,
                      }}
                      className="border p-6"
                    >
                      <p className="font-display text-xl">Inquiry logged locally</p>
                      <p className="mt-2 text-xs" style={{ color: theme.muted }}>
                        Thank you, {contactName}. Your note has been prepared for{' '}
                        {STUDIO_INFO.email}.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSent(false);
                          setContactName('');
                          setContactEmail('');
                          setContactMessage('');
                        }}
                        style={{
                          backgroundColor: theme.accent,
                          color: theme.accentText,
                        }}
                        className="mt-4 cursor-pointer px-4 py-2 text-xs font-semibold"
                      >
                        Send Another Note
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
                        soundEngine.play('hit');
                        setContactSent(true);
                      }}
                      style={{
                        backgroundColor: theme.card,
                        borderColor: theme.border,
                      }}
                      className="space-y-4 border p-6"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="c-name" className="block text-xs font-medium">
                            Your Name
                          </label>
                          <input
                            id="c-name"
                            required
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="Damar Wijaya"
                            style={{
                              backgroundColor: theme.bg,
                              borderColor: theme.border,
                              color: theme.text,
                            }}
                            className="mt-1.5 w-full border px-3 py-2 text-xs focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="c-email" className="block text-xs font-medium">
                            Email Address
                          </label>
                          <input
                            id="c-email"
                            type="email"
                            required
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="name@studio.com"
                            style={{
                              backgroundColor: theme.bg,
                              borderColor: theme.border,
                              color: theme.text,
                            }}
                            className="mt-1.5 w-full border px-3 py-2 text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="c-msg" className="block text-xs font-medium">
                          Project Scope
                        </label>
                        <textarea
                          id="c-msg"
                          required
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Motion direction, interactive portfolio, or full-stack web architecture…"
                          style={{
                            backgroundColor: theme.bg,
                            borderColor: theme.border,
                            color: theme.text,
                          }}
                          className="mt-1.5 w-full border px-3 py-2 text-xs focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        style={{
                          backgroundColor: theme.accent,
                          color: theme.accentText,
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-xs font-semibold"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send Brief</span>
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </main>

          {/* Interactive Bottom Terminal Panel */}
          {terminalOpen && (
            <section
              aria-label="Interactive Terminal"
              style={{ backgroundColor: theme.side, borderColor: theme.border }}
              className="flex h-52 shrink-0 flex-col border-t"
            >
              <div
                style={{ borderColor: theme.border }}
                className="flex items-center gap-6 border-b px-4 text-[11px] tracking-wider uppercase"
              >
                {(['TERMINAL', 'PROBLEMS', 'OUTPUT'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setPanelTab(t)}
                    style={{
                      borderBottomColor: panelTab === t ? theme.accent : 'transparent',
                      color: panelTab === t ? theme.text : theme.muted,
                    }}
                    className="cursor-pointer border-b-2 py-2"
                  >
                    {t}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setTerminalOpen(false)}
                  aria-label="Close terminal"
                  className="ml-auto cursor-pointer p-1"
                  style={{ color: theme.muted }}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div
                onClick={() => termInputRef.current?.focus()}
                className="min-h-0 flex-1 overflow-y-auto px-4 py-3 text-xs leading-6"
              >
                {panelTab === 'TERMINAL' && (
                  <>
                    {termLines.map((line, i) => (
                      <p
                        key={i}
                        style={{
                          color:
                            line.tone === 'error'
                              ? '#DC2626'
                              : line.tone === 'accent'
                                ? theme.code
                                : theme.text,
                        }}
                      >
                        {line.prompt && (
                          <span className="mr-2" style={{ color: theme.code }}>
                            {line.prompt}
                          </span>
                        )}
                        {line.text}
                      </p>
                    ))}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (termInput.trim()) {
                          setCmdHistory((prev) => [...prev, termInput]);
                        }
                        runCommand(termInput);
                        setTermInput('');
                        setHistCursor(-1);
                      }}
                      className="flex items-center gap-2"
                    >
                      <label htmlFor="lab-term-in" className="shrink-0" style={{ color: theme.code }}>
                        {promptLabel}
                      </label>
                      <input
                        id="lab-term-in"
                        ref={termInputRef}
                        value={termInput}
                        onChange={(e) => setTermInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                            e.preventDefault();
                            if (cmdHistory.length === 0) return;
                            const next = Math.max(
                              -1,
                              Math.min(
                                cmdHistory.length - 1,
                                histCursor + (e.key === 'ArrowUp' ? 1 : -1)
                              )
                            );
                            setHistCursor(next);
                            setTermInput(
                              next < 0 ? '' : cmdHistory[cmdHistory.length - 1 - next]
                            );
                          }
                        }}
                        autoComplete="off"
                        spellCheck={false}
                        className="min-w-0 flex-1 bg-transparent focus:outline-none"
                        style={{ color: theme.text }}
                      />
                    </form>
                    <div ref={termEndRef} />
                  </>
                )}
                {panelTab === 'PROBLEMS' && (
                  <p style={{ color: theme.muted }}>
                    0 errors, 0 warnings across workspace modules.
                  </p>
                )}
                {panelTab === 'OUTPUT' && (
                  <p style={{ color: theme.muted }}>
                    Yazid Kamil Build Pipeline ready · Vite + Three.js + TypeScript.
                  </p>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <footer
        style={{ backgroundColor: theme.accent, color: theme.accentText }}
        className="flex h-6 shrink-0 items-center justify-between px-4 text-[11px]"
      >
        <div className="flex items-center gap-4">
          <span>branch: main</span>
          <span>{activeMeta.lang}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">{theme.name}</span>
          <span>UTF-8</span>
        </div>
      </footer>

      {/* Command Palette Modal */}
      {paletteOpen && (
        <div
          onClick={() => setPaletteOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-20 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: theme.side,
              borderColor: theme.border,
              color: theme.text,
            }}
            className="w-full max-w-lg border shadow-2xl"
          >
            <div style={{ borderColor: theme.border }} className="border-b px-4 py-3">
              <input
                autoFocus
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder="Type a file name, theme, or navigation command…"
                className="w-full bg-transparent text-xs focus:outline-none"
                style={{ color: theme.text }}
              />
            </div>
            <div className="max-h-72 overflow-y-auto py-1">
              {paletteItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.play('hit');
                    item.run();
                    setPaletteOpen(false);
                    setPaletteQuery('');
                  }}
                  className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left text-xs transition-opacity hover:opacity-75"
                >
                  <span>{item.label}</span>
                  <span style={{ color: theme.muted }}>{item.hint}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
