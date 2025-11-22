'use client';

import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Sparkles,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { format } from 'date-fns';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ThemeSwitcher } from './theme-switcher';

type View = 'month' | 'week' | 'day';

interface CalendarHeaderProps {
  currentDate: Date;
  view: View;
  onViewChange: (view: View) => void;
  onDateChange: (date: Date) => void;
  onAddEvent: () => void;
  onToday: () => void;
  onOpenScheduler: () => void;
}

export function CalendarHeader({
  currentDate,
  view,
  onViewChange,
  onDateChange,
  onAddEvent,
  onToday,
  onOpenScheduler,
}: CalendarHeaderProps) {
  const handlePrev = () => {
    const newDate = new Date(currentDate);
    if (view === 'month') newDate.setMonth(newDate.getMonth() - 1);
    if (view === 'week') newDate.setDate(newDate.getDate() - 7);
    if (view === 'day') newDate.setDate(newDate.getDate() - 1);
    onDateChange(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (view === 'month') newDate.setMonth(newDate.getMonth() + 1);
    if (view === 'week') newDate.setDate(newDate.getDate() + 7);
    if (view === 'day') newDate.setDate(newDate.getDate() + 1);
    onDateChange(newDate);
  };

  const dateFormat =
    view === 'month'
      ? 'MMMM yyyy'
      : view === 'week'
      ? 'MMM d, yyyy'
      : 'EEEE, MMM d, yyyy';

  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 md:p-6 border-b">
      <div className="flex items-center gap-4">
        <Icons.Logo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-headline font-bold text-foreground">
          TimeWise
        </h1>
        <div className="hidden sm:flex items-center gap-2 ml-4">
          <Button variant="outline" size="icon" onClick={handlePrev}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={onToday}>
            Today
          </Button>
          <Button variant="outline" size="icon" onClick={handleNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <h2 className="text-xl font-semibold text-muted-foreground ml-4 w-52 text-center">
            {format(currentDate, dateFormat)}
          </h2>
        </div>
      </div>

      <div className="flex sm:hidden items-center justify-between w-full">
         <h2 className="text-lg font-semibold text-muted-foreground">
            {format(currentDate, dateFormat)}
          </h2>
        <div className="flex items-center gap-2">
           <Button variant="outline" size="icon" onClick={handlePrev}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" onClick={onToday}>
            Today
          </Button>
          <Button variant="outline" size="icon" onClick={handleNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
         <ThemeSwitcher />
        <Select value={view} onValueChange={(v) => onViewChange(v as View)}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="View" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="month">Month</SelectItem>
            <SelectItem value="week">Week</SelectItem>
            <SelectItem value="day">Day</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          className="bg-accent hover:bg-accent/90"
          onClick={onOpenScheduler}
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Suggest
        </Button>
        <Button onClick={onAddEvent}>
          <Plus className="sm:mr-2 h-4 w-4" />
          <span className="hidden sm:inline">Add Event</span>
        </Button>
      </div>
    </header>
  );
}
