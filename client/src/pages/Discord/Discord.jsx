import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

export default function Discord() {
  return (
    <div>
      <PageHeader title="Discord Directory" subtitle="Composition communities on Discord" />
      <Card><p style={{ color: 'var(--text-muted)' }}>A curated directory of Discord servers for music composition will appear here.</p></Card>
    </div>
  );
}
