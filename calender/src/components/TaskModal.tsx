import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { v4 as uuidv4 } from 'uuid';
import type { Category } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  startDate: string;
  endDate: string;
}

const categories: Category[] = ['To Do','In Progress','Review','Completed'];

export const TaskModal: React.FC<Props> = ({ isOpen, onClose, startDate, endDate }) => {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('To Do');

  if (!isOpen) return null;

  const handleSave = () => {
    if(!title.trim()) return;
    addTask({ id: uuidv4(), title, startDate, endDate, category });
    onClose();
    setTitle('');
    setCategory('To Do');
  };

  return (
    <div style={{
      position:'fixed', top:0,left:0,right:0,bottom:0,
      background:'rgba(0,0,0,0.3)', display:'flex', alignItems:'center', justifyContent:'center'
    }}>
      <div style={{ background:'#fff', padding:20, borderRadius:5, width:300 }}>
        <h3>New Task</h3>
        <p><b>Start:</b> {startDate}</p>
        <p><b>End:</b> {endDate}</p>
        <input 
          value={title} 
          onChange={e=>setTitle(e.target.value)} 
          placeholder="Task Name"
          style={{width:'100%', marginBottom:10}}
        />
        <select value={category} onChange={e=>setCategory(e.target.value as Category)} style={{width:'100%', marginBottom:10}}>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        <div style={{display:'flex', justifyContent:'flex-end', gap:10}}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
};
