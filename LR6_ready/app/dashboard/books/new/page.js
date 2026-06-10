'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewBookPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const formData = new FormData(e.target)
    const data = {
      title: formData.get('title'),
      author: formData.get('author'),
      category: formData.get('category'),
      price: Number(formData.get('price')),
      description: formData.get('description'),
      emoji: formData.get('emoji') || '📚',
      available: formData.get('available') === 'on'
    }

    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || 'Помилка створення')
      }

      router.push('/dashboard/books')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <Link href="/dashboard/books" className="text-blue-600 hover:underline">
        &larr; Назад до списку
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-6">Додати книгу</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded p-4 mb-4">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 max-w-lg">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Назва *</label>
          <input type="text" name="title" required className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Автор</label>
          <input type="text" name="author" className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Категорія *</label>
          <select name="category" required className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="Роман">Роман</option>
            <option value="Поезія">Поезія</option>
            <option value="Драма">Драма</option>
            <option value="Історичне">Історичне</option>
            <option value="Класика">Класика</option>
            <option value="Новела">Новела</option>
            <option value="Інше">Інше</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Ціна (грн) *</label>
          <input type="number" name="price" min="1" required className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Emoji</label>
          <input type="text" name="emoji" placeholder="📚" className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Опис</label>
          <textarea name="description" rows="3" className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="available" defaultChecked />
            <span className="text-sm text-gray-700">В наявності</span>
          </label>
        </div>

        <button type="submit" disabled={saving} className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 disabled:opacity-50">
          {saving ? 'Збереження...' : 'Створити книгу'}
        </button>
      </form>
    </div>
  )
}
