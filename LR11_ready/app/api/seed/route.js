import dbConnect from '@/lib/db'
import Book from '@/lib/models/Book'
import User from '@/lib/models/User'
import Order from '@/lib/models/Order'
import OrderItem from '@/lib/models/OrderItem'
import bcrypt from 'bcryptjs'

const initialBooks = [
  { title: 'Кобзар', name: 'Кобзар', author: 'Тарас Шевченко', description: 'Збірка поезій українського класика.', price: 220, emoji: '📘', category: 'Поезія', available: true },
  { title: 'Лісова пісня', name: 'Лісова пісня', author: 'Леся Українка', description: 'Драма-феєрія.', price: 180, emoji: '📗', category: 'Драма', available: true },
  { title: 'Тигролови', name: 'Тигролови', author: 'Іван Багряний', description: 'Пригодницький роман.', price: 250, emoji: '📙', category: 'Роман', available: true },
  { title: 'Захар Беркут', name: 'Захар Беркут', author: 'Іван Франко', description: 'Історична повість.', price: 210, emoji: '📕', category: 'Історія', available: true },
  { title: 'Місто', name: 'Місто', author: 'Валер’ян Підмогильний', description: 'Урбаністичний роман.', price: 240, emoji: '📚', category: 'Роман', available: false },
  { title: 'Маруся Чурай', name: 'Маруся Чурай', author: 'Ліна Костенко', description: 'Історичний роман у віршах.', price: 270, emoji: '📖', category: 'Поезія', available: true },
  { title: '1984', name: '1984', author: 'Джордж Орвелл', description: 'Антиутопія.', price: 300, emoji: '📓', category: 'Антиутопія', available: true },
  { title: 'Гаррі Поттер', name: 'Гаррі Поттер', author: 'Дж. К. Ролінґ', description: 'Фентезі роман.', price: 350, emoji: '🪄', category: 'Фентезі', available: true },
  { title: 'Маленький принц', name: 'Маленький принц', author: 'Антуан де Сент-Екзюпері', description: 'Філософська казка.', price: 190, emoji: '🌟', category: 'Казка', available: true },
  { title: '451° за Фаренгейтом', name: '451° за Фаренгейтом', author: 'Рей Бредбері', description: 'Наукова фантастика.', price: 260, emoji: '🔥', category: 'Фантастика', available: true },
]

async function seedOrder({ user, items, status, notes = '' }) {
  const totalPrice = items.reduce((sum, it) => sum + Number(it.book.price || 0) * it.quantity, 0)
  const order = await Order.create({ user: user._id, totalPrice, status, notes })
  await OrderItem.insertMany(
    items.map((it) => ({
      order: order._id,
      book: it.book._id,
      quantity: it.quantity,
      priceAtOrder: Number(it.book.price || 0),
    }))
  )
  return order
}

export async function GET() {
  try {
    await dbConnect()

    await OrderItem.deleteMany({})
    await Order.deleteMany({})
    await Book.deleteMany({})
    await User.deleteMany({})

    const books = await Book.create(initialBooks)
    const hashedPassword = await bcrypt.hash('password123', 10)

    const users = await User.insertMany([
      { name: 'Адміністратор', email: 'admin@test.com', password: hashedPassword, role: 'admin' },
      { name: 'Користувач', email: 'user@test.com', password: hashedPassword, role: 'user' },
      { name: 'Олена', email: 'olena@test.com', password: hashedPassword, role: 'user' },
    ])

    const [admin, userOne, userTwo] = users
    const [kobzar, lisova, tygrolovy, zakhar, , marusia, orwell, potter, prince] = books

    const ordersData = [
      { user: userOne, items: [{ book: kobzar, quantity: 1 }, { book: marusia, quantity: 1 }], status: 'pending', notes: 'Подарункове пакування' },
      { user: userOne, items: [{ book: zakhar, quantity: 1 }], status: 'completed' },
      { user: userTwo, items: [{ book: lisova, quantity: 2 }, { book: orwell, quantity: 1 }, { book: prince, quantity: 1 }], status: 'preparing', notes: 'Самовивіз' },
      { user: userTwo, items: [{ book: potter, quantity: 1 }], status: 'ready' },
      { user: userTwo, items: [{ book: tygrolovy, quantity: 1 }, { book: marusia, quantity: 2 }], status: 'pending' },
      { user: admin, items: [{ book: kobzar, quantity: 1 }], status: 'completed' },
    ]

    const orders = []
    for (const data of ordersData) orders.push(await seedOrder(data))
    const itemsCount = await OrderItem.countDocuments({})

    return Response.json({
      message: `Seed виконано: ${books.length} книг, ${users.length} користувачів, ${orders.length} замовлень, ${itemsCount} позицій`,
      books: books.length,
      users: users.length,
      orders: orders.length,
      orderItems: itemsCount,
      testAccounts: [
        { email: 'admin@test.com', password: 'password123', role: 'admin' },
        { email: 'user@test.com', password: 'password123', role: 'user' },
        { email: 'olena@test.com', password: 'password123', role: 'user' },
      ],
    })
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
