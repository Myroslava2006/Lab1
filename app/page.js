import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Головна',
  description: 'Library App — сучасний застосунок для онлайн-бібліотеки.',
}

export default function HomePage() {
  return (
    <main>
      <section className="relative h-[480px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=80"
          alt="Бібліотека з книгами"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/85 to-green-700/65" />
        <div className="relative container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Library App</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Зручний сервіс для керування книгами, замовленнями та користувачами.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard" className="bg-white text-green-800 px-6 py-3 rounded font-bold hover:bg-green-50">
              До dashboard
            </Link>
            <Link href="/login" className="border border-white text-white px-6 py-3 rounded font-bold hover:bg-white/10">
              Увійти
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
