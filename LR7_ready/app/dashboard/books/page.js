'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function BooksPage() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function fetchBooks() {
    try {
      setLoading(true)
      const response = await fetch('/api/books')
      if (!response.ok) throw new Error('Помилка завантаження')
      const data = await response.json()
      setBooks(data.books || data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  async function handleDelete(id) {
    if (!confirm('Видалити цю книгу?')) return

    try {
      const response = await fetch(`/api/books/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Помилка видалення')
      fetchBooks()
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded p-4">
        <p className="text-red-600">{error}</p>
        <button onClick={fetchBooks} className="mt-2 text-blue-600 underline">
          Спробувати знову
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Книги ({books.length})</h1>
        <Link href="/dashboard/books/new" className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800">
          + Додати книгу
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Назва</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Автор</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Категорія</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Ціна</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Наявність</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Дії</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">
                  <Link href={`/dashboard/books/${book._id}`} className="text-blue-600 hover:underline">
                    {book.emoji} {book.title}
                  </Link>
                </td>
                <td className="px-6 py-4 text-gray-600">{book.author}</td>
                <td className="px-6 py-4 text-gray-600">{book.category}</td>
                <td className="px-6 py-4 text-gray-600">{book.price} грн</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-sm ${book.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {book.available ? 'В наявності' : 'Немає'}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-3">
                  <Link href={`/dashboard/books/${book._id}/edit`} className="text-blue-600 hover:text-blue-800">
                    Редагувати
                  </Link>
                  <button onClick={() => handleDelete(book._id)} className="text-red-600 hover:text-red-800">
                    Видалити
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
