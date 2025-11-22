'use client';

import { useState } from 'react';
import { addDays, eachDayOfInterval, endOfWeek, startOfDay, startOfWeek } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import type { CalendarEvent } from '@/lib/types';
import { mockEvents } from '@/lib/data';
import { CalendarHeader } from '@/components/calendar-header';
import { MonthlyView } from '@/components/monthly-view';
import { ListView } from '@/components/list-view';
import { EventDialog } from '@/components/event-dialog';
import { EventDetailsSheet } from '@/components/event-details-sheet';
import { IntelligentSchedulerDialog } from '@/components/intelligent-scheduler-dialog';

type View = 'month' | 'week' | 'day';

export function TimeWiseCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<View>('month');
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);
  const [isEventDialogOpen, setIsEventDialogOpen] = useState(false);
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [isDetailsSheetOpen, setIsDetailsSheetOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const { toast } = useToast();

  const handleDateChange = (date: Date) => {
    setCurrentDate(date);
  };
  
  const handleViewChange = (newView: View) => {
    setView(newView);
  };

  const handleAddEventClick = () => {
    setSelectedEvent(null);
    setSelectedDay(new Date());
    setIsEventDialogOpen(true);
  };
  
  const handleDayClick = (day: Date) => {
    setSelectedEvent(null);
    setSelectedDay(day);
    setIsEventDialogOpen(true);
  }

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setIsDetailsSheetOpen(true);
  };

  const handleSaveEvent = (eventData: Omit<CalendarEvent, 'id'>, id?: string) => {
    if (id) {
      setEvents(events.map((e) => (e.id === id ? { ...e, ...eventData } : e)));
      toast({ title: 'Event Updated', description: `"${eventData.title}" has been updated.` });
    } else {
      const newEvent = { ...eventData, id: crypto.randomUUID() };
      setEvents([...events, newEvent]);
      toast({ title: 'Event Created', description: `"${newEvent.title}" has been scheduled.` });
    }
    setIsEventDialogOpen(false);
    setSelectedEvent(null);
  };

  const handleDeleteEvent = (eventId: string) => {
    const eventToDelete = events.find(e => e.id === eventId);
    setEvents(events.filter((e) => e.id !== eventId));
    setIsDetailsSheetOpen(false);
    setSelectedEvent(null);
    toast({
      title: 'Event Deleted',
      description: `"${eventToDelete?.title}" has been removed.`,
      variant: 'destructive',
    });
  };
  
  const handleEditEvent = (event: CalendarEvent) => {
    setIsDetailsSheetOpen(false);
    setSelectedEvent(event);
    setIsEventDialogOpen(true);
  }

  const renderView = () => {
    switch (view) {
      case 'month':
        return <MonthlyView currentDate={currentDate} events={events} onEventClick={handleEventClick} onDayClick={handleDayClick} />;
      case 'week':
        const start = startOfWeek(currentDate);
        const end = endOfWeek(currentDate);
        const weekDays = eachDayOfInterval({ start, end });
        return <ListView days={weekDays} events={events} onEventClick={handleEventClick} />;
      case 'day':
        return <ListView days={[currentDate]} events={events} onEventClick={handleEventClick} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <CalendarHeader
        currentDate={currentDate}
        view={view}
        onDateChange={handleDateChange}
        onViewChange={handleViewChange}
        onAddEvent={handleAddEventClick}
        onToday={() => setCurrentDate(new Date())}
        onOpenScheduler={() => setIsSchedulerOpen(true)}
      />
      <main className="flex-grow overflow-y-auto">{renderView()}</main>

      <EventDialog
        isOpen={isEventDialogOpen}
        onOpenChange={setIsEventDialogOpen}
        onSave={handleSaveEvent}
        event={selectedEvent}
        selectedDay={selectedDay}
      />
      
      <EventDetailsSheet
        isOpen={isDetailsSheetOpen}
        onOpenChange={setIsDetailsSheetOpen}
        event={selectedEvent}
        onDelete={handleDeleteEvent}
        onEdit={handleEditEvent}
      />
      
      <IntelligentSchedulerDialog
        isOpen={isSchedulerOpen}
        onOpenChange={setIsSchedulerOpen}
      />
    </div>
  );
}
