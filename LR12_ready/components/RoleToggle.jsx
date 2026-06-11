"use client";

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export default function RoleToggle({ user }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    const newRole = user.role === 'admin' ? 'user' : 'admin'
    setLoading(true)
    try {
      const response = await fetch(`/api/users/${user._id}/role`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole }),
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        toast.error(data.error || 'Помилка зміни ролі')
        return
      }
      toast.success(`Роль змінено: ${newRole}`)
      router.refresh()
    } catch {
      toast.error('Помилка зʼєднання')
    } finally {
      setLoading(false)
    }
  }

  return <button onClick={handleToggle} disabled={loading} className="px-3 py-1 rounded bg-blue-600 text-white disabled:opacity-50">{loading ? '...' : user.role}</button>
}
