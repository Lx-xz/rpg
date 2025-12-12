'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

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



  if (loading) return <p>Carregando...</p>

  return (
    <div style={{ padding: '20px' }}>
      <h1>Minhas Fichas</h1>

      <Link href="/ficha/criar" style={{ display: 'inline-block', marginBottom: '20px', padding: '10px 20px', backgroundColor: '#0070f3', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
        Criar Nova Ficha
      </Link>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {fichas.map((ficha) => (
          <li key={ficha.id} style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
            {ficha.nome}
          </li>
        ))}
      </ul>

      {fichas.length === 0 && <p>Nenhuma ficha criada ainda.</p>}
    </div>
  )
}