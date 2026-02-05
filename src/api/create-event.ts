import { env } from '../utils/env';
import { Event } from '../utils/models/event';

export const createEvent = async (event: Event): Promise<Event> => {
  const response = await fetch(`${env.EXPO_PUBLIC_API_URL}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(event),
  });
  if (!response.ok) {
    throw new Error('Erro ao criar evento');
  }
  return await response.json();
};
