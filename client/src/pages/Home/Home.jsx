import { Link } from 'react-router-dom';
import { Search, Award, Music, Briefcase, Globe, ChevronRight, Star, Heart } from 'lucide-react';
import Card from '../../components/Card';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: `${color}18`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={22} color={color} />
        </div>
        <div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{label}</div>
        </div>
      </div>
    </Card>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(124,92,252,0.08), var(--card))',
        borderRadius: 18, padding: '40px 36px', marginBottom: 28,
        border: '1px solid rgba(124,92,252,0.13)',
      }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, margin: 0, lineHeight: 1.2 }}>
          Everything a composition<br />major needs. One place.
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 16, marginTop: 12, maxWidth: 520, lineHeight: 1.5 }}>
          Scholarships, commissions, jobs, events, programs, and a community of composers — all searchable, always updated.
        </p>
        <div style={{
          display: 'flex', gap: 8, marginTop: 20, maxWidth: 500,
          background: 'var(--surface)', borderRadius: 12, padding: 4,
          border: '1px solid var(--border)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '0 12px' }}>
            <Search size={18} color="var(--text-muted)" />
          </div>
          <input placeholder="Search scholarships, commissions, programs..." style={{
            flex: 1, background: 'transparent', border: 'none',
            color: 'var(--text)', fontSize: 14, padding: '12px 0', outline: 'none',
          }} />
          <button style={{
            padding: '8px 20px', borderRadius: 8, background: 'var(--accent)',
            color: '#fff', border: 'none', fontWeight: 600, fontSize: 13,
          }}>Search</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        <StatCard icon={Award} label="Scholarships" value="--" color="var(--gold)" />
        <StatCard icon={Music} label="Commissions" value="--" color="var(--accent)" />
        <StatCard icon={Briefcase} label="Jobs" value="--" color="var(--green)" />
        <StatCard icon={Globe} label="Programs" value="--" color="var(--accent-light)" />
      </div>

      {/* Placeholder sections */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Latest Commissions</h3>
            <Link to="/commissions" style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
              View all <ChevronRight size={14} />
            </Link>
          </div>
          <Card><p style={{ color: 'var(--text-muted)' }}>Commissions will appear here once scrapers are running.</p></Card>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Featured Compositions</h3>
            <Link to="/showcase" style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
              View all <ChevronRight size={14} />
            </Link>
          </div>
          <Card><p style={{ color: 'var(--text-muted)' }}>Student compositions will appear here.</p></Card>
        </div>
      </div>
    </div>
  );
}
