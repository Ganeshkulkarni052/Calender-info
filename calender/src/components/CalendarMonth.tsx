import React, { useState, useRef } from 'react';
import { getMonthDays, diffDays, formatDate } from '../utils/date';
import { TaskModal } from './TaskModal';
import { useTasks } from '../context/TaskContext';
import type { Task } from '../types';
import './calender.css';

interface Props {
  year: number;
  month: number;
  tasks: Task[];
}

export const CalendarMonth: React.FC<Props> = ({ year, month, tasks }) => {
  const { updateTask } = useTasks();
  const days = getMonthDays(year, month);
  const calendarRef = useRef<HTMLDivElement>(null);

  const [selectionStart,setSelectionStart] = useState<string>('');
  const [selectionEnd,setSelectionEnd] = useState<string>('');
  const [modalOpen,setModalOpen] = useState(false);

  const [dragTask,setDragTask] = useState<Task | null>(null);
  const [dragStartX,setDragStartX] = useState<number>(0);
  const [dragStartDate,setDragStartDate] = useState<Date | null>(null);

  const [resizeTask,setResizeTask] = useState<Task | null>(null);
  const [resizeSide,setResizeSide] = useState<'left'|'right'|null>(null);
  const [resizeStartX,setResizeStartX] = useState<number>(0);

  const handleMouseDown = (date:string) => {
    setSelectionStart(date); setSelectionEnd(date);
    const move=(e:MouseEvent)=>{ const t = e.target as HTMLElement; if(t.dataset.date) setSelectionEnd(t.dataset.date) }
    const up=()=>{ document.removeEventListener('mousemove',move); document.removeEventListener('mouseup',up); if(selectionStart&&selectionEnd)setModalOpen(true)}
    document.addEventListener('mousemove',move); document.addEventListener('mouseup',up);
  }

  const startDragTask = (task:Task,e:React.MouseEvent)=>{
    e.stopPropagation();
    setDragTask(task); setDragStartX(e.clientX); setDragStartDate(new Date(task.startDate));
    const move=(ev:MouseEvent)=>{
      if(!dragTask||!dragStartDate) return;
      const deltaX = ev.clientX - dragStartX;
      const dayWidth = calendarRef.current!.offsetWidth / days.length;
      const dayShift = Math.round(deltaX/dayWidth);
      if(dayShift===0) return;
      const newStart = new Date(dragStartDate); newStart.setDate(newStart.getDate()+dayShift);
      const duration = diffDays(dragTask.startDate,dragTask.endDate);
      const newEnd = new Date(newStart); newEnd.setDate(newStart.getDate()+duration-1);
      updateTask({...dragTask,startDate:formatDate(newStart), endDate:formatDate(newEnd)});
    };
    const up=()=>{ setDragTask(null); setDragStartDate(null); document.removeEventListener('mousemove',move); document.removeEventListener('mouseup',up);}
    document.addEventListener('mousemove',move); document.addEventListener('mouseup',up);
  }

  const startResize=(task:Task,side:'left'|'right',e:React.MouseEvent)=>{
    e.stopPropagation();
    setResizeTask(task); setResizeSide(side); setResizeStartX(e.clientX);
    const move=(ev:MouseEvent)=>{
      if(!resizeTask||!resizeSide) return;
      const deltaX = ev.clientX - resizeStartX;
      const dayWidth = calendarRef.current!.offsetWidth / days.length;
      const dayShift = Math.round(deltaX/dayWidth);
      if(dayShift===0) return;
      const start=new Date(resizeTask.startDate); const end=new Date(resizeTask.endDate);
      let newStart = new Date(start); let newEnd = new Date(end);
      if(resizeSide==='left'){ newStart.setDate(start.getDate()+dayShift); if(newStart>=end) return; }
      else{ newEnd.setDate(end.getDate()+dayShift); if(newEnd<=start) return; }
      updateTask({...resizeTask,startDate:formatDate(newStart),endDate:formatDate(newEnd)});
      setResizeStartX(ev.clientX);
    };
    const up=()=>{ setResizeTask(null); setResizeSide(null); document.removeEventListener('mousemove',move); document.removeEventListener('mouseup',up);}
    document.addEventListener('mousemove',move); document.addEventListener('mouseup',up);
  }

  const getTaskPositions = (tasks: Task[], days: string[]) => {
    const positions: Record<string, number[]> = {};
    const maxRows: Record<string, number> = {};
    tasks.forEach(t=>{
      const startIdx = days.indexOf(t.startDate);
      const endIdx = days.indexOf(t.endDate);
      for(let i=startIdx;i<=endIdx;i++){
        const day = days[i];
        if(!positions[day]) positions[day]=[];
        const row = positions[day].length;
        positions[day].push(row);
        maxRows[day] = Math.max(maxRows[day]||0, row+1);
      }
    });
    return { positions, maxRows };
  }

  const { positions } = getTaskPositions(tasks, days);

  const weeks: string[][] = [];
  let week: string[] = [];
  days.forEach((day, i)=>{
    const dayOfWeek = new Date(day).getDay();
    if(i===0 && dayOfWeek!==0) week = Array(dayOfWeek).fill('');
    week.push(day);
    if(week.length===7) { weeks.push(week); week=[]; }
  });
  if(week.length>0) weeks.push([...week, ...Array(7-week.length).fill('')]);

  const getTaskClass = (task: Task) => `task-bar task-${task.category.replace(' ','').toLowerCase()}`;
  const getTaskStyle = (task: Task) => {
    const startIndex = days.indexOf(task.startDate);
    const span = diffDays(task.startDate, task.endDate);
    const top = positions[task.startDate]?.indexOf(positions[task.startDate]?.find(i=>i>=0)!) || 0;
    return { left: `${(startIndex/days.length)*100}%`, width: `${(span/days.length)*100}%`, top: `${top*28}px` };
  }

  return (
    <div className="calendar-month-container">
      <div className="week-header">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day=><div key={day} className="week-day">{day}</div>)}
      </div>

      <div className="weeks-container" ref={calendarRef}>
        {weeks.map((week,i)=>(
          <div key={i} className="week-row">
            {week.map(date=>(
              date
                ? <div key={date} className="day-cell" data-date={date} onMouseDown={()=>handleMouseDown(date)}>
                    <div className="day-number">{new Date(date).getDate()}</div>
                  </div>
                : <div key={Math.random()} className="day-cell empty-cell"></div>
            ))}
          </div>
        ))}

        {tasks.map(task=>(
          <div key={task.id} className={getTaskClass(task)} style={getTaskStyle(task)}
               onMouseDown={e=>startDragTask(task,e)}>
            {task.title}
            <div className="resize-handle left" onMouseDown={e=>startResize(task,'left',e)}/>
            <div className="resize-handle right" onMouseDown={e=>startResize(task,'right',e)}/>
          </div>
        ))}
      </div>

      <TaskModal isOpen={modalOpen} onClose={()=>setModalOpen(false)} startDate={selectionStart} endDate={selectionEnd}/>
    </div>
  );
}
