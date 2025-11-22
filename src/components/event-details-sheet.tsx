'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Edit, Trash2, StickyNote, Bell, Repeat, AlarmClockOff } from 'lucide-react';
import { format } from 'date-fns';
import type { CalendarEvent } from '@/lib/types';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';

interface EventDetailsSheetProps {
  event: CalendarEvent | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onEdit: (event: CalendarEvent) => void;
  onDelete: (eventId: string) => void;
}

export function EventDetailsSheet({
  event,
  isOpen,
  onOpenChange,
  onEdit,
  onDelete,
}: EventDetailsSheetProps) {
  if (!event) return null;

  const getReminderText = () => {
    if (event.reminder === 'none') return null;
    if (event.reminder === 'custom') {
      return `Reminder: ${event.customReminderTime} minutes before`;
    }
    return `Reminder: ${event.reminder} minutes before`;
  }
  
  const getRepeatText = () => {
    if (event.repeat === 'none') return null;
    return `Repeats ${event.repeat.charAt(0).toUpperCase() + event.repeat.slice(1)}`;
  }

  const getSnoozeText = () => {
    if (event.reminder === 'none') return null;
    return `Snooze: ${event.snoozeTime || 5} minutes`;
  }


  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-2xl font-headline">{event.title}</SheetTitle>
          <SheetDescription>
            <div className="flex items-center pt-2 text-sm text-muted-foreground">
              <span className="flex items-center mr-4">
                <Calendar className="mr-2 h-4 w-4" />
                {format(event.date, 'EEEE, MMM d, yyyy')}
              </span>
              <span className="flex items-center">
                <Clock className="mr-2 h-4 w-4" />
                {event.startTime} - {event.endTime}
              </span>
            </div>
          </SheetDescription>
        </SheetHeader>
        <div className="flex-grow py-4 space-y-6 overflow-y-auto">
          <div className="flex flex-col space-y-2">
            {getReminderText() && (
              <div className="flex items-center">
                <Bell className="mr-2 h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium">{getReminderText()}</span>
              </div>
            )}
            {getSnoozeText() && (
               <div className="flex items-center">
                <AlarmClockOff className="mr-2 h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium">{getSnoozeText()}</span>
              </div>
            )}
            {getRepeatText() && (
              <div className="flex items-center">
                <Repeat className="mr-2 h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium">{getRepeatText()}</span>
              </div>
            )}
          </div>
          {event.notes && (
             <div className="space-y-2">
                <h3 className="font-semibold flex items-center"><StickyNote className="mr-2 h-4 w-4"/> Notes</h3>
                <p className="text-sm text-muted-foreground bg-secondary p-4 rounded-md whitespace-pre-wrap">{event.notes}</p>
             </div>
          )}
        </div>
        <SheetFooter>
          <Button variant="outline" onClick={() => onDelete(event.id)}>
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </Button>
          <Button onClick={() => onEdit(event)}>
            <Edit className="mr-2 h-4 w-4" /> Edit
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
