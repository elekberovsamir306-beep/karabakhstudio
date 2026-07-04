import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, User, LogOut, Settings } from 'lucide-react';
import Logo from './Logo';
import { base44 } from '@/api/base44Client';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Game', to: '/game' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'News', to: '/news' },
  { label: 'Careers', to: '/careers' },
  { label: 'Media', to: '/media' },
  { label: 'Contact', to: '/contact' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    base44.auth.isAuthenticated().then(async (authed) => {
      if (authed) {
        try {
          const me = await base44.auth.me();
          setUser(me);
        } catch {}
      }
    });
  }, [location.pathname]);

  const handleLogout = async () => {
    await base44.auth.logout();
    setUser(null);
    window.location.href = '/';
  };

  const isAdmin = user && ['founder', 'admin', 'developer', 'moderator'].includes(user.role);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-strong border-b border-gold/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex-shrink-0">
              <Logo size="sm" />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative px-4 py-2 font-heading text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-200 ${
                      active ? 'text-gold' : 'text-steel/70 hover:text-gold'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 glass px-3 py-2 clip-tactical-sm hover:border-gold/30 transition-all"
                  >
                    <div className="w-7 h-7 rounded-full bg-gold/20 flex items-center justify-center">
                      <User className="w-4 h-4 text-gold" />
                    </div>
                    <span className="font-heading text-xs tracking-wider text-steel max-w-[100px] truncate">
                      {user.full_name || user.email}
                    </span>
                    <ChevronDown className="w-3 h-3 text-steel/50" />
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 top-full mt-2 w-56 glass-strong clip-tactical p-2"
                      >
                        {isAdmin && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2 px-3 py-2.5 text-sm text-steel/80 hover:text-gold hover:bg-gold/5 rounded transition-colors"
                          >
                            <Settings className="w-4 h-4" />
                            Command Center
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-steel/80 hover:text-red-400 hover:bg-red-500/5 rounded transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="font-heading text-xs font-medium tracking-[0.15em] uppercase text-steel/70 hover:text-gold transition-colors px-4 py-2"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="font-heading text-xs font-semibold tracking-[0.15em] uppercase bg-gold text-obsidian px-5 py-2.5 clip-tactical-sm hover:bg-gold/90 transition-colors"
                  >
                    Enlist
                  </Link>
                </>
              )}
            </div>

            <button
              className="lg:hidden text-steel p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden glass-strong border-t border-gold/10 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = location.pathname === link.to;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`px-4 py-3 font-heading text-sm font-medium tracking-[0.1em] uppercase transition-colors ${
                        active ? 'text-gold bg-gold/5' : 'text-steel/70'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <div className="tactical-divider my-3" />
                {user ? (
                  <>
                    {isAdmin && (
                      <Link to="/admin" className="px-4 py-3 font-heading text-sm tracking-wider uppercase text-steel/70">
                        Command Center
                      </Link>
                    )}
                    <button onClick={handleLogout} className="text-left px-4 py-3 font-heading text-sm tracking-wider uppercase text-red-400">
                      Sign Out
                    </button>
                  </>
                ) : (
                  <div className="flex gap-3 px-4">
                    <Link to="/login" className="flex-1 text-center px-4 py-3 font-heading text-sm tracking-wider uppercase border border-gold/30 text-gold clip-tactical-sm">
                      Login
                    </Link>
                    <Link to="/register" className="flex-1 text-center px-4 py-3 font-heading text-sm tracking-wider uppercase bg-gold text-obsidian clip-tactical-sm">
                      Enlist
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}