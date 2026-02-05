import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Event } from '../utils/models/event';
import { EventFormData } from '../utils/validators/event-validator';
import { getAllEvents } from '../api/get-events';
import { createEvent } from '../api/create-event';
import { updateEvent } from '../api/update-event';
import { deleteEvent } from '../api/delete-event';

const EVENTS_QUERY_KEY = ['events'];
export const useEvents = () => {
  const queryClient = useQueryClient();
  const eventsQuery = useQuery({
    queryKey: EVENTS_QUERY_KEY,
    queryFn: getAllEvents,
  });
  const createMutation = useMutation({
    mutationFn: (event: EventFormData) => createEvent(event as Event),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });
    },
  });
  const updateMutation = useMutation({
    mutationFn: (event: Event) => updateEvent(event),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });
    },
  });
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteEvent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });
    },
  });
  return {
    events: eventsQuery.data ?? [],
    isLoading: eventsQuery.isLoading,
    isError: eventsQuery.isError,
    error: eventsQuery.error,
    refetch: eventsQuery.refetch,
    createEvent: createMutation.mutateAsync,
    updateEvent: updateMutation.mutateAsync,
    deleteEvent: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};
