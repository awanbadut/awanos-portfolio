import { supabaseAdmin } from '@/lib/supabase-admin'
import { NextResponse } from 'next/server'

export async function PUT(req, { params }) {
  const body = await req.json()
  const { error } = await supabaseAdmin
    .from('projects').update(body).eq('id', params.id)
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json({ success: true })
}

export async function DELETE(_, { params }) {
  const { error } = await supabaseAdmin
    .from('projects').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error }, { status: 500 })
  return NextResponse.json({ success: true })
}
