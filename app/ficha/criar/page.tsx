'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AttributeInput from '@/components/AttributeInput'
import { calculations } from '@/lib/calculations'
import styles from './criar.module.css'

export default function CriarFicha() {
  // Identificação
  const [nome, setNome] = useState('')
  const [arquetipo, setArquetipo] = useState('')
  const [raca, setRaca] = useState('')

  // Nível
  const [nivel, setNivel] = useState('1')

  // Atributos
  const [forca, setForca] = useState('0')
  const [agilidade, setAgilidade] = useState('0')
  const [vigor, setVigor] = useState('0')
  const [intelecto, setIntelecto] = useState('0')
  const [cognicao, setCognicao] = useState('0')
  const [vontade, setVontade] = useState('0')
  const [presenca, setPresenca] = useState('0')
  const [carisma, setCarisma] = useState('0')
  const [essencia, setEssencia] = useState('0')

  // Anotações narrativas
  const [anotacoes, setAnotacoes] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  // Calcular soma dos atributos
  const somaAtributos = [forca, agilidade, vigor, intelecto, cognicao, vontade, presenca, carisma, essencia]
    .reduce((sum, attr) => sum + Number(attr), 0)

  // Calcular recursos (vida, mana, etc.)
  const atributos = {
    forca: Number(forca),
    agilidade: Number(agilidade),
    vigor: Number(vigor),
    intelecto: Number(intelecto),
    cognicao: Number(cognicao),
    vontade: Number(vontade),
    essencia: Number(essencia),
  }

  const recursos = {
    vida_max: calculations.calcVida(atributos),
    mana_max: calculations.calcMana(atributos),
    esquiva: calculations.calcEsquiva(atributos),
    bloqueio: calculations.calcBloqueio(atributos),
    deslocamento: Math.floor(calculations.calcDeslocamento(atributos)),
    esforco: calculations.calcEsforco(atributos),
    sanidade: calculations.calcSanidade(atributos),
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setError('Você precisa estar autenticado')
      setLoading(false)
      return
    }

    const payload = {
      nome,
      arquetipo,
      raca: raca || null,
      nivel: Number(nivel),
      forca: Number(forca),
      agilidade: Number(agilidade),
      vigor: Number(vigor),
      intelecto: Number(intelecto),
      cognicao: Number(cognicao),
      vontade: Number(vontade),
      presenca: Number(presenca),
      carisma: Number(carisma),
      essencia: Number(essencia),
      anotacoes_narrativas: anotacoes || null,
      user_id: user.id,
      // Recursos calculados
      vida_max: recursos.vida_max,
      vida_atual: recursos.vida_max,
      mana_max: recursos.mana_max,
      mana_atual: recursos.mana_max,
      esquiva: recursos.esquiva,
      bloqueio: recursos.bloqueio,
      deslocamento: recursos.deslocamento,
      esforco: recursos.esforco,
      sanidade: recursos.sanidade,
      experiencia: 0,
    }

    const { error: insertError } = await supabase.from('fichas').insert([payload])

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
    } else {
      router.push('/ficha')
    }
  }

  return (
    <div className={`${styles.content} content`}>
        <h1 className={styles.title}>Criar Ficha</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
        <section className={styles.section}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Nome do Personagem</label>
              <input value={nome} onChange={(e) => setNome(e.target.value)} className={styles.input} required />
            </div>
            <div className={styles.fieldSmall}>
              <label>Arquétipo / Classe</label>
              <input value={arquetipo} onChange={(e) => setArquetipo(e.target.value)} className={styles.input} />
            </div>
            <div className={styles.fieldSmall}>
              <label>Raça</label>
              <input value={raca} onChange={(e) => setRaca(e.target.value)} className={styles.input} />
            </div>
          </div>
        </section>

        <section className={styles.section}>
            <AttributeInput label="Nível" value={nivel} onChange={setNivel} />
        </section>

        <section className={styles.section}>
          <h2>Atributos <span className={styles.suma}>Disponíveis: {(somaAtributos-Number(nivel))*-1}</span></h2>
          <div className={styles.gridAttributes}>
            <AttributeInput label="Força" value={forca} onChange={setForca} />
            <AttributeInput label="Agilidade" value={agilidade} onChange={setAgilidade} />
            <AttributeInput label="Vigor" value={vigor} onChange={setVigor} />
            <AttributeInput label="Intelecto" value={intelecto} onChange={setIntelecto} />
            <AttributeInput label="Cognição" value={cognicao} onChange={setCognicao} />
            <AttributeInput label="Vontade" value={vontade} onChange={setVontade} />
            <AttributeInput label="Presença" value={presenca} onChange={setPresenca} />
            <AttributeInput label="Carisma" value={carisma} onChange={setCarisma} />
            <AttributeInput label="Essência" value={essencia} onChange={setEssencia} />
          </div>
        </section>

        <section className={styles.section}>
          <h2>Recursos Calculados</h2>
          <div className={styles.recursosBarras}>
            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoLabel}>Vida Máxima</span>
                <span className={styles.recursoValue}>{recursos.vida_max}</span>
              </div>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{ width: '100%', backgroundColor: '#ef4444' }}></div>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoLabel}>Mana Máxima</span>
                <span className={styles.recursoValue}>{recursos.mana_max}</span>
              </div>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{ width: '100%', backgroundColor: '#3b82f6' }}></div>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoLabel}>Sanidade</span>
                <span className={styles.recursoValue}>{recursos.sanidade}</span>
              </div>
              <div className={styles.barraContainer}>
                <div className={styles.barra} style={{ width: '100%', backgroundColor: '#8b5cf6' }}></div>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoLabel}>Esforço</span>
                <span className={styles.recursoValue}>{recursos.esforco}</span>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoLabel}>Esquiva</span>
                <span className={styles.recursoValue}>{recursos.esquiva}</span>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoLabel}>Bloqueio</span>
                <span className={styles.recursoValue}>{recursos.bloqueio}</span>
              </div>
            </div>

            <div className={styles.recursoItem}>
              <div className={styles.recursoHeader}>
                <span className={styles.recursoLabel}>Deslocamento</span>
                <span className={styles.recursoValue}>{recursos.deslocamento}</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Anotações Narrativas</h2>
          <textarea value={anotacoes} onChange={e => setAnotacoes(e.target.value)} className={styles.textarea} placeholder="Histórico, personalidade, medos, desejos..." />
        </section>

        {error && <p className={styles.error}>{error}</p>}

        <div>
          <button type="submit" disabled={loading} className={styles.button}>{loading ? 'Criando...' : 'Criar'}</button>
        </div>
      </form>
    </div>
  )
}
