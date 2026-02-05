import { env } from '../utils/env';
import { Event } from '../utils/models/event';

export const getAllEvents = async (): Promise<Event[]> => {
  const response = await fetch(`${env.EXPO_PUBLIC_API_URL}/events`);
  if (!response.ok) {
    throw new Error('Erro ao buscar eventos');
  }
  return await response.json();
};
