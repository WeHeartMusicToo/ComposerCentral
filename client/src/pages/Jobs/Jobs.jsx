import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import FilterBar from '../../components/FilterBar';
import Card from '../../components/Card';

export default function Jobs() {
  const [filter, setFilter] = useState('All');
  return (
    <div>
      <PageHeader title="Composition Jobs" subtitle="Teaching, scoring, arranging, and more" />
      <FilterBar filters={['All', 'Faculty', 'Contract', 'Full-time', 'Freelance']} active={filter} onSelect={setFilter} />
      <Card><p style={{ color: 'var(--text-muted)' }}>Job listings will appear here from HigherEdJobs, college departments, and community submissions.</p></Card>
    </div>
  );
}
