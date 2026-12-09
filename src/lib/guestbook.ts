/**
 * Guestbook storage for the notebook on the desk.
 *
 * Shared mode: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (in a .env.local file locally, and in your
 * host's environment settings when deployed). Every visitor then reads and writes the same entries.
 * Run supabase/guestbook.sql once in the Supabase SQL editor to create the table and its rules.
 *
 * Until those are set, entries are kept in the visitor's own browser so the notebook still works.
 */
export interface Entry {
  id: string
  name: string
  message: string
  created_at: string
}

export const MAX_NAME = 40
export const MAX_MESSAGE = 280

const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const isShared = Boolean(URL && KEY)

const LOCAL_KEY = 'guestbook-entries'
const headers = () => ({ apikey: KEY!, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' })

function readLocal(): Entry[] {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) ?? '[]') } catch { return [] }
}

export async function listEntries(): Promise<Entry[]> {
  if (!isShared) return readLocal()
  const res = await fetch(`${URL}/rest/v1/guestbook?select=id,name,message,created_at&order=created_at.desc&limit=60`, { headers: headers() })
  if (!res.ok) throw new Error(`Couldn't load entries (${res.status})`)
  const rows: Entry[] = await res.json()
  return rows.map(r => ({ ...r, id: String(r.id) }))
}

export async function addEntry(name: string, message: string): Promise<Entry> {
  const clean = { name: name.trim().slice(0, MAX_NAME), message: message.trim().slice(0, MAX_MESSAGE) }
  if (!clean.message) throw new Error('Write something first!')
  if (!isShared) {
    const entry: Entry = { id: String(Date.now()), ...clean, created_at: new Date().toISOString() }
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify([entry, ...readLocal()].slice(0, 60))) } catch { /* storage full or blocked */ }
    return entry
  }
  const res = await fetch(`${URL}/rest/v1/guestbook`, {
    method: 'POST',
    headers: { ...headers(), Prefer: 'return=representation' },
    body: JSON.stringify(clean),
  })
  if (!res.ok) throw new Error(`Couldn't save your entry (${res.status})`)
  const [row] = await res.json()
  return { ...row, id: String(row.id) }
}
