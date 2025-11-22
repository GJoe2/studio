export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
  notes?: string;
  hasReminder: boolean;
}
