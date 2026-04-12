import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import FilterBar from '../../components/FilterBar';
import Card from '../../components/Card';

export default function Scholarships() {
  const [filter, setFilter] = useState('All');
  return (
    <div>
      <PageHeader title="Scholarships & Grants" subtitle="Composition-specific financial aid across US institutions" />
      <FilterBar filters={['All', 'Undergrad', 'Graduate', 'DMA', 'Open']} active={filter} onSelect={setFilter} />
      <Card><p style={{ color: 'var(--text-muted)' }}>Scholarship listings will appear here once scrapers are running. This section will show filtered, searchable scholarships with deadline tracking.</p></Card>
    </div>
  );
}
