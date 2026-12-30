type CalendarEvent = { date: string; title: string; start: string; end: string; location: string };

const time = { start: '18:00', end: '20:00' };

const events: CalendarEvent[] = [
  { date: '2027-02-26', title: 'HTML, JS, CSS alapok', location: 'QBF10', ...time },
  { date: '2027-03-03', title: 'Git bevezető alkalom', location: 'QBF10', ...time },

  { date: '2027-03-05', title: 'Node.js + TypeScript 1', location: 'E306cd', ...time },
  { date: '2027-03-10', title: 'Node.js + TypeScript 2', location: 'QBF08', ...time },
  { date: '2027-03-17', title: 'Node.js + TypeScript 3', location: 'E406', ...time },

  { date: '2027-03-19', title: 'React 1', location: 'E407', ...time },
  { date: '2027-03-26', title: 'React 2', location: 'E407', ...time },
  { date: '2027-03-31', title: 'React 3', location: 'E407', ...time },

  { date: '2027-03-09', title: 'Spring Boot + Kotlin 1', location: 'QBF11', ...time },
  { date: '2027-03-16', title: 'Spring Boot + Kotlin 2', location: 'E407', ...time },
  { date: '2027-03-23', title: 'Spring Boot + Kotlin 3', location: 'E407', ...time },
];

export default events;
