'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter, useParams } from 'next/navigation'
import AttributeInput from '@/components/AttributeInput'
import { calculations } from '@/lib/calculations'
import styles from './editar.module.css'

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
  nivel: number
}

export default function EditarFicha() {
  const [ficha, setFicha] = useState<Ficha | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Identificação
  const [nome, setNome] = useState('')
  const [arquetipo, setArquetipo] = useState('')
  const [raca, setRaca] = useState('')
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

  const [anotacoes, setAnotacoes] = useState('')

  const router = useRouter()
  const params = useParams()
  const fichaId = params.id as string
  const supabase = createClient()

  useEffect(() => {
    const fetchFicha = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/entrar')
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
        router.push('/fichas')
      } else if (data) {
        setFicha(data)
        setNome(data.nome)
        setArquetipo(data.arquetipo)
        setRaca(data.raca || '')
        setNivel(String(data.nivel))
        setForca(String(data.forca))
        setAgilidade(String(data.agilidade))
        setVigor(String(data.vigor))
        setIntelecto(String(data.intelecto))
        setCognicao(String(data.cognicao))
        setVontade(String(data.vontade))
        setPresenca(String(data.presenca))
        setCarisma(String(data.carisma))
        setEssencia(String(data.essencia))
        setAnotacoes(data.anotacoes_narrativas || '')
      }
      setLoading(false)
    }

    fetchFicha()
  }, [fichaId, router, supabase])

  const somaAtributos = [forca, agilidade, vigor, intelecto, cognicao, vontade, presenca, carisma, essencia]
    .reduce((sum, attr) => sum + Number(attr), 0)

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
    deslocamento: calculations.calcDeslocamento(atributos),
    esforco: calculations.calcEsforco(atributos),
    sanidade: calculations.calcSanidade(atributos),
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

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
      vida_max: recursos.vida_max,
      mana_max: recursos.mana_max,
      esquiva: recursos.esquiva,
      bloqueio: recursos.bloqueio,
      deslocamento: recursos.deslocamento,
      esforco: recursos.esforco,
      sanidade: recursos.sanidade,
    }

    const { error: updateError } = await supabase
      .from('fichas')
      .update(payload)
      .eq('id', fichaId)

    if (updateError) {
      setError(updateError.message)
      setSaving(false)
    } else {
      router.push(`/fichas/${fichaId}`)
    }
  }

  if (loading) return <div className={`${styles.content} content`}><p>Carregando...</p></div>
  if (!ficha) return <div className={`${styles.content} content`}><p>Ficha não encontrada</p></div>

  return (
  <>
    <div className={styles.buttons}>
      <button onClick={() => router.push('/fichas')}>← Fichas</button>

      <button onClick={() => router.push(`/fichas/${ficha.id}/editar`)}>Editar Ficha</button>
    </div>
    <div className={`${styles.content} content`}>
        <h1 className={styles.title}>Editar Ficha</h1>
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
          <div className={styles.gridAttributes}>
            <AttributeInput label="Nível" value={nivel} onChange={setNivel} />
          </div>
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
          <div className={styles.resourcesDisplay}>
            <div className={styles.resource}>
              <span className={styles.resourceLabel}>Vida</span>
              <span className={styles.resourceValue}>{recursos.vida_max}</span>
            </div>
            <div className={styles.resource}>
              <span className={styles.resourceLabel}>Mana</span>
              <span className={styles.resourceValue}>{recursos.mana_max}</span>
            </div>
            <div className={styles.resource}>
              <span className={styles.resourceLabel}>Esquiva</span>
              <span className={styles.resourceValue}>{recursos.esquiva}</span>
            </div>
            <div className={styles.resource}>
              <span className={styles.resourceLabel}>Bloqueio</span>
              <span className={styles.resourceValue}>{recursos.bloqueio}</span>
            </div>
            <div className={styles.resource}>
              <span className={styles.resourceLabel}>Deslocamento</span>
              <span className={styles.resourceValue}>{recursos.deslocamento}</span>
            </div>
            <div className={styles.resource}>
              <span className={styles.resourceLabel}>Esforço</span>
              <span className={styles.resourceValue}>{recursos.esforco}</span>
            </div>
            <div className={styles.resource}>
              <span className={styles.resourceLabel}>Sanidade</span>
              <span className={styles.resourceValue}>{recursos.sanidade}</span>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Anotações Narrativas</h2>
          <textarea value={anotacoes} onChange={e => setAnotacoes(e.target.value)} className={styles.textarea} placeholder="Histórico, personalidade, medos, desejos..." />
        </section>

        {error && <p className={styles.error}>{error}</p>}

        <div>
          <button type="submit" disabled={saving} className={styles.button}>{saving ? 'Salvando...' : 'Salvar'}</button>
        </div>
      </form>
    </div>
  </>
  )
}
