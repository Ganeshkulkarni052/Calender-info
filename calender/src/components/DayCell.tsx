import React from 'react';
import type { Task } from '../types';
import { isDateInRange } from '../utils/date';

interface DayCellProps {
  date: string;
  tasks: Task[];
  onCellClick: (date: string) => void;
  onTaskDragStart: (task: Task, e: React.MouseEvent) => void;
  onTaskResizeStart: (task: Task, side: 'left' | 'right', e: React.MouseEvent) => void;
}

export const DayCell: React.FC<DayCellProps> = ({ date, tasks, onCellClick, onTaskDragStart, onTaskResizeStart }) => {
  const tasksForDay = tasks.filter(t => isDateInRange(date, t.startDate, t.endDate));

  return (
   <div className="day-cell" onMouseDown={() => onCellClick(date)}>
  <div className="day-number">{new Date(date).getDate()}</div>
  {tasksForDay.map(task => (
    <div key={task.id} className={`task-wrapper task-${task.category.replace(' ','').toLowerCase()}`} 
         onMouseDown={(e)=>onTaskDragStart(task,e)}>
      {task.title}
      <div className="resize-handle left" onMouseDown={(e)=>onTaskResizeStart(task,'left',e)} />
      <div className="resize-handle right" onMouseDown={(e)=>onTaskResizeStart(task,'right',e)} />
    </div>
  ))}
</div>

  );
};
