'use client';

import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { CalendarEvent } from '@/lib/types';

interface MonthlyViewProps {
  currentDate: Date;
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onDayClick: (day: Date) => void;
}

export function MonthlyView({
  currentDate,
  events,
  onEventClick,
  onDayClick
}: MonthlyViewProps) {
  const firstDayOfMonth = startOfMonth(currentDate);
  const lastDayOfMonth = endOfMonth(currentDate);
  const firstDayOfCalendar = startOfWeek(firstDayOfMonth);
  const lastDayOfCalendar = endOfWeek(lastDayOfMonth);
  const days = eachDayOfInterval({
    start: firstDayOfCalendar,
    end: lastDayOfCalendar,
  });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="p-4 md:p-6 flex-grow">
      <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium text-muted-foreground">
        {weekDays.map((day) => (
          <div key={day} className="py-2">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 grid-rows-5 gap-2 flex-grow h-[calc(100vh-200px)]">
        {days.map((day) => {
          const eventsForDay = events
            .filter((event) => isSameDay(event.date, day))
            .sort((a, b) => a.startTime.localeCompare(b.startTime));

          return (
            <Card
              key={day.toString()}
              onClick={() => onDayClick(day)}
              className={cn(
                'flex flex-col transition-all duration-200 hover:bg-card/80 cursor-pointer',
                !isSameMonth(day, currentDate) && 'bg-muted/50 text-muted-foreground',
                isToday(day) && 'border-primary'
              )}
            >
              <CardContent className="p-2 flex-grow flex flex-col overflow-hidden">
                <time
                  dateTime={format(day, 'yyyy-MM-dd')}
                  className={cn(
                    'mb-1 self-start rounded-full h-8 w-8 flex items-center justify-center text-sm',
                    isToday(day) && 'bg-primary text-primary-foreground font-bold'
                  )}
                >
                  {format(day, 'd')}
                </time>
                <div className="flex-grow space-y-1 overflow-y-auto">
                  {eventsForDay.map((event) => (
                    <Badge
                      key={event.id}
                      variant="default"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick(event);
                      }}
                      className="w-full truncate block cursor-pointer"
                    >
                      <span className="font-semibold mr-1.5">{event.startTime}</span>{event.title}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
