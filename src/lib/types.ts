export type ReminderTime = 'none' | '5' | '10' | '15' | 'custom';
export type RepeatCycle = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
  notes?: string;
  reminder: ReminderTime;
  customReminderTime?: number; // in minutes before
  snoozeTime?: number; // in minutes
  repeat: RepeatCycle;
}
