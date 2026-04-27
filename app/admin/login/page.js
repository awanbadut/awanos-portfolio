'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleLogin(e) {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); return }
    router.push('/admin')
  }

  return (
    <div style={{ background:'#0a0c10', minHeight:'100vh', display:'flex',
      alignItems:'center', justifyContent:'center', fontFamily:'monospace' }}>
      <form onSubmit={handleLogin} style={{ border:'1px solid rgba(0,255,136,0.2)',
        padding:'40px', borderRadius:'10px', width:'340px', background:'#0d1117' }}>
        <h2 style={{ color:'#00ff88', marginBottom:'24px', letterSpacing:'4px' }}>
          AWANOS LOGIN
        </h2>
        {error && <p style={{ color:'#ff5f57', marginBottom:'12px' }}>{error}</p>}
        <input type="email" placeholder="Email" value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ width:'100%', background:'#161b22', border:'1px solid rgba(0,255,136,0.2)',
            color:'#e6edf3', padding:'10px', borderRadius:'6px', marginBottom:'12px',
            fontFamily:'monospace', outline:'none' }} />
        <input type="password" placeholder="Password" value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ width:'100%', background:'#161b22', border:'1px solid rgba(0,255,136,0.2)',
            color:'#e6edf3', padding:'10px', borderRadius:'6px', marginBottom:'20px',
            fontFamily:'monospace', outline:'none' }} />
        <button type="submit"
          style={{ width:'100%', background:'transparent', border:'1px solid rgba(0,255,136,0.35)',
            color:'#00ff88', padding:'10px', borderRadius:'6px', cursor:'pointer',
            fontFamily:'monospace', letterSpacing:'2px' }}>
          LOGIN →
        </button>
      </form>
    </div>
  )
}