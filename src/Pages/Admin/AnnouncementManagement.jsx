import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Field from '../../components/Field'
import StatusBadge from '../../components/StatusBadge'
import { announcements } from '../../data/mockData'

const categories = ['Events', 'Programs', 'Emergencies', 'General Notices']
const empty = { title: '', category: 'Events', date: '', body: '' }

function AnnouncementManagement() {
  const [items, setItems] = useState(announcements)
  const [form, setForm] = useState(empty)
  const [editingId, setEditingId] = useState(null)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const publish = (e) => {
    e.preventDefault()
    if (editingId) setItems(items.map((a) => (a.id === editingId ? { ...a, ...form } : a)))
    else setItems([{ id: Date.now(), ...form }, ...items])
    setForm(empty)
    setEditingId(null)
  }

  return (
    <div className="page">
      <PageHeader title="Announcement Management" subtitle="Create, edit, publish, and remove announcements." />

      <div className="split">
        <section className="card">
          <div className="card-head"><h2>Published Announcements</h2></div>
          {items.map((a) => (
            <div className="row" key={a.id}>
              <div className="grow"><b>{a.title}</b><span className="sub">{a.date || 'No date'}</span></div>
              <StatusBadge status={a.category} />
              <div className="actions">
                <button className="btn outline sm" onClick={() => { setEditingId(a.id); setForm({ title: a.title, category: a.category, date: '', body: a.body }) }}>Edit</button>
                <button className="btn danger sm" onClick={() => setItems(items.filter((x) => x.id !== a.id))}>Delete</button>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="sub">No announcements yet.</p>}
        </section>

        <section className="card">
          <div className="card-head"><h2>{editingId ? 'Edit Announcement' : 'New Announcement'}</h2></div>
          <form onSubmit={publish}>
            <div className="form-grid">
              <Field label="Title" className="full" value={form.title} onChange={set('title')} required />
              <Field label="Category" options={categories} value={form.category} onChange={set('category')} />
              <Field label="Publication date" type="date" value={form.date} onChange={set('date')} required />
              <Field label="Description" textarea className="full" value={form.body} onChange={set('body')} required />
            </div>
            <div className="form-actions">
              {editingId && <button type="button" className="btn outline" onClick={() => { setEditingId(null); setForm(empty) }}>Cancel</button>}
              <button type="submit" className="btn">{editingId ? 'Save changes' : 'Publish'}</button>
            </div>
          </form>
        </section>
      </div>
    </div>
  )
}

export default AnnouncementManagement
