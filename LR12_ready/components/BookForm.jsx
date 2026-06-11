"use client";

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Link from 'next/link'
import { createBookSchema } from '@/lib/validations/book'
import FormField from '@/components/forms/FormField'

const CATEGORIES = ['Роман', 'Поезія', 'Драма', 'Історичне', 'Класика', 'Новела', 'Інше']

export default function BookForm({ mode = 'create', initialData, bookId }) {
  const router = useRouter()
  const isEdit = mode === 'edit'

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(createBookSchema),
    defaultValues: {
      title: initialData?.title ?? initialData?.name ?? '',
      author: initialData?.author ?? '',
      category: initialData?.category ?? '',
      price: initialData?.price ?? 1,
      emoji: initialData?.emoji ?? '📚',
      description: initialData?.description ?? '',
      available: initialData?.available ?? true,
    },
  })

  const onSubmit = async (data) => {
    const url = isEdit ? `/api/books/${bookId}` : '/api/books'
    const method = isEdit ? 'PUT' : 'POST'
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error || body.errors?.join(', ') || 'Не вдалося зберегти')
      toast.success(isEdit ? 'Зміни збережено' : 'Книгу додано')
      router.push(isEdit ? `/dashboard/books/${bookId}` : '/dashboard/books')
      router.refresh()
    } catch (e) {
      toast.error(e.message)
    }
  }

  const inputClass = (field) => `w-full px-4 py-2 border rounded focus:outline-none focus:border-blue-500 ${errors[field] ? 'border-red-500' : 'border-gray-300'}`

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Назва" required error={errors.title?.message}>
          <input type="text" {...register('title')} className={inputClass('title')} />
        </FormField>
        <FormField label="Автор" required error={errors.author?.message}>
          <input type="text" {...register('author')} className={inputClass('author')} />
        </FormField>
        <FormField label="Категорія" required error={errors.category?.message}>
          <select {...register('category')} className={inputClass('category')}>
            <option value="">Оберіть категорію</option>
            {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </FormField>
        <FormField label="Ціна (грн)" required error={errors.price?.message}>
          <input type="number" step="1" {...register('price', { valueAsNumber: true })} className={inputClass('price')} />
        </FormField>
        <FormField label="Emoji" error={errors.emoji?.message} hint="Один-два символи">
          <input type="text" {...register('emoji')} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" />
        </FormField>
      </div>

      <FormField label="Опис" error={errors.description?.message}>
        <textarea rows="4" {...register('description')} className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500" />
      </FormField>

      <label className="inline-flex items-center gap-2">
        <input type="checkbox" {...register('available')} className="w-4 h-4" />
        <span className="text-gray-700">В наявності</span>
      </label>

      <div className="flex gap-4">
        <button type="submit" disabled={isSubmitting} className="bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-800 font-bold disabled:opacity-50">
          {isSubmitting ? 'Збереження...' : isEdit ? 'Зберегти зміни' : 'Створити'}
        </button>
        <Link href={isEdit ? `/dashboard/books/${bookId}` : '/dashboard/books'} className="bg-gray-300 text-gray-700 px-6 py-3 rounded hover:bg-gray-400 font-bold inline-block">Скасувати</Link>
      </div>
    </form>
  )
}
