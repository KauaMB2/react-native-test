import { z } from 'zod';

export const eventFormSchema = z.object({
  title: z
    .string()
    .min(1, 'O título é obrigatório')
    .min(3, 'O título deve ter no mínimo 3 caracteres')
    .max(100, 'O título deve ter no máximo 100 caracteres'),
  date: z
    .string()
    .min(1, 'A data é obrigatória')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use o formato AAAA-MM-DD')
    .refine((date) => {
      const selectedDate = new Date(date);
      return !isNaN(selectedDate.getTime());
    }, 'Data inválida')
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }, 'A data não pode ser anterior à data atual'),
  location: z
    .string()
    .min(1, 'O local é obrigatório')
    .min(3, 'O local deve ter no mínimo 3 caracteres')
    .max(100, 'O local deve ter no máximo 100 caracteres'),
  status: z.enum(
    ['PLANNED', 'CONFIRMED', 'CANCELLED'],
    'Selecione uma opção válida',
  ),
});

export type EventFormData = z.infer<typeof eventFormSchema>;
