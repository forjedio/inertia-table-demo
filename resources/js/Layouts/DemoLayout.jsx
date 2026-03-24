import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { Sun, Moon, Monitor, ExternalLink, BookOpen } from 'lucide-react';

const demos = [
    {
        name: 'Basic Table',
        href: '/',
        description: 'A simple table with sorting, searching, and pagination. No customisation - just the default UI from a PHP table class.',
    },
    {
        name: 'Actions Column',
        href: '/actions',
        description: 'Adds an actions column as the first column using ActionsColumn::make() in PHP, with a custom React render prop for per-row buttons.',
    },
    {
        name: 'Pagination',
        href: '/pagination',
        description: 'Comparing simplePaginate() and paginate() side by side.',
    },
];

const modes = ['system', 'light', 'dark'];
const modeIcons = { system: Monitor, light: Sun, dark: Moon };

function applyTheme(mode) {
    const root = document.documentElement;
    if (mode === 'dark') {
        root.classList.add('dark');
    } else if (mode === 'light') {
        root.classList.remove('dark');
    } else {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }
}

function useTheme() {
    const [mode, setMode] = useState(() => {
        if (typeof window === 'undefined') return 'system';
        return localStorage.getItem('theme') || 'system';
    });

    useEffect(() => {
        applyTheme(mode);
        localStorage.setItem('theme', mode);

        if (mode === 'system') {
            const mq = window.matchMedia('(prefers-color-scheme: dark)');
            const handler = () => applyTheme('system');
            mq.addEventListener('change', handler);
            return () => mq.removeEventListener('change', handler);
        }
    }, [mode]);

    const cycle = () => {
        const next = modes[(modes.indexOf(mode) + 1) % modes.length];
        setMode(next);
    };

    return { mode, cycle };
}

export default function DemoLayout({ children, title, description }) {
    const { url } = usePage();
    const { mode, cycle } = useTheme();
    const Icon = modeIcons[mode];

    return (
        <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-[#09090b]">
            <nav className="sticky top-0 z-10 border-b border-gray-950/5 bg-white/90 backdrop-blur-xl dark:border-white/5 dark:bg-[#09090b]/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/" className="text-[15px] font-semibold tracking-tight text-gray-950 dark:text-white">
                            Inertia Table Demo
                        </Link>

                        <div className="flex items-center">
                            <div className="flex items-center rounded-lg bg-gray-100/80 p-0.5 dark:bg-white/5">
                                {demos.map((demo) => {
                                    const pathname = url.split('?')[0];
                                    const isActive = pathname === demo.href || (demo.href !== '/' && pathname.startsWith(demo.href));
                                    return (
                                        <Link
                                            key={demo.href}
                                            href={demo.href}
                                            className={`relative px-3 py-1.5 rounded-md text-[13px] font-medium transition-all duration-200 ${
                                                isActive
                                                    ? 'bg-white text-gray-950 shadow-sm shadow-gray-950/5 dark:bg-white/10 dark:text-white dark:shadow-none'
                                                    : 'text-gray-500 hover:text-gray-950 dark:text-gray-500 dark:hover:text-gray-300'
                                            }`}
                                        >
                                            {demo.name}
                                        </Link>
                                    );
                                })}
                            </div>

                            <div className="ml-3 flex items-center gap-0.5">
                                <a
                                    href="https://inertia-table.forjed.io/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium text-gray-500 transition-colors hover:text-gray-950 dark:text-gray-500 dark:hover:text-gray-300"
                                >
                                    <BookOpen className="h-3.5 w-3.5" />
                                    Docs
                                    <ExternalLink className="h-2.5 w-2.5 opacity-40" />
                                </a>

                                <button
                                    onClick={cycle}
                                    className="rounded-md p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:text-gray-600 dark:hover:bg-white/5 dark:hover:text-gray-400"
                                    title={`Theme: ${mode}`}
                                >
                                    <Icon className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-1">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-5">
                    <div className="border-l-[3px] border-amber-500 pl-4">
                        <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            {title}
                        </h1>
                        {description && (
                            <p className="mt-1 text-[13px] leading-relaxed text-gray-500 dark:text-gray-400">
                                {description}
                            </p>
                        )}
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
                    {children}
                </div>
            </main>

            <footer className="border-t border-gray-950/5 dark:border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-[13px] text-gray-400 dark:text-gray-600">
                                Made by{' '}
                                <a
                                    href="https://forjed.io"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-gray-500 transition-colors hover:text-gray-950 dark:text-gray-500 dark:hover:text-white"
                                >
                                    Forjed
                                </a>
                                <span className="mx-1.5 text-gray-300 dark:text-gray-700">/</span>
                                Open Source MIT
                            </span>
                        </div>
                        <div className="flex items-center gap-4">
                            <a
                                href="https://inertia-table.forjed.io/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[13px] text-gray-400 transition-colors hover:text-gray-600 dark:text-gray-600 dark:hover:text-gray-400"
                            >
                                Documentation
                            </a>
                            <a
                                href="https://github.com/forjedio/inertia-table"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[13px] text-gray-400 transition-colors hover:text-gray-600 dark:text-gray-600 dark:hover:text-gray-400"
                            >
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
