import React from 'react';
import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const colorMap: Record<string,string> = {
    'To Do': '#3498db',
    'In Progress': '#f1c40f',
    'Review': '#9b59b6',
    'Completed': '#2ecc71'
  };

  return (
    <div
      className="task-bar"
      style={{ backgroundColor: colorMap[task.category] || '#777' }}
    >
      {task.title}
    </div>
  );
};
