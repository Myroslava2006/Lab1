// ДОДАЙ У СВІЙ lib/models/Book.js перед export default:

bookSchema.pre('findOneAndDelete', async function (next) {
  const doc = await this.model.findOne(this.getFilter())
  if (doc) {
    const OrderItem = mongoose.model('OrderItem')
    const Order = mongoose.model('Order')

    const affected = await OrderItem.find({ book: doc._id }).distinct('order')
    await OrderItem.deleteMany({ book: doc._id })

    for (const orderId of affected) {
      const left = await OrderItem.countDocuments({ order: orderId })
      if (left === 0) {
        await Order.deleteOne({ _id: orderId })
      }
    }
  }
  next()
})
