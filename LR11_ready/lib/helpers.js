import dbConnect from './db'
import Book from './models/Book'
import Order from './models/Order'

export async function getBookStats() {
  await dbConnect()
  const books = await Book.find()
  const total = books.length
  const available = books.filter((b) => b.available !== false).length
  const unavailable = total - available
  const categories = [...new Set(books.map((b) => b.category).filter(Boolean))]
  const avgPrice = total > 0 ? Math.round(books.reduce((sum, b) => sum + Number(b.price || 0), 0) / total) : 0
  return { total, available, unavailable, categoriesCount: categories.length, avgPrice }
}

// Якщо у твоєму проєкті вже є getDrinkStats(), можеш лишити його.
// Ця функція потрібна для теми бібліотеки/книг.
export const getDrinkStats = getBookStats

export async function getOrderStats() {
  await dbConnect()
  const [total, pending, completed] = await Promise.all([
    Order.countDocuments({}),
    Order.countDocuments({ status: 'pending' }),
    Order.countDocuments({ status: 'completed' }),
  ])
  return { total, pending, completed }
}
