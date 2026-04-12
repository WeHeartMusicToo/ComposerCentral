import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import FilterBar from '../../components/FilterBar';
import Card from '../../components/Card';

export default function Commissions() {
  const [filter, setFilter] = useState('All');
  return (
    <div>
      <PageHeader title="Commissions & Calls for Scores" subtitle="Open opportunities for new compositions" />
      <FilterBar filters={['All', 'Commissions', 'Calls for Scores', 'Competitions', 'Residencies']} active={filter} onSelect={setFilter} />
      <Card><p style={{ color: 'var(--text-muted)' }}>Commission opportunities will appear here once scrapers are running. Aggregated from ACF, NewMusicUSA, Scorefolio, and more.</p></Card>
    </div>
  );
}
