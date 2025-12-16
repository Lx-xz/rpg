'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import AttributeInput from '@/components/AttributeInput'
import styles from './criar.module.css'

export default function CriarFicha() {
  // Identificação
  const [nome, setNome] = useState('')
  const [arquetipo, setArquetipo] = useState('')
  const [raca, setRaca] = useState('')

  // Atributos
  const [forca, setForca] = useState('1')
  const [agilidade, setAgilidade] = useState('1')
  const [vigor, setVigor] = useState('1')
  const [intelecto, setIntelecto] = useState('1')
  const [cognicao, setCognicao] = useState('1')
  const [vontade, setVontade] = useState('1')
  const [presenca, setPresenca] = useState('1')
  const [carisma, setCarisma] = useState('1')
  const [essencia, setEssencia] = useState('1')

  // Anotações narrativas
  const [anotacoes, setAnotacoes] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  // Calcular soma dos atributos
  const somaAtributos = [forca, agilidade, vigor, intelecto, cognicao, vontade, presenca, carisma, essencia]
    .reduce((sum, attr) => sum + Number(attr), 0)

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
    <main>
      <h1 className={styles.title}>Criar Nova Ficha</h1>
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
          <h2>Atributos <span className={styles.suma}>Total: {somaAtributos}</span></h2>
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
          <h2>Anotações Narrativas</h2>
          <textarea value={anotacoes} onChange={e => setAnotacoes(e.target.value)} className={styles.textarea} placeholder="Histórico, personalidade, medos, desejos..." />
        </section>

        {error && <p className={styles.error}>{error}</p>}

        <div>
          <button type="submit" disabled={loading} className={styles.button}>{loading ? 'Criando...' : 'Criar'}</button>
        </div>
      </form>
    </main>
  )
}
