'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Loader2 } from 'lucide-react';
import { getIntelligentTimeSuggestion } from '@/app/actions';
import type { IntelligentTimeSuggestionsOutput } from '@/ai/flows/intelligent-time-suggestions';

const schedulerSchema = z.object({
  taskDescription: z.string().min(3, 'Please describe the task.'),
  durationEstimate: z.coerce.number().min(1, 'Duration must be at least 1 minute.').int(),
});

type SchedulerFormData = z.infer<typeof schedulerSchema>;

interface IntelligentSchedulerDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function IntelligentSchedulerDialog({ isOpen, onOpenChange }: IntelligentSchedulerDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<IntelligentTimeSuggestionsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<SchedulerFormData>({
    resolver: zodResolver(schedulerSchema),
    defaultValues: {
      taskDescription: '',
      durationEstimate: 30,
    },
  });
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      form.reset();
      setSuggestion(null);
      setError(null);
      setIsLoading(false);
    }
    onOpenChange(open);
  }

  const onSubmit = async (data: SchedulerFormData) => {
    setIsLoading(true);
    setSuggestion(null);
    setError(null);

    const result = await getIntelligentTimeSuggestion(data.taskDescription, data.durationEstimate);

    if (result.success && result.data) {
      setSuggestion(result.data);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Intelligent Scheduler</DialogTitle>
          <DialogDescription>
            Let AI suggest the best time for your task based on your productivity patterns.
          </DialogDescription>
        </DialogHeader>
        
        {suggestion ? (
          <div className="py-4">
             <Alert>
              <Lightbulb className="h-4 w-4" />
              <AlertTitle>Suggestion Found!</AlertTitle>
              <AlertDescription>
                <p className="font-bold text-lg mt-2">{suggestion.suggestedTime}</p>
                <p className="mt-2 text-muted-foreground">{suggestion.reasoning}</p>
              </AlertDescription>
            </Alert>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="taskDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Task Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 'Draft the quarterly report'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="durationEstimate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Duration (minutes)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {error && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => handleOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isLoading ? 'Thinking...' : 'Get Suggestion'}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
