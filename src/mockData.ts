export const MOCK_ROOMS = [
  { id: '1', name: 'Room 101', capacity: 30 },
  { id: '2', name: 'Room 102', capacity: 40 },
  { id: '3', name: 'Lab A', capacity: 25 },
  { id: '4', name: 'Auditorium', capacity: 100 }
];

export const MOCK_TEACHERS = [
  { id: '1', name: 'Alice Johnson', department: 'ITP' },
  { id: '2', name: 'Bob Smith', department: 'TEP' },
  { id: '3', name: 'Carol Lee', department: 'CJP' },
  { id: '4', name: 'David Martinez', department: 'HMP' },
  { id: '5', name: 'Emily Chen', department: 'BAP' }
];

// Helper to get dates for the current week
const today = new Date();
const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
const formatStr = (d: Date) => d.toISOString().split('T')[0];

const day1 = formatStr(new Date(startOfWeek.getTime() + 86400000 * 1)); // Monday
const day2 = formatStr(new Date(startOfWeek.getTime() + 86400000 * 2)); // Tuesday

export const MOCK_EVENTS = [
  {
    id: '101',
    title: 'Database Admin (Alice Johnson)',
    start: `${day1}T09:00:00`,
    end: `${day1}T10:30:00`,
    extendedProps: { room_id: '1', teacher_id: '1', program: 'ITP' }
  },
  {
    id: '102',
    title: 'Software Engineering (Bob Smith)',
    start: `${day2}T11:00:00`,
    end: `${day2}T12:30:00`,
    extendedProps: { room_id: '2', teacher_id: '2', program: 'TEP' }
  }
];
