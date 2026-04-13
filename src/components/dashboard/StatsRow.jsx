import React from 'react';
import StatCard from '../shared/StatCard';

export default function StatsRow({ totalCount, completedCount, remainingCount, progressPercent }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
      <StatCard 
        label="Total Tasks" 
        value={totalCount} 
        subtitle="All time" 
        color="#e2e8f0" 
      />
      <StatCard 
        label="Completed" 
        value={completedCount} 
        subtitle="Done ✓" 
        color="#22c55e" 
      />
      <StatCard 
        label="Remaining" 
        value={remainingCount} 
        subtitle="To do" 
        color="#f59e0b" 
      />
      <StatCard 
        label="Progress" 
        value={`${progressPercent}%`} 
        subtitle="" 
        color="#6366f1"
        progress={progressPercent}
      />
    </div>
  );
}
