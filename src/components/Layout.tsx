import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navItems = [
        { path: '/', label: '占う (Divination)' },
        { path: '/science', label: '科学と易 (Science)' },
        { path: '/history', label: '歴史 (History)' },
        { path: '/experiences', label: '体験 (Voice)' },
        { path: '/about', label: '解説 (System)' },
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-200 overflow-x-hidden relative">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 stars opacity-30"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#050510] via-[#0a1525] to-[#001f3f] -z-10"></div>
            </div>

            {/* Header */}
            <header className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
                <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
                    <Link to="/" className="text-xl font-serif text-primary tracking-widest flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        <span>八十一占</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex gap-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-sm tracking-wider hover:text-primary transition-colors ${location.pathname === item.path ? 'text-primary' : 'text-gray-400'}`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button onClick={toggleMenu} className="md:hidden text-gray-300 hover:text-white">
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </header>

            {/* Mobile Nav Overlay */}
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="fixed inset-x-0 top-[60px] z-40 bg-[#0a1525]/95 backdrop-blur-lg border-b border-white/10 md:hidden pb-4"
                >
                    <nav className="flex flex-col p-4 gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={`text-lg tracking-widest ${location.pathname === item.path ? 'text-primary' : 'text-gray-300'}`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </motion.div>
            )}

            {/* Main Content */}
            <main className="flex-grow pt-24 px-4 pb-12 z-10 w-full max-w-4xl mx-auto">
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.div>
            </main>

            <footer className="py-8 text-center text-xs text-gray-600 border-t border-white/5 mx-4">
                &copy; 2025 Yaichi All Rights Reserved.
            </footer>
        </div>
    );
};
