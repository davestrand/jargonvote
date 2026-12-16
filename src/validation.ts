import { z } from 'zod';

export const createJargonSchema = z.object({
  phrase: z.string().min(3, 'Phrase must be at least 3 characters').max(100, 'Phrase must be at most 100 characters'),
  description: z.string().max(500, 'Description must be at most 500 characters').optional().or(z.literal('')),
});

export type CreateJargonInput = z.infer<typeof createJargonSchema>;
