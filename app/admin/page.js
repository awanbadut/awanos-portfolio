'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AdminPage() {
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState({ title:'', description:'', status:'dev', tech_stack:'' })
  const [editId, setEditId] = useState(null)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
    loadProjects()
  }, [])

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) router.push('/admin/login')
  }

  async function loadProjects() {
    const res = await fetch('/api/projects')
    setProjects(await res.json())
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const payload = {
      ...form,
      tech_stack: form.tech_stack.split(',').map(s => s.trim())
    }
    if (editId) {
      await fetch(`/api/projects/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      setEditId(null)
    } else {
      await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
    }
    setForm({ title:'', description:'', status:'dev', tech_stack:'' })
    loadProjects()
  }

  async function handleDelete(id) {
    if (!confirm('Hapus project ini?')) return
    await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    loadProjects()
  }

  function handleEdit(p) {
    setEditId(p.id)
    setForm({ title: p.title, description: p.description,
      status: p.status, tech_stack: (p.tech_stack || []).join(', ') })
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  const inputStyle = {
    width:'100%', background:'#161b22', border:'1px solid rgba(0,255,136,0.2)',
    color:'#e6edf3', padding:'9px 12px', borderRadius:'6px', marginBottom:'10px',
    fontFamily:'monospace', fontSize:'12px', outline:'none'
  }

  return (
    <div style={{ background:'#0a0c10', minHeight:'100vh', color:'#c9d1d9',
      fontFamily:'monospace', padding:'30px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'30px' }}>
        <h1 style={{ color:'#00ff88', letterSpacing:'4px' }}>AWANOS — ADMIN</h1>
        <button onClick={handleLogout} style={{ background:'transparent',
          border:'1px solid rgba(255,95,87,0.4)', color:'#ff5f57',
          padding:'6px 16px', borderRadius:'5px', cursor:'pointer', fontFamily:'monospace' }}>
          LOGOUT
        </button>
      </div>

      {/* FORM */}
      <div style={{ border:'1px solid rgba(0,255,136,0.15)', borderRadius:'10px',
        padding:'24px', marginBottom:'30px', background:'#0d1117' }}>
        <h3 style={{ color:'#4a9eff', letterSpacing:'2px', marginBottom:'16px', fontSize:'11px' }}>
          {editId ? '✏️ EDIT PROJECT' : '➕ TAMBAH PROJECT'}
        </h3>
        <form onSubmit={handleSubmit}>
          <input style={inputStyle} placeholder="Title" value={form.title}
            onChange={e => setForm({...form, title: e.target.value})} required />
          <textarea style={{...inputStyle, minHeight:'80px', resize:'vertical'}}
            placeholder="Description" value={form.description}
            onChange={e => setForm({...form, description: e.target.value})} />
          <select style={inputStyle} value={form.status}
            onChange={e => setForm({...form, status: e.target.value})}>
            <option value="deployed">DEPLOYED</option>
            <option value="running">RUNNING</option>
            <option value="dev">IN DEV</option>
          </select>
          <input style={inputStyle} placeholder="Tech Stack (pisah koma: Docker, Nginx)"
            value={form.tech_stack}
            onChange={e => setForm({...form, tech_stack: e.target.value})} />
          <div style={{ display:'flex', gap:'10px' }}>
            <button type="submit" style={{ background:'transparent',
              border:'1px solid rgba(0,255,136,0.35)', color:'#00ff88',
              padding:'9px 22px', borderRadius:'6px', cursor:'pointer',
              fontFamily:'monospace', letterSpacing:'2px' }}>
              {editId ? 'UPDATE' : 'SUBMIT'}
            </button>
            {editId && (
              <button type="button" onClick={() => { setEditId(null); setForm({ title:'', description:'', status:'dev', tech_stack:'' }) }}
                style={{ background:'transparent', border:'1px solid rgba(255,255,255,0.15)',
                  color:'#6b7280', padding:'9px 22px', borderRadius:'6px', cursor:'pointer', fontFamily:'monospace' }}>
                CANCEL
              </button>
            )}
          </div>
        </form>
      </div>

      {/* TABLE */}
      <div style={{ border:'1px solid rgba(0,255,136,0.15)', borderRadius:'10px',
        padding:'24px', background:'#0d1117' }}>
        <h3 style={{ color:'#4a9eff', letterSpacing:'2px', marginBottom:'16px', fontSize:'11px' }}>
          📋 PROJECT LIST ({projects.length})
        </h3>
        {projects.map(p => (
          <div key={p.id} style={{ display:'flex', justifyContent:'space-between',
            alignItems:'center', padding:'12px', marginBottom:'8px',
            border:'1px solid rgba(0,255,136,0.08)', borderRadius:'7px',
            background:'rgba(0,255,136,0.015)' }}>
            <div>
              <span style={{ color:'#e6edf3', fontSize:'12px' }}>{p.title}</span>
              <span style={{ marginLeft:'12px', fontSize:'9px', padding:'2px 8px', borderRadius:'3px',
                background: p.status === 'deployed' ? 'rgba(0,255,136,0.1)' : p.status === 'running' ? 'rgba(74,158,255,0.1)' : 'rgba(254,188,46,0.1)',
                color: p.status === 'deployed' ? '#00ff88' : p.status === 'running' ? '#4a9eff' : '#febc2e' }}>
                {p.status.toUpperCase()}
              </span>
            </div>
            <div style={{ display:'flex', gap:'8px' }}>
              <button onClick={() => handleEdit(p)}
                style={{ background:'transparent', border:'1px solid rgba(74,158,255,0.35)',
                  color:'#4a9eff', padding:'4px 12px', borderRadius:'4px',
                  cursor:'pointer', fontFamily:'monospace', fontSize:'10px' }}>
                EDIT
              </button>
              <button onClick={() => handleDelete(p.id)}
                style={{ background:'transparent', border:'1px solid rgba(255,95,87,0.35)',
                  color:'#ff5f57', padding:'4px 12px', borderRadius:'4px',
                  cursor:'pointer', fontFamily:'monospace', fontSize:'10px' }}>
                DELETE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}