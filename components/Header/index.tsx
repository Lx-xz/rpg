'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import styles from './Header.module.css'

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setIsLoggedIn(!!user)
      setLoading(false)
    }
    checkAuth()
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setIsLoggedIn(false)
    router.push('/login')
  }

  return (
    <header className={styles.header}>
      <div className={styles.links}>
        <Link href="/" className={styles.link}>
          Home
        </Link>
        {isLoggedIn && (
          <>
            <Link href="/ficha" className={styles.link}>
              Minhas Fichas
            </Link>
            <Link href="/ficha/criar" className={styles.link}>
              Criar Ficha
            </Link>
          </>
        )}
      </div>
      <div className={styles.auth}>
        {!loading && (
          isLoggedIn ? (
            <button onClick={handleLogout} className={styles.button}>
              Logout
            </button>
          ) : (
            <Link href="/login" className={styles.link}>
              Login
            </Link>
          )
        )}
      </div>
    </header>
  )
}
