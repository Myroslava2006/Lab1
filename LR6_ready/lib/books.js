// Спільні дані бібліотеки
// Тиждень 6: CRUD функції для API Routes

let books = [
  { id: 1, title: 'Кобзар', author: 'Тарас Шевченко', description: 'Збірка поезій українського класика.', price: 250, emoji: '📘', category: 'Поезія', available: true },
  { id: 2, title: 'Лісова пісня', author: 'Леся Українка', description: 'Драма-феєрія про кохання, природу та свободу.', price: 180, emoji: '📗', category: 'Драма', available: true },
  { id: 3, title: 'Тигролови', author: 'Іван Багряний', description: 'Пригодницький роман про силу духу.', price: 220, emoji: '📙', category: 'Роман', available: true },
  { id: 4, title: 'Захар Беркут', author: 'Іван Франко', description: 'Історична повість про боротьбу громади.', price: 190, emoji: '📕', category: 'Історичне', available: true },
  { id: 5, title: 'Місто', author: 'Валерʼян Підмогильний', description: 'Урбаністичний роман української літератури.', price: 210, emoji: '📓', category: 'Роман', available: false },
  { id: 6, title: 'Маруся Чурай', author: 'Ліна Костенко', description: 'Історичний роман у віршах.', price: 270, emoji: '📔', category: 'Поезія', available: true },
  { id: 7, title: 'Енеїда', author: 'Іван Котляревський', description: 'Бурлескно-травестійна поема.', price: 200, emoji: '📒', category: 'Класика', available: true },
  { id: 8, title: 'Чорна рада', author: 'Пантелеймон Куліш', description: 'Перший український історичний роман.', price: 230, emoji: '📚', category: 'Історичне', available: true },
  { id: 9, title: 'Intermezzo', author: 'Михайло Коцюбинський', description: 'Психологічна новела про втому і відновлення.', price: 160, emoji: '📖', category: 'Новела', available: true },
  { id: 10, title: 'Вершники', author: 'Юрій Яновський', description: 'Роман у новелах.', price: 195, emoji: '📗', category: 'Роман', available: true }
]

let nextId = 11

export { books }

export function getBookById(id) {
  return books.find((book) => book.id === Number(id))
}

export function getCategories() {
  return ['Всі', ...new Set(books.map((item) => item.category))]
}

export function addBook(data) {
  const newBook = {
    id: nextId++,
    title: data.title,
    author: data.author || '',
    description: data.description || '',
    price: Number(data.price),
    emoji: data.emoji || '📚',
    category: data.category || 'Інше',
    available: data.available !== undefined ? data.available : true
  }
  books.push(newBook)
  return newBook
}

export function updateBook(id, data) {
  const index = books.findIndex((book) => book.id === Number(id))
  if (index === -1) return null

  books[index] = {
    ...books[index],
    ...data,
    price: data.price !== undefined ? Number(data.price) : books[index].price,
    id: books[index].id
  }
  return books[index]
}

export function deleteBook(id) {
  const index = books.findIndex((book) => book.id === Number(id))
  if (index === -1) return null

  const deleted = books[index]
  books.splice(index, 1)
  return deleted
}
