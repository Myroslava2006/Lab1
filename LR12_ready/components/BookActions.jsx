"use client";

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function BookActions({ bookId, bookTitle }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleEdit = () => router.push(`/dashboard/books/${bookId}/edit`)

  async function handleDelete() {
    if (!confirm(`Видалити "${bookTitle}"?`)) return
    setLoading(true)
    try {
      const response = await fetch(`/api/books/${bookId}`, { method: 'DELETE' })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(body.error || 'Помилка видалення')
      toast.success('Книгу видалено')
      router.push('/dashboard/books')
      router.refresh()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex gap-2">
      <button onClick={handleEdit} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Редагувати</button>
      <button onClick={handleDelete} disabled={loading} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-50">{loading ? 'Видалення...' : 'Видалити'}</button>
    </div>
  )
}
