export const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
export const pct = (packed:number,total:number) => total ? Math.round((packed/total)*100) : 0;
export const formatDate = (value: string) => {
  if (!value) return 'No date';
  const date = value.includes('T') ? new Date(value) : new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
};
export const slug = (s:string) => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
