'use client'
import { useState } from 'react'
import { LockKeyhole, ShieldCheck } from 'lucide-react'

export default function AdminLogin() {
const [error, setError] = useState('')
const [busy, setBusy] = useState(false)
async function submit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault(); setBusy(true); setError('')
  const password = new FormData(event.currentTarget).get('password')
  try {
  const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ password }) })
  const result = await response.json()
  if (!response.ok) throw new Error(result.error)
  location.reload()
  } catch (e) { setError(e instanceof Error ? e.message : 'Unable to sign in.') }
  finally { setBusy(false) }
  }
  return (
    <main className="grid min-h-screen place-items-center bg-[#f6f7fb] px-4 py-8 text-slate-900">
      <section className="w-full max-w-md rounded-xl border border-slate-200 bg-black p-6 shadow-xl sm:p-8">
        <img src="/images/gm-logo2.webp" alt="Galvia Motors" className="mx-auto mb-6 h-full max-w-full object-contain" />
        <span className="mx-auto grid size-11 place-items-center rounded-lg bg-rose-50 text-rose-800"><LockKeyhole size={20} /></span>
        <h1 className="mt-4 text-white text-center text-xl font-bold tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-center text-sm text-slate-100">Enter your administrator password to continue.</p>
        <form onSubmit={submit} className="mt-6 grid gap-4">
          <label className="grid gap-1.5 text-xs font-semibold text-slate-100">Password
            <input autoFocus required type="password" name="password" placeholder="Your password" className="h-11 rounded-md border border-slate-200 px-3 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-rose-700 focus:ring-2 focus:ring-rose-800/10" />
          </label>
          {error && <span role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">{error}</span>}
          <button className="inline-flex h-11 items-center justify-center rounded-md bg-[#a30c34] px-4 text-sm font-semibold text-white transition hover:bg-[#850b2b] disabled:cursor-wait disabled:opacity-60" disabled={busy}>{busy ? 'Signing in…' : 'Sign in securely'}</button>
        </form>
        <small className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-slate-200"><ShieldCheck size={13} /> Protected dealership portal</small>
      </section>
    </main>
  );
}