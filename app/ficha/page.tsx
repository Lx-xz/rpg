'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import styles from './ficha.module.css'

interface Ficha {
  id: string
  nome: string
}

export default function FichaPage() {
  const [fichas, setFichas] = useState<Ficha[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchFichas = async () => {
      // Verificar se o usuário está autenticado
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      // Buscar fichas do usuário
      const { data, error } = await supabase
        .from('fichas')
        .select('id, nome')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Erro ao buscar fichas:', error)
      } else {
        setFichas(data || [])
      }
      setLoading(false)
    }

    fetchFichas()
  }, [router, supabase])



  if (loading) return <main><p>Carregando...</p></main>

  return (
    <main>
      <h1 className={styles.title}>Minhas Fichas</h1>

      <Link href="/ficha/criar" className={styles.createButton}>
        Criar Nova Ficha
      </Link>

      <ul className={styles.fichaList}>
        {fichas.map((ficha) => (
          <li key={ficha.id} className={styles.fichaItem}>
            {ficha.nome}
          </li>
        ))}
      </ul>

      {fichas.length === 0 && <p className={styles.emptyState}>Nenhuma ficha criada ainda.</p>}
    </main>
  )
}