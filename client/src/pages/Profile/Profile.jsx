import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

export default function Profile() {
  return (
    <div>
      <PageHeader title="Your Profile" subtitle="Manage your account and saved items" />
      <Card><p style={{ color: 'var(--text-muted)' }}>Login and registration will be available here. Save scholarships, track commissions, and manage your showcase submissions.</p></Card>
    </div>
  );
}
