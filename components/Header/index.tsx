'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import styles from './Header.module.css'

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const supabase = createClient()

  const [nick, setNick] = useState<string | undefined>()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setIsLoggedIn(!!user)
      
      if (user) {
        const { data } = await supabase.from('jogadores')
        .select('nick')
          .eq('id', user.id)
          .single()

        if (data) 
          setNick(data.nick)
      }

      setLoading(false)
    }
    checkAuth()
  }, [supabase])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [dropdownOpen])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      setIsScrolled(scrollTop > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setIsLoggedIn(false)
    router.push('/login')
  }

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.links}>
        <Link href="/" className={styles.link}>
          Home
        </Link>
        {isLoggedIn && (
          <>
            <Link href="/fichas" className={styles.link}>
              Fichas
            </Link>
          </>
        )}
      </div>
      <div className={styles.auth}>
        {!loading && (
          isLoggedIn ? (
            <div className={styles.userMenu} ref={dropdownRef}>
              <button 
                className={styles.avatar}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                title={nick}
              >
                {nick?.charAt(0).toUpperCase()}
              </button>
              {dropdownOpen && (
                <div className={styles.dropdown}>
                  <button 
                    className={styles.logoutBtn}
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/entrar" className={styles.link}>
              Entrar
            </Link>
          )
        )}
      </div>
    </header>
  )
}
