import mongoose from 'mongoose'

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Назва книги обовʼязкова'],
    trim: true,
    maxlength: [120, 'Назва не може бути довшою за 120 символів'],
  },
  author: {
    type: String,
    required: [true, 'Автор книги обовʼязковий'],
    trim: true,
    maxlength: [100, 'Автор не може бути довшим за 100 символів'],
  },
  description: {
    type: String,
    default: '',
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Ціна обовʼязкова'],
    min: [1, 'Ціна має бути більшою за 0'],
  },
  emoji: {
    type: String,
    default: '📚',
  },
  category: {
    type: String,
    enum: {
      values: ['Роман', 'Поезія', 'Драма', 'Історичне', 'Класика', 'Новела', 'Інше'],
      message: 'Категорія має бути однією зі списку',
    },
    default: 'Інше',
  },
  available: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
})

export default mongoose.models.Book || mongoose.model('Book', bookSchema)
