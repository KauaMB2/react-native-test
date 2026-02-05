import { env } from '../utils/env';

export const deleteEvent = async (id: string): Promise<void> => {
  const response = await fetch(`${env.EXPO_PUBLIC_API_URL}/events/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error('Erro ao deletar evento');
  }
};
