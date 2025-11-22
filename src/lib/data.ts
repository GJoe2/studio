import type { CalendarEvent } from './types';
import { addDays, startOfToday, subDays } from 'date-fns';

export const mockEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Team Standup',
    date: startOfToday(),
    startTime: '09:00',
    endTime: '09:30',
    reminder: '5',
    snoozeTime: 5,
    repeat: 'daily',
  },
  {
    id: '2',
    title: 'Design Review',
    date: startOfToday(),
    startTime: '11:00',
    endTime: '12:30',
    notes: 'Review the new dashboard design. Focus on UX and accessibility.',
    reminder: '15',
    snoozeTime: 10,
    repeat: 'none',
  },
  {
    id: '3',
    title: 'Focus Work: Feature A',
    date: startOfToday(),
    startTime: '14:00',
    endTime: '15:00',
    reminder: 'none',
    repeat: 'none',
  },
  {
    id: '4',
    title: 'Client Call',
    date: addDays(startOfToday(), 2),
    startTime: '10:00',
    endTime: '11:00',
    notes: 'Discuss Q3 roadmap and deliverables.',
    reminder: '10',
    snoozeTime: 5,
    repeat: 'none',
  },
  {
    id: '5',
    title: 'Project Planning',
    date: subDays(startOfToday(), 3),
    startTime: '13:00',
    endTime: '15:30',
    reminder: 'none',
    repeat: 'none',
  },
  {
    id: '6',
    title: 'Dentist Appointment',
    date: addDays(startOfToday(), 10),
    startTime: '16:00',
    endTime: '16:45',
    reminder: 'custom',
    customReminderTime: 60,
    snoozeTime: 15,
    repeat: 'none',
  },
   {
    id: '7',
    title: 'Weekly Sync',
    date: subDays(startOfToday(), 4),
    startTime: '10:30',
    endTime: '11:00',
    reminder: 'none',
    repeat: 'weekly',
  },
];

export const calendarDataForAI = JSON.stringify([
  { event: 'Morning Standup', day: 'Monday', time: '09:00', duration: 15 },
  { event: 'Design Sync', day: 'Monday', time: '11:00', duration: 60 },
  { event: 'Focus Block', day: 'Monday', time: '14:00', duration: 120 },
  { event: 'Team Retrospective', day: 'Friday', time: '15:00', duration: 60 },
]);

export const timerUsageDataForAI = JSON.stringify([
  { task: 'Coding: Login Page', duration: 55, timeOfDay: '10:00' },
  { task: 'Code Review', duration: 25, timeOfDay: '16:00' },
  { task: 'Documentation', duration: 45, timeOfDay: 'Afternoon' },
  { task: 'API Integration', duration: 90, timeOfDay: '13:00' },
]);
