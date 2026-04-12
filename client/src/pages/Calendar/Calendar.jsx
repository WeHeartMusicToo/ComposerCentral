import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

export default function Calendar() {
  return (
    <div>
      <PageHeader title="Calendar" subtitle="All deadlines and events in one view" />
      <Card><p style={{ color: 'var(--text-muted)' }}>A unified calendar showing scholarship deadlines, commission deadlines, events, and application dates will be here.</p></Card>
    </div>
  );
}
