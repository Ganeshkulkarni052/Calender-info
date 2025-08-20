import React, { useState, useEffect } from 'react';
import { differenceInCalendarDays, parseISO } from 'date-fns';
import type { Category, Task } from '../types';

interface Props {
  tasks: Task[];
  onFilter: (tasks: Task[]) => void;
}

export const Filters: React.FC<Props> = ({ tasks, onFilter }) => {
  const categories: Category[] = ['To Do','In Progress','Review','Completed'];
  const durations = [7,14,21];

  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);

  useEffect(() => {
    let filtered = [...tasks];

    if(selectedCategories.length > 0){
      filtered = filtered.filter(t => selectedCategories.includes(t.category));
    }

    if(selectedDuration){
      filtered = filtered.filter(t => differenceInCalendarDays(parseISO(t.endDate), parseISO(t.startDate)) + 1 <= selectedDuration);
    }

    if(search.trim() !== ''){
      filtered = filtered.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
    }

    onFilter(filtered);
  }, [tasks, search, selectedCategories, selectedDuration]);

  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="category-filters">
        <b>Categories:</b>
        {categories.map(cat => (
          <label key={cat}>
            <input
              type="checkbox"
              checked={selectedCategories.includes(cat)}
              onChange={()=> setSelectedCategories(prev => prev.includes(cat) ? prev.filter(c=>c!==cat) : [...prev,cat])}
            /> {cat}
          </label>
        ))}
      </div>
      <div className="duration-filters">
        <b>Duration (days):</b>
        {durations.map(d => (
          <label key={d}>
            <input
              type="radio"
              checked={selectedDuration === d}
              onChange={()=>setSelectedDuration(d)}
            /> {d} days
          </label>
        ))}
      </div>
    </div>
  );
};
