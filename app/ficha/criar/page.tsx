'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import styles from "./page.module.css"

export default function CriarFicha() {
    const [nome, setNome] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        // Obter o usuário atual
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            setError('Você precisa estar autenticado')
            setLoading(false)
            return
        }

        // Inserir nova ficha
        const { error: insertError } = await supabase
            .from('fichas')
            .insert([
                {
                    nome,
                    user_id: user.id,
                }
            ])

        if (insertError) {
            setError(insertError.message)
            setLoading(false)
        } else {
            router.push('/ficha')
        }
    }

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px' }}>
            <h1>Criar Nova Ficha</h1>
            <form id={styles.form} onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="nome">Nome</label>
                    <input 
                        id="nome"
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                    />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <div>
                    <button type="submit" disabled={loading} style={{ width: '100%', padding: '10px', cursor: 'pointer' }}>
                        {loading ? 'Criando...' : 'Criar'}
                    </button>
                </div>
            </form>
        </div>
    )
}