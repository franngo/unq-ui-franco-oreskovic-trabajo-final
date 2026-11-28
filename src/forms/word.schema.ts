import { z } from "zod";

export const wordSchema = z.object({
  word: z
    .string()
    .trim()
    .min(1, 'Ingresá al menos una letra')
    .regex(/^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]+$/, 'Solo se permiten letras'),
});

export type WordFormValues = z.infer<typeof wordSchema>;