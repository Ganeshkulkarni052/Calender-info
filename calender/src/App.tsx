import { TaskProvider, useTasks } from './context/TaskContext';
import { CalendarMonth } from './components/CalendarMonth';
import { useState } from 'react';

const AppContent = () => {
  const { tasks } = useTasks();
  const [categoryFilter,setCategoryFilter] = useState<string[]>([]);
  const [timeFilter,setTimeFilter] = useState<1|2|3|null>(null);
  const [search,setSearch] = useState('');

  const today = new Date();
  const filteredTasks = tasks.filter(task=>{
    // Category filter
    if(categoryFilter.length>0 && !categoryFilter.includes(task.category)) return false;
    // Time filter
    if(timeFilter){
      const start = new Date(task.startDate);
      const diff = Math.ceil((start.getTime()-today.getTime())/(1000*60*60*24));
      if(diff<0 || diff>=timeFilter*7) return false;
    }
    // Search
    if(search.trim() && !task.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const categories = ['To Do','In Progress','Review','Completed'];

  return (
    <div style={{padding:20}}>
      <h2>Task Planner</h2>

      <input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} style={{marginBottom:10,width:200}}/>

      <div>
        {categories.map(c=>(
          <label key={c} style={{marginRight:10}}>
            <input type="checkbox" checked={categoryFilter.includes(c)} onChange={e=>{
              if(e.target.checked) setCategoryFilter([...categoryFilter,c]);
              else setCategoryFilter(categoryFilter.filter(x=>x!==c));
            }}/> {c}
          </label>
        ))}
      </div>

      <div style={{marginTop:10}}>
        <label><input type="radio" checked={timeFilter===1} onChange={()=>setTimeFilter(1)}/> 1 week</label>
        <label style={{marginLeft:10}}><input type="radio" checked={timeFilter===2} onChange={()=>setTimeFilter(2)}/> 2 weeks</label>
        <label style={{marginLeft:10}}><input type="radio" checked={timeFilter===3} onChange={()=>setTimeFilter(3)}/> 3 weeks</label>
        <label style={{marginLeft:10}}><input type="radio" checked={timeFilter===null} onChange={()=>setTimeFilter(null)}/> All</label>
      </div>

      <div style={{marginTop:20}}>
        <CalendarMonth year={2025} month={7} tasks={filteredTasks}/>
      </div>
    </div>
  )
}

export const App = () => (
  <TaskProvider>
    <AppContent/>
  </TaskProvider>
)
