import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Music, Award, Briefcase, Calendar, BookOpen, Users, Globe, MessageCircle, Star, Search, Bell, User, Menu, X } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: Globe },
  { path: '/scholarships', label: 'Scholarships', icon: Award },
  { path: '/commissions', label: 'Commissions', icon: Music },
  { path: '/jobs', label: 'Jobs', icon: Briefcase },
  { path: '/showcase', label: 'Showcase', icon: Star },
  { path: '/programs', label: 'Programs', icon: BookOpen },
  { path: '/events', label: 'Events', icon: Users },
  { path: '/calendar', label: 'Calendar', icon: Calendar },
  { path: '/resources', label: 'Resources', icon: BookOpen },
  { path: '/discord', label: 'Discord', icon: MessageCircle },
];

export default function Layout({ children }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside style={{
        width: 240,
        background: 'var(--surface)',
        borderRight: '1px solid var(--border)',
        padding: '20px 12px',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', marginBottom: 28, textDecoration: 'none' }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(124, 92, 252, 0.2)',
          }}>
            <Music size={18} color="#fff" />
          </div>
          <span style={{ fontSize: 17, fontWeight: 800, color: 'var(--text)', letterSpacing: -0.5 }}>
            Composer<span style={{ color: 'var(--accent)' }}>Central</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 16px', borderRadius: 10,
                background: isActive ? 'var(--accent-glow)' : 'transparent',
                border: isActive ? '1px solid rgba(124, 92, 252, 0.27)' : '1px solid transparent',
                color: isActive ? 'var(--accent-light)' : 'var(--text-muted)',
                fontSize: 14, fontWeight: isActive ? 600 : 400,
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}>
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Join Discord CTA */}
        <div style={{ marginTop: 'auto', padding: '16px 12px', borderTop: '1px solid var(--border)' }}>
          <div style={{
            background: 'var(--accent-glow)', borderRadius: 12, padding: 16,
            border: '1px solid rgba(124, 92, 252, 0.13)',
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-light)', marginBottom: 4 }}>Join the community</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 }}>Connect with composition students</div>
            <button style={{
              marginTop: 10, padding: '6px 14px', borderRadius: 8,
              background: 'var(--accent)', color: '#fff', border: 'none',
              fontSize: 12, fontWeight: 600, width: '100%',
            }}>Join Discord</button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top bar */}
        <header style={{
          height: 60, borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 28px', background: 'var(--surface)',
          position: 'sticky', top: 0, zIndex: 10,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, flex: 1,
            maxWidth: 400, background: 'var(--bg)', borderRadius: 10,
            padding: '0 14px', border: '1px solid var(--border)',
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input placeholder="Quick search..." style={{
              background: 'transparent', border: 'none', color: 'var(--text)',
              fontSize: 13, padding: '10px 0', outline: 'none', width: '100%',
            }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', position: 'relative' }}>
              <Bell size={20} />
            </button>
            <Link to="/profile" style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent), var(--gold))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <User size={16} color="#fff" />
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: 28, overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
