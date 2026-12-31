type CalendarEvent = { date: string; title: string; start: string; end: string; location: string };

const time = { start: '18:00', end: '20:00' };

const events: CalendarEvent[] = [
  { date: '2027-02-25', title: 'HTML, JS, CSS alapok', location: 'QBF10', ...time },
  { date: '2027-03-02', title: 'Git bevezető alkalom', location: 'QBF10', ...time },
  { date: '2027-03-04', title: 'Node.js + TypeScript', location: 'E306cd', ...time },
  { date: '2027-03-08', title: 'Spring Boot + Kotlin', location: 'QBF11', ...time },
  { date: '2027-03-09', title: 'Node.js + TypeScript', location: 'QBF08', ...time },
  { date: '2027-03-15', title: 'Spring Boot + Kotlin', location: 'E407', ...time },
  { date: '2027-03-16', title: 'Node.js + TypeScript', location: 'E406', ...time },
  { date: '2027-03-18', title: 'React', location: 'E407', ...time },
  { date: '2027-03-22', title: 'Spring Boot + Kotlin', location: 'E407', ...time },
  { date: '2027-03-25', title: 'React', location: 'E407', ...time },
  { date: '2027-03-30', title: 'React', location: 'E407', ...time },
];

export default events;
