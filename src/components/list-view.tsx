'use client';

import { format, isSameDay, isToday } from 'date-fns';
import type { CalendarEvent } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Bell, Repeat } from 'lucide-react';

interface ListViewProps {
  days: Date[];
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

export function ListView({ days, events, onEventClick }: ListViewProps) {
  return (
    <div className="p-4 md:p-6 space-y-4">
      {days.map((day) => {
        const eventsForDay = events
          .filter((event) => isSameDay(event.date, day))
          .sort((a, b) => a.startTime.localeCompare(b.startTime));

        if (eventsForDay.length === 0 && days.length > 1) {
          return null;
        }

        return (
          <Card key={day.toString()} className={cn(isToday(day) && "border-primary")}>
            <CardHeader>
              <CardTitle className="text-lg">
                <span className="font-headline">{format(day, 'EEEE')}</span>
                <span className="text-muted-foreground font-normal ml-2">{format(day, 'MMM d')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {eventsForDay.length > 0 ? (
                <ul className="space-y-3">
                  {eventsForDay.map((event) => (
                    <li
                      key={event.id}
                      onClick={() => onEventClick(event)}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col w-20 text-sm">
                        <span className="font-semibold">{event.startTime}</span>
                        <span className="text-muted-foreground">{event.endTime}</span>
                      </div>
                      <div className="h-10 w-1 bg-primary rounded-full" />
                      <div className="flex-grow">
                        <p className="font-semibold text-foreground">{event.title}</p>
                        {event.notes && (
                          <p className="text-sm text-muted-foreground truncate">{event.notes}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {event.reminder !== 'none' && <Bell className="h-4 w-4 text-accent-foreground" />}
                        {event.repeat !== 'none' && <Repeat className="h-4 w-4 text-accent-foreground" />}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No events scheduled.</p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
