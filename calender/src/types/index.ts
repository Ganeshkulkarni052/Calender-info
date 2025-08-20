export type Category = 'To Do' | 'In Progress' | 'Review' | 'Completed';

export interface Task {
  id: string;
  title: string;
  startDate: string; 
  endDate: string; 
  category: Category;
}
