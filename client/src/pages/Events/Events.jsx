import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

export default function Events() {
  return (
    <div>
      <PageHeader title="Events & Meetups" subtitle="Composition meetups, workshops, and conferences" />
      <Card><p style={{ color: 'var(--text-muted)' }}>Events from Meetup.com, Eventbrite, and community submissions will appear here.</p></Card>
    </div>
  );
}
