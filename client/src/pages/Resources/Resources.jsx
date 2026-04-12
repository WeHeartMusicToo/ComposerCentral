import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

export default function Resources() {
  return (
    <div>
      <PageHeader title="Resource Library" subtitle="Guides, articles, and tutorials for composition students" />
      <Card><p style={{ color: 'var(--text-muted)' }}>Articles and guides will appear here — from choosing programs to getting commissions to notation software comparisons.</p></Card>
    </div>
  );
}
