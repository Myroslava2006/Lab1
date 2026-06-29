'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'

export default function DashboardNav() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const isAdmin = session?.user?.role === 'admin'

  const links = [
    { href: '/dashboard', label: 'Огляд' },
    { href: '/dashboard/books', label: 'Книги' },
    { href: '/dashboard/orders', label: 'Замовлення' },
    ...(isAdmin ? [{ href: '/dashboard/users', label: 'Користувачі' }] : []),
  ]

  return (
    <nav className="flex gap-2 flex-wrap mb-6">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`px-4 py-2 rounded ${pathname === link.href ? 'bg-amber-700 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
