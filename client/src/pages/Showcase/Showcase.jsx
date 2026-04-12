import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

export default function Showcase() {
  return (
    <div>
      <PageHeader title="Composition Showcase" subtitle="Discover original works by composition students">
        <button style={{
          padding: '8px 20px', borderRadius: 8, background: 'var(--accent)',
          border: 'none', color: '#fff', fontSize: 13, fontWeight: 600,
        }}>+ Submit Your Work</button>
      </PageHeader>
      <Card><p style={{ color: 'var(--text-muted)' }}>Student compositions will appear here. Upload scores, link audio/video, and share your work with the community.</p></Card>
    </div>
  );
}
