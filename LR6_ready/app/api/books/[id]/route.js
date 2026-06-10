import { NextResponse } from 'next/server'
import { getBookById, updateBook, deleteBook } from '@/lib/books'

// GET /api/books/[id] — одна книга за ID
export async function GET(request, { params }) {
  const { id } = await params
  const book = getBookById(id)

  if (!book) {
    return NextResponse.json(
      { error: 'Книгу не знайдено' },
      { status: 404 }
    )
  }

  return NextResponse.json(book)
}

// PUT /api/books/[id] — оновлення книги
export async function PUT(request, { params }) {
  const { id } = await params

  try {
    const body = await request.json()

    if (!body.title || !body.category || !body.price) {
      return NextResponse.json(
        { error: 'Поля title, category та price є обовʼязковими' },
        { status: 400 }
      )
    }

    const updated = updateBook(id, body)

    if (!updated) {
      return NextResponse.json(
        { error: 'Книгу не знайдено' },
        { status: 404 }
      )
    }

    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json(
      { error: 'Невалідний JSON' },
      { status: 400 }
    )
  }
}

// DELETE /api/books/[id] — видалення книги
export async function DELETE(request, { params }) {
  const { id } = await params
  const deleted = deleteBook(id)

  if (!deleted) {
    return NextResponse.json(
      { error: 'Книгу не знайдено' },
      { status: 404 }
    )
  }

  return NextResponse.json({
    message: `Книгу "${deleted.title}" видалено`,
    deleted
  })
}
