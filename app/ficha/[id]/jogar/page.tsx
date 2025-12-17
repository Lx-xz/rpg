'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import styles from './jogar.module.css'

const supabase = createClient()

interface Ficha {
  id: string
  nome: string
  nivel: number
  arquetipo: string
  raca: string
  vida_max: number
  vida_atual: number
  mana_max: number
  mana_atual: number
  sanidade: number
  sanidade_atual: number
  esforco: number
  esforco_atual: number
  esquiva: number
  bloqueio: number
  deslocamento: number
  anotacoes_narrativas: string
}

export default function JogarPage() {
  const params = useParams()
  const router = useRouter()
  const fichaId = params.id as string

  const [ficha, setFicha] = useState<Ficha | null>(null)
  const [loading, setLoading] = useState(true)
  const [vidaAtual, setVidaAtual] = useState(0)
  const [manaAtual, setManaAtual] = useState(0)
  const [sanidadeAtual, setSanidadeAtual] = useState(0)
  const [esforcoAtual, setEsforcoAtual] = useState(0)
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false)

  useEffect(() => {
    const fetchFicha = async () => {
      const { data, error } = await supabase
        .from('fichas')
        .select('*')
        .eq('id', fichaId)
        .single()

      if (data) {
        setFicha(data)
        setVidaAtual(data.vida_atual || data.vida_max)
        setManaAtual(data.mana_atual || 0)
        setSanidadeAtual(data.sanidade_atual || data.sanidade)
        setEsforcoAtual(data.esforco_atual || 0)
      }
      setLoading(false)
    }

    if (fichaId) {
      fetchFicha()
    }
  }, [fichaId])

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleAtualizarVida = async (novaVida: number) => {
    setVidaAtual(novaVida)
    const { error } = await supabase
      .from('fichas')
      .update({ vida_atual: novaVida })
      .eq('id', fichaId)

    if (error) {
      console.error('Erro ao atualizar vida:', error)
    }
  }

  const handleAtualizarMana = async (novaMana: number) => {
    setManaAtual(novaMana)
    const { error } = await supabase
      .from('fichas')
      .update({ mana_atual: novaMana })
      .eq('id', fichaId)

    if (error) {
      console.error('Erro ao atualizar mana:', error)
    }
  }

  const handleAtualizarSanidade = async (novaSanidade: number) => {
    setSanidadeAtual(novaSanidade)
    const { error } = await supabase
      .from('fichas')
      .update({ sanidade_atual: novaSanidade })
      .eq('id', fichaId)

    if (error) {
      console.error('Erro ao atualizar sanidade:', error)
    }
  }

  const handleAtualizarEsforco = async (novoEsforco: number) => {
    setEsforcoAtual(novoEsforco)
    const { error } = await supabase
      .from('fichas')
      .update({ esforco_atual: novoEsforco })
      .eq('id', fichaId)

    if (error) {
      console.error('Erro ao atualizar esforço:', error)
    }
  }

  if (loading) return <div className={`${styles.content} content`}><p>Carregando...</p></div>
  if (!ficha) return <div className={`${styles.content} content`}><p>Ficha não encontrada</p></div>

  const vidaMax = ficha.vida_max || 20
  const manaMax = ficha.mana_max || 5
  const sanidadeMax = ficha.sanidade || 20
  const esforcoMax = ficha.esforco || 5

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
            {/* VIDA */}
            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoNome}>Vida</span>
                <span className={styles.recursoValor}>{vidaAtual} / {vidaMax}</span>
              </div>
              <div className={styles.recursoControl}>
                <button 
                  className={styles.btnMenos} 
                  onClick={() => handleAtualizarVida(Math.max(0, vidaAtual - 1))}
                  disabled={vidaAtual === 0}
                >
                  −
                </button>
                <div className={styles.barraContainer}>
                  <div className={styles.barra} style={{
                    width: `${(vidaAtual / vidaMax) * 100}%`,
                    backgroundColor: '#ef4444'
                  }}></div>
                </div>
                <button 
                  className={styles.btnMais}
                  onClick={() => handleAtualizarVida(Math.min(vidaMax, vidaAtual + 1))}
                  disabled={vidaAtual === vidaMax}
                >
                  +
                </button>
              </div>
            </div>

            {/* MANA */}
            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoNome}>Mana</span>
                <span className={styles.recursoValor}>{manaAtual} / {manaMax}</span>
              </div>
              <div className={styles.recursoControl}>
                <button 
                  className={styles.btnMenos}
                  onClick={() => handleAtualizarMana(Math.max(0, manaAtual - 1))}
                  disabled={manaAtual === 0}
                >
                  −
                </button>
                <div className={styles.barraContainer}>
                  <div className={styles.barra} style={{
                    width: `${(manaAtual / manaMax) * 100}%`,
                    backgroundColor: '#3b82f6'
                  }}></div>
                </div>
                <button 
                  className={styles.btnMais}
                  onClick={() => handleAtualizarMana(Math.min(manaMax, manaAtual + 1))}
                  disabled={manaAtual === manaMax}
                >
                  +
                </button>
              </div>
            </div>

            {/* SANIDADE */}
            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoNome}>Sanidade</span>
                <span className={styles.recursoValor}>{sanidadeAtual} / {sanidadeMax}</span>
              </div>
              <div className={styles.recursoControl}>
                <button 
                  className={styles.btnMenos}
                  onClick={() => handleAtualizarSanidade(Math.max(0, sanidadeAtual - 1))}
                  disabled={sanidadeAtual === 0}
                >
                  −
                </button>
                <div className={styles.barraContainer}>
                  <div className={styles.barra} style={{
                    width: `${(sanidadeAtual / sanidadeMax) * 100}%`,
                    backgroundColor: '#8b5cf6'
                  }}></div>
                </div>
                <button 
                  className={styles.btnMais}
                  onClick={() => handleAtualizarSanidade(Math.min(sanidadeMax, sanidadeAtual + 1))}
                  disabled={sanidadeAtual === sanidadeMax}
                >
                  +
                </button>
              </div>
            </div>

            {/* ESFORÇO */}
            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoNome}>Esforço</span>
                <span className={styles.recursoValor}>{esforcoAtual} / {esforcoMax}</span>
              </div>
              <div className={styles.quadradosContainer}>
                {Array.from({ length: esforcoMax }).map((_, index) => (
                  <button
                    key={index}
                    className={`${styles.quadrado} ${index < esforcoAtual ? styles.preenchido : ''}`}
                    onClick={() => handleAtualizarEsforco(index + 1)}
                    title={`Esforço ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
        </div>
    </div>
  )
}
