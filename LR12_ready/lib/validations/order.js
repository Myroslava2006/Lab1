import { z } from 'zod'

const objectIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{24}$/, 'Невалідний ідентифікатор')

const optionalObjectId = z.preprocess(
  (v) => (v === '' || v === undefined || v === null ? undefined : v),
  objectIdSchema.optional()
)

const orderItemInputSchema = z.object({
  book: objectIdSchema,
  quantity: z.coerce.number().int().min(1, 'Мінімум 1').max(20, 'Максимум 20'),
})

export const createOrderSchema = z.object({
  user: optionalObjectId,
  items: z
    .array(orderItemInputSchema)
    .min(1, 'Замовлення має містити хоча б одну позицію')
    .max(20, 'Максимум 20 позицій'),
  notes: z.string().max(300, 'Максимум 300 символів').trim().optional().default(''),
})

export const updateOrderSchema = z
  .object({
    status: z.enum(['pending', 'preparing', 'ready', 'completed', 'cancelled']).optional(),
    notes: z.string().max(300, 'Максимум 300 символів').trim().optional(),
  })
  .refine((d) => Object.keys(d).length > 0, {
    message: 'Немає даних для оновлення',
  })

export const userUpdateOrderSchema = z.object({
  status: z.literal('cancelled'),
})
