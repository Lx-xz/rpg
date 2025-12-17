'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import styles from './visualizar.module.css'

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
  nivel: number
  vida_max?: number
  vida_atual?: number
  mana_max?: number
  mana_atual?: number
  esquiva?: number
  bloqueio?: number
  deslocamento?: number
  esforco?: number
  sanidade?: number
  sanidade_atual?: number
  esforco_atual?: number
}

export default function VisualizarFicha() {
  const [ficha, setFicha] = useState<Ficha | null>(null)
  const [loading, setLoading] = useState(true)
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false)
  const router = useRouter()
  const params = useParams()
  const fichaId = params.id as string
  const supabase = createClient()

  useEffect(() => {
    const fetchFicha = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      const { data, error } = await supabase
        .from('fichas')
        .select('*')
        .eq('id', fichaId)
        .eq('user_id', user.id)
        .single()

      if (error) {
        console.error('Erro ao buscar ficha:', error)
        router.push('/ficha')
      } else if (data) {
        setFicha(data)
      }
      setLoading(false)
    }

    fetchFicha()
  }, [fichaId, router, supabase])

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDeletar = async () => {
    if (!window.confirm('Tem certeza que deseja deletar essa ficha?')) return

    const { error } = await supabase
      .from('fichas')
      .delete()
      .eq('id', fichaId)

    if (error) {
      console.error('Erro ao deletar:', error)
    } else {
      router.push('/ficha')
    }
  }

  const somaAtributos = ficha ? [
    ficha.forca,
    ficha.agilidade,
    ficha.vigor,
    ficha.intelecto,
    ficha.cognicao,
    ficha.vontade,
    ficha.presenca,
    ficha.carisma,
    ficha.essencia,
  ].reduce((sum, attr) => sum + attr, 0) : 0

  if (loading) return <div className={`${styles.content} content`}><p>Carregando...</p></div>
  if (!ficha) return <div className={`${styles.content} content`}><p>Ficha não encontrada</p></div>

  return (
    <div className={`${styles.content} content`}>
        <div className={`${styles.header} ${isHeaderScrolled ? styles.headerScrolled : ''}`}>
          <div className={styles.headerContent}>
            <h1 className={styles.nome}>{ficha.nome}</h1>
            <div className={styles.headerInfo}>
              <span className={styles.infoItem}><strong>Nível:</strong> {ficha.nivel || 1}</span>
              <span className={styles.infoItem}><strong>Arquétipo:</strong> {ficha.arquetipo || '-'}</span>
              <span className={styles.infoItem}><strong>Raça:</strong> {ficha.raca || '-'}</span>
            </div>
          </div>
        </div>

        <div className={styles.container}>

        <section className={styles.section}>
          <h2>Recursos</h2>
          <div className={styles.recursosList}>
            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoNome}>Vida</span>
                <span className={styles.recursoValor}>{ficha.vida_atual || 20} / {ficha.vida_max || 20}</span>
              </div>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{
                  width: `${((ficha.vida_atual || 20) / (ficha.vida_max || 20)) * 100}%`,
                  backgroundColor: '#ef4444'
                }}></div>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoNome}>Mana</span>
                <span className={styles.recursoValor}>{ficha.mana_atual || 0} / {ficha.mana_max || 5}</span>
              </div>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{
                  width: `${((ficha.mana_atual || 0) / (ficha.mana_max || 5)) * 100}%`,
                  backgroundColor: '#3b82f6'
                }}></div>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoNome}>Sanidade</span>
                <span className={styles.recursoValor}>{ficha.sanidade_atual || ficha.sanidade || 20} / {ficha.sanidade || 20}</span>
              </div>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{
                  width: `${((ficha.sanidade_atual || ficha.sanidade || 20) / (ficha.sanidade || 20)) * 100}%`,
                  backgroundColor: '#8b5cf6'
                }}></div>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoNome}>Esforço</span>
                <span className={styles.recursoValor}>{ficha.esforco || 5}</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Defesa</h2>
          <div className={styles.defesaContainer}>
            <div className={styles.defesaItem}>
              <span className={styles.label}>Base</span>
              <span className={styles.value}>10</span>
            </div>
            <div className={styles.defesaItem}>
              <span className={styles.label}>Bloqueio</span>
              <span className={styles.value}>{ficha.bloqueio || 10}</span>
            </div>
            <div className={styles.defesaItem}>
              <span className={styles.label}>Esquiva</span>
              <span className={styles.value}>{ficha.esquiva || 10}</span>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Deslocamento</h2>
          <div className={styles.deslocamentoValue}>
            {ficha.deslocamento || 6} quadrados
          </div>
        </section>

        <section className={styles.section}>
          <h2>Atributos</h2>
          <div className={styles.attributesGrid}>
            <div className={styles.attribute}>
              <span className={styles.label}>Força</span>
              <span className={styles.value}>{ficha.forca}</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.label}>Agilidade</span>
              <span className={styles.value}>{ficha.agilidade}</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.label}>Vigor</span>
              <span className={styles.value}>{ficha.vigor}</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.label}>Intelecto</span>
              <span className={styles.value}>{ficha.intelecto}</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.label}>Cognição</span>
              <span className={styles.value}>{ficha.cognicao}</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.label}>Vontade</span>
              <span className={styles.value}>{ficha.vontade}</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.label}>Presença</span>
              <span className={styles.value}>{ficha.presenca}</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.label}>Carisma</span>
              <span className={styles.value}>{ficha.carisma}</span>
            </div>
            <div className={styles.attribute}>
              <span className={styles.label}>Essência</span>
              <span className={styles.value}>{ficha.essencia}</span>
            </div>
          </div>
          <p className={styles.totalAtributos}>Total de Atributos: {[
            ficha.forca,
            ficha.agilidade,
            ficha.vigor,
            ficha.intelecto,
            ficha.cognicao,
            ficha.vontade,
            ficha.presenca,
            ficha.carisma,
            ficha.essencia,
          ].reduce((sum, attr) => sum + attr, 0)}</p>
        </section>

        {ficha.anotacoes_narrativas && (
          <section className={styles.section}>
            <h2>Anotações Narrativas</h2>
            <div className={styles.narrativas}>
              {ficha.anotacoes_narrativas}
            </div>
          </section>
        )}
        </div>
    </div>
  )
}
