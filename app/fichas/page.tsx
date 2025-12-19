'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import styles from './fichas.module.css'

interface Ficha {
  id: string
  nome: string
  arquetipo: string
  raca: string | null
  forca: number
  agilidade: number
  vigor: number
  intelecto: number
  cognicao: number
  vontade: number
  presenca: number
  carisma: number
  essencia: number
  anotacoes_narrativas: string | null
  created_at: string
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
        router.push('/entrar')
        return
      }

      // Buscar fichas do usuário
      const { data, error } = await supabase
        .from('fichas')
        .select('*')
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



  if (loading) return <div className={`${styles.content} content`}><p>Carregando...</p></div>

  return (
    <div className={`${styles.content} content`}>
      <h1 className={styles.title}>Minhas Fichas</h1>

      <Link href="/fichas/criar" className={styles.createButton}>
        Criar Nova Ficha
      </Link>

      <ul className={styles.fichaList}>
        {fichas.map((ficha) => (
          <li key={ficha.id} className={styles.fichaItem}>
            <Link href={`/fichas/${ficha.id}`}>
              {ficha.nome}
            </Link>
          </li>
        ))}
      </ul>

      {fichas.length === 0 && <p className={styles.emptyState}>Nenhuma ficha criada ainda.</p>}
    </div>
  )
}