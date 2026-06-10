import dbConnect from '@/lib/db'
import Book from '@/lib/models/Book'

const initialBooks = [
  { title: 'Кобзар', author: 'Тарас Шевченко', description: 'Збірка поезій українського класика.', price: 250, emoji: '📘', category: 'Поезія', available: true },
  { title: 'Лісова пісня', author: 'Леся Українка', description: 'Драма-феєрія про кохання, природу та свободу.', price: 180, emoji: '📗', category: 'Драма', available: true },
  { title: 'Тигролови', author: 'Іван Багряний', description: 'Пригодницький роман про силу духу.', price: 220, emoji: '📙', category: 'Роман', available: true },
  { title: 'Захар Беркут', author: 'Іван Франко', description: 'Історична повість про боротьбу громади.', price: 190, emoji: '📕', category: 'Історичне', available: true },
  { title: 'Місто', author: 'Валерʼян Підмогильний', description: 'Урбаністичний роман української літератури.', price: 210, emoji: '📓', category: 'Роман', available: false },
  { title: 'Маруся Чурай', author: 'Ліна Костенко', description: 'Історичний роман у віршах.', price: 270, emoji: '📔', category: 'Поезія', available: true },
  { title: 'Енеїда', author: 'Іван Котляревський', description: 'Бурлескно-травестійна поема.', price: 200, emoji: '📒', category: 'Класика', available: true },
  { title: 'Чорна рада', author: 'Пантелеймон Куліш', description: 'Перший український історичний роман.', price: 230, emoji: '📚', category: 'Історичне', available: true },
  { title: 'Intermezzo', author: 'Михайло Коцюбинський', description: 'Психологічна новела.', price: 160, emoji: '📖', category: 'Новела', available: true },
  { title: 'Вершники', author: 'Юрій Яновський', description: 'Роман у новелах.', price: 195, emoji: '📗', category: 'Роман', available: true },
]

export async function GET() {
  try {
    await dbConnect()
    await Book.deleteMany({})
    const books = await Book.create(initialBooks)

    return Response.json({
      message: `Базу наповнено: ${books.length} книг`,
      books,
    })
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
