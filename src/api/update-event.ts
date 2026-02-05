import { env } from '../utils/env';
import { Event } from '../utils/models/event';

export const updateEvent = async (event: Event): Promise<Event> => {
  const response = await fetch(
    `${env.EXPO_PUBLIC_API_URL}/events/${event.id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
    },
  );
  if (!response.ok) {
    throw new Error('Erro ao atualizar evento');
  }
  return await response.json();
};
