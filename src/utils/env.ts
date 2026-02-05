import { z } from 'zod';

const envSchema = z.object({
  EXPO_PUBLIC_API_URL: z.url('EXPO_PUBLIC_API_URL precisa ser uma URL válida'),
});

const parsedEnv = envSchema.safeParse({
  EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
});

if (!parsedEnv.success) {
  console.error(
    '❌ Erro de validação das variáveis de ambiente:',
    parsedEnv.error.format(),
  );
  throw new Error('Variáveis de ambiente inválidas.');
}

export const env = {
  EXPO_PUBLIC_API_URL: parsedEnv.data.EXPO_PUBLIC_API_URL,
};
