import { Link } from "react-router";
import { Terminal, FolderGit, GitBranch } from "lucide-react";

const Login = () => {
    return (
        <div className="relative min-h-screen overflow-hidden bg-background text-text-primary">

            {/* BACKGROUND */}
            <div className="absolute inset-0 z-0">

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(191,0,255,0.08),transparent_70%)]" />

                <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
                    alt="background"
                    className="w-full h-full object-cover opacity-20"
                />
            </div>

            {/* NAVBAR */}
            <header className="fixed top-0 left-0 w-full h-16 z-50 border-b border-white/5 bg-black/30 backdrop-blur-xl">

                <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">

                    <div className="flex items-center gap-4">

                        <h1 className="font-mono text-primary tracking-widest text-sm md:text-base">
                            DevHub
                        </h1>

                        <div className="w-px h-4 bg-border" />

                        <span className="text-text-muted font-mono text-xs md:text-sm">
                            v1.0.4-stable
                        </span>
                    </div>

                    <Terminal
                        size={22}
                        className="text-primary"
                    />
                </div>
            </header>

            {/* MAIN */}
            <main className="relative z-10 flex items-center justify-center min-h-screen px-5 pt-24 pb-10">

                <div className="w-full max-w-xl">

                    {/* HEADER */}
                    <div className="mb-10">

                        <div className="flex items-center gap-2 text-primary font-mono uppercase text-sm mb-4">

                            <Terminal size={18} />

                            <span>auth_protocol</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold font-headline leading-none mb-5">
                            Resume Session.
                        </h1>

                        <p className="text-text-secondary text-lg leading-relaxed max-w-lg">
                            Authenticate with the DevHub network to access your
                            developer workspace and synchronized cloud identity.
                        </p>
                    </div>

                    {/* LOGIN CARD */}
                    <div className="bg-surface/70 backdrop-blur-xl border border-white/5 rounded-2xl p-6 md:p-8 shadow-glow">

                        <form className="space-y-6">

                            {/* EMAIL */}
                            <div>

                                <label className="flex items-center gap-2 text-sm uppercase tracking-widest font-mono text-text-secondary mb-3">

                                    <span className="text-primary">{">"}</span>

                                    email_address
                                </label>

                                <input
                                    type="email"
                                    placeholder="developer@node.dev"
                                    className="w-full bg-black/60 border border-border rounded-xl px-4 py-4 font-mono text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
                                />
                            </div>

                            {/* PASSWORD */}
                            <div>

                                <label className="flex items-center gap-2 text-sm uppercase tracking-widest font-mono text-text-secondary mb-3">

                                    <span className="text-primary">{">"}</span>

                                    access_phrase
                                </label>

                                <input
                                    type="password"
                                    placeholder="••••••••••••••"
                                    className="w-full bg-black/60 border border-border rounded-xl px-4 py-4 font-mono text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
                                />
                            </div>

                            {/* REMEMBER + FORGOT */}
                            <div className="flex items-center justify-between gap-4 flex-wrap">

                                <label className="flex items-center gap-2 text-sm text-text-secondary">

                                    <input
                                        type="checkbox"
                                        className="accent-primary"
                                    />

                                    Keep session active
                                </label>

                                <button
                                    type="button"
                                    className="text-sm text-primary hover:underline"
                                >
                                    Reset credentials
                                </button>
                            </div>

                            {/* LOGIN BUTTON */}
                            <button
                                type="submit"
                                className="w-full py-4 rounded-xl bg-primary text-black font-mono tracking-[0.3em] text-sm font-semibold shadow-glow hover:scale-[1.01] active:scale-[0.98] transition-all"
                            >
                                AUTHENTICATE_NODE
                            </button>
                        </form>

                        {/* DIVIDER */}
                        <div className="flex items-center gap-4 py-8">

                            <div className="flex-1 h-px bg-border" />

                            <span className="text-text-muted text-sm font-mono">
                                OR PROTOCOL
                            </span>

                            <div className="flex-1 h-px bg-border" />
                        </div>

                        {/* SOCIAL LOGIN */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <button className="flex items-center justify-center gap-3 py-4 border border-border rounded-xl font-mono hover:bg-white/5 transition">

                                <FolderGit size={18} />

                                GitHub
                            </button>

                            <button className="flex items-center justify-center gap-3 py-4 border border-border rounded-xl font-mono hover:bg-white/5 transition">

                                <GitBranch size={18} />

                                GitLab
                            </button>
                        </div>
                    </div>

                    {/* FOOTER META */}
                    <div className="mt-10 flex flex-col items-center gap-4">

                        <p className="text-text-secondary text-center">

                            New to DevAps?{" "}

                            <Link
                                to="/register"
                                className="text-primary hover:underline"
                            >
                                Initialize account
                            </Link>
                        </p>

                        <div className="flex items-center gap-4 text-xs font-mono text-text-muted">

                            <span>AUTH_LAYER: TLS_1.3</span>

                            <div className="w-1 h-1 rounded-full bg-primary" />

                            <span>STATUS: ONLINE</span>
                        </div>
                    </div>
                </div>
            </main>

            {/* FOOTER */}
            <footer className="relative z-10 border-t border-white/5 py-6 px-6">

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

                    <span className="font-mono text-secondary text-sm">
                        © 2024 DEVHUB // ACCESS_LAYER
                    </span>

                    <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-mono text-text-secondary">

                        <a href="#">
                            Documentation
                        </a>

                        <a href="#">
                            API Reference
                        </a>

                        <a href="#">
                            Status
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Login;