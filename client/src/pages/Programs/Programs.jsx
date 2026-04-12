import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import FilterBar from '../../components/FilterBar';
import Card from '../../components/Card';

export default function Programs() {
  const [filter, setFilter] = useState('All');
  return (
    <div>
      <PageHeader title="Program Finder" subtitle="US composition programs at conservatories and universities" />
      <FilterBar filters={['All', 'Conservatory', 'University', 'Liberal Arts']} active={filter} onSelect={setFilter} />
      <Card><p style={{ color: 'var(--text-muted)' }}>NASM-accredited composition programs will appear here with degree info, faculty, and specializations.</p></Card>
    </div>
  );
}
