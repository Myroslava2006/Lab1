import dbConnect from '@/lib/db'
import Book from '@/lib/models/Book'

export async function GET(request) {
  await dbConnect()

  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('search')

  const filter = {}

  if (category && category !== 'Всі') {
    filter.category = category
  }

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { author: { $regex: search, $options: 'i' } },
    ]
  }

  const books = await Book.find(filter).sort({ createdAt: -1 })

  return Response.json({
    count: books.length,
    books,
  })
}

export async function POST(request) {
  await dbConnect()

  try {
    const body = await request.json()
    const book = await Book.create(body)
    return Response.json(book, { status: 201 })
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message)
      return Response.json({ errors: messages }, { status: 400 })
    }

    return Response.json({ error: 'Помилка сервера' }, { status: 500 })
  }
}
