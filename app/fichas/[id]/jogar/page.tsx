'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter, useParams } from 'next/navigation'
import styles from './jogar.module.css'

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
  const [vidaAtual, setVidaAtual] = useState(0)
  const [manaAtual, setManaAtual] = useState(0)
  const [sanidadeAtual, setSanidadeAtual] = useState(0)
  const [esforcoAtual, setEsforcoAtual] = useState(0)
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
        setVidaAtual(data.vida_atual || data.vida_max || 20)
        setManaAtual(data.mana_atual || 0)
        setSanidadeAtual(data.sanidade_atual || data.sanidade || 20)
        setEsforcoAtual(data.esforco_atual || 0)
      }
      setLoading(false)
    }

    fetchFicha()
  }, [fichaId, router, supabase])

  const handleAtualizarVida = async (novaVida: number) => {
    setVidaAtual(novaVida)
    const { error } = await supabase
      .from('fichas')
      .update({ vida_atual: novaVida })
      .eq('id', fichaId)
    if (error) console.error('Erro ao atualizar vida:', error)
  }

  const handleAtualizarMana = async (novaMana: number) => {
    setManaAtual(novaMana)
    const { error } = await supabase
      .from('fichas')
      .update({ mana_atual: novaMana })
      .eq('id', fichaId)
    if (error) console.error('Erro ao atualizar mana:', error)
  }

  const handleAtualizarSanidade = async (novaSanidade: number) => {
    setSanidadeAtual(novaSanidade)
    const { error } = await supabase
      .from('fichas')
      .update({ sanidade_atual: novaSanidade })
      .eq('id', fichaId)
    if (error) console.error('Erro ao atualizar sanidade:', error)
  }

  const handleAtualizarEsforco = async (novoEsforco: number) => {
    setEsforcoAtual(novoEsforco)
    const { error } = await supabase
      .from('fichas')
      .update({ esforco_atual: novoEsforco })
      .eq('id', fichaId)
    if (error) console.error('Erro ao atualizar esforço:', error)
  }

  if (loading) return <div className={`${styles.content} content`}><p>Carregando...</p></div>
  if (!ficha) return <div className={`${styles.content} content`}><p>Ficha não encontrada</p></div>

  return (
  <>
    <div className={styles.buttons}>
      <button onClick={() => router.push('/fichas')}>← Fichas</button>

      <button onClick={() => router.push(`/fichas/${ficha.id}/editar`)}>Editar Ficha</button>

      <button onClick={() => router.push(`/fichas/${ficha.id}`)}>Sair</button>
    </div>
    
    <div className={`${styles.content} content`}>
      <h1 className={styles.nome}>{ficha.nome}</h1>

      <div className={styles.info}>
        <span className={styles.infoItem}><strong>Nível:</strong> {ficha.nivel || 1}</span>
        <span className={styles.infoItem}><strong>Arquétipo:</strong> {ficha.arquetipo || '-'}</span>
        <span className={styles.infoItem}><strong>Raça:</strong> {ficha.raca || '-'}</span>
      </div>

      <section className={styles.recursos}>
        <div className={styles.recurso}>
          <div className={styles.recursoHeader}>
            <span className={styles.recursoNome}>Vida</span>
            <span className={styles.recursoValor}>{vidaAtual} / {ficha.vida_max || 20}</span>
          </div>
          <div className={styles.recursoControl}>
            <button className={styles.btnMenos} onClick={() => handleAtualizarVida(Math.max(0, vidaAtual - 1))} disabled={vidaAtual === 0}>−</button>
            <div className={styles.barraWrapper}>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{
                  '--barra-width': `${Math.min(((vidaAtual) / (ficha.vida_max || 20)) * 100, 100)}%`,
                  '--barra-color': '#ef4444'
                } as React.CSSProperties}></div>
              </div>
              {vidaAtual > (ficha.vida_max || 20) && (
                <div className={styles.barraBonus} style={{
                  '--barra-bonus-width': `${Math.min(((vidaAtual - (ficha.vida_max || 20)) / (ficha.vida_max || 20)) * 100, 100)}%`,
                  '--barra-color': '#ef4444'
                } as React.CSSProperties}></div>
              )}
            </div>
            <button className={styles.btnMais} onClick={() => handleAtualizarVida(vidaAtual + 1)}>+</button>
          </div>
        </div>

        <div className={styles.recurso}>
          <div className={styles.recursoHeader}>
            <span className={styles.recursoNome}>Mana</span>
            <span className={styles.recursoValor}>{manaAtual} / {ficha.mana_max || 5}</span>
          </div>
          <div className={styles.recursoControl}>
            <button className={styles.btnMenos} onClick={() => handleAtualizarMana(Math.max(0, manaAtual - 1))} disabled={manaAtual === 0}>−</button>
            <div className={styles.barraWrapper}>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{
                  '--barra-width': `${Math.min(((manaAtual) / (ficha.mana_max || 5)) * 100, 100)}%`,
                  '--barra-color': '#3b82f6'
                } as React.CSSProperties}></div>
              </div>
              {manaAtual > (ficha.mana_max || 5) && (
                <div className={styles.barraBonus} style={{
                  '--barra-bonus-width': `${Math.min(((manaAtual - (ficha.mana_max || 5)) / (ficha.mana_max || 5)) * 100, 100)}%`,
                  '--barra-color': '#3b82f6'
                } as React.CSSProperties}></div>
              )}
            </div>
            <button className={styles.btnMais} onClick={() => handleAtualizarMana(manaAtual + 1)}>+</button>
          </div>
        </div>

        <div className={styles.recurso}>
          <div className={styles.recursoHeader}>
            <span className={styles.recursoNome}>Sanidade</span>
            <span className={styles.recursoValor}>{sanidadeAtual} / {ficha.sanidade || 20}</span>
          </div>
          <div className={styles.recursoControl}>
            <button className={styles.btnMenos} onClick={() => handleAtualizarSanidade(Math.max(0, sanidadeAtual - 1))} disabled={sanidadeAtual === 0}>−</button>
            <div className={styles.barraWrapper}>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{
                  '--barra-width': `${Math.min(((sanidadeAtual) / (ficha.sanidade || 20)) * 100, 100)}%`,
                  '--barra-color': '#8b5cf6'
                } as React.CSSProperties}></div>
              </div>
              {sanidadeAtual > (ficha.sanidade || 20) && (
                <div className={styles.barraBonus} style={{
                  '--barra-bonus-width': `${Math.min(((sanidadeAtual - (ficha.sanidade || 20)) / (ficha.sanidade || 20)) * 100, 100)}%`,
                  '--barra-color': '#8b5cf6'
                } as React.CSSProperties}></div>
              )}
            </div>
            <button className={styles.btnMais} onClick={() => handleAtualizarSanidade(sanidadeAtual + 1)}>+</button>
          </div>
        </div>

        <div className={styles.recurso}>
          <div className={styles.recursoHeader}>
            <span className={styles.recursoNome}>Esforço</span>
            <span className={styles.recursoValor}>{esforcoAtual} / {ficha.esforco || 5}</span>
          </div>
          <div className={styles.recursoControl}>
            <button className={styles.btnMenos} onClick={() => handleAtualizarEsforco(Math.max(0, esforcoAtual - 1))} disabled={esforcoAtual === 0}>−</button>
            <div className={styles.quadradosContainer}>
              {Array.from({ length: ficha.esforco || 5 }).map((_, i) => (
                <div
                  key={i}
                  className={`${styles.quadrado} ${i < esforcoAtual ? styles.preenchido : ''}`}
                ></div>
              ))}
              {esforcoAtual > (ficha.esforco || 5) && Array.from({ length: esforcoAtual - (ficha.esforco || 5) }).map((_, i) => (
                <div key={`bonus-${i}`} className={`${styles.quadrado} ${styles.bonus}`}></div>
              ))}
            </div>
            <button className={styles.btnMais} onClick={() => handleAtualizarEsforco(esforcoAtual + 1)}>+</button>
          </div>
        </div>
      </section>

      <section className={styles.aside}>
        <div className={styles.atributos}>
          <h2>Atributos</h2>
          <div className={styles.grid}>
            <div className={styles.atributo}>
              <span className={styles.label}>Força</span>
              <span className={styles.value}>{ficha.forca}</span>
            </div>
            <div className={styles.atributo}>
              <span className={styles.label}>Agilidade</span>
              <span className={styles.value}>{ficha.agilidade}</span>
            </div>
            <div className={styles.atributo}>
              <span className={styles.label}>Vigor</span>
              <span className={styles.value}>{ficha.vigor}</span>
            </div>

            <div className={styles.atributo}>
              <span className={styles.label}>Intelecto</span>
              <span className={styles.value}>{ficha.intelecto}</span>
            </div>
            <div className={styles.atributo}>
              <span className={styles.label}>Cognição</span>
              <span className={styles.value}>{ficha.cognicao}</span>
            </div>
            <div className={styles.atributo}>
              <span className={styles.label}>Vontade</span>
              <span className={styles.value}>{ficha.vontade}</span>
            </div>

            <div className={styles.atributo}>
              <span className={styles.label}>Presença</span>
              <span className={styles.value}>{ficha.presenca}</span>
            </div>
            <div className={styles.atributo}>
              <span className={styles.label}>Carisma</span>
              <span className={styles.value}>{ficha.carisma}</span>
            </div>
            <div className={styles.atributo}>
              <span className={styles.label}>Essência</span>
              <span className={styles.value}>{ficha.essencia}</span>
            </div>
          </div>
        </div>

        <div className={styles.def_des}>
          <div className={styles.defesa}>
            <div className={styles.defesaItem}>
              <span className={styles.label}>Defesa</span>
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

          
          <div className={styles.deslocamento}>
            <span className={styles.label}>Deslocamento</span>
            <span className={styles.value}>
              {ficha.deslocamento}m
            </span>
          </div>
        </div>
      </section>

      {ficha.anotacoes_narrativas && (
        <section className={styles.narrativas}>
          <div className={styles.narrativa}>
            {ficha.anotacoes_narrativas}
          </div>
        </section>
      )}
    </div>
  </>
  )
}
