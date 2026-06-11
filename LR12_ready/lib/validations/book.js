import { z } from 'zod'

export const createBookSchema = z.object({
  title: z.string().min(2, 'Назва має містити мінімум 2 символи').max(120, 'Назва занадто довга').trim(),
  author: z.string().min(2, 'Автор обовʼязковий').max(100, 'Автор занадто довгий').trim(),
  category: z.enum(['Роман', 'Поезія', 'Драма', 'Історичне', 'Класика', 'Новела', 'Інше'], {
    errorMap: () => ({ message: 'Оберіть категорію' }),
  }),
  price: z.coerce.number().int('Ціна має бути цілим числом').min(1, 'Ціна має бути більшою за 0'),
  emoji: z.string().max(4, 'Emoji занадто довгий').optional().default('📚'),
  description: z.string().max(1000, 'Опис занадто довгий').trim().optional().default(''),
  available: z.boolean().optional().default(true),
})
