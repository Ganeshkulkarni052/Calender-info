export const getMonthDays = (year: number, month: number) => {
  const date = new Date(year, month, 1);
  const days: string[] = [];
  while (date.getMonth() === month) {
    days.push(formatDate(new Date(date)));
    date.setDate(date.getDate() + 1);
  }
  return days;
};

export const isDateInRange = (date: string, start: string, end: string) => {
  const d = new Date(date);
  const s = new Date(start);
  const e = new Date(end);
  return d >= s && d <= e;
};


export const formatDate = (date: Date) => date.toISOString().split('T')[0];

export const diffDays = (start: string, end: string) => {
  const s = new Date(start);
  const e = new Date(end);
  return Math.max(1, Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) + 1);
};
