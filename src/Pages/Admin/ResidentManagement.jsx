import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Field from '../../components/Field'
import StatusBadge from '../../components/StatusBadge'
import { adminResidents, resident } from '../../data/mockData'

function ResidentManagement() {
  const [residents, setResidents] = useState(adminResidents)
  const [query, setQuery] = useState('')
  const [viewing, setViewing] = useState(null)
  const [form, setForm] = useState(null) // null | 'add' | resident object

  const list = residents.filter((r) => (r.name + r.id).toLowerCase().includes(query.toLowerCase()))
  const toggle = (id) => setResidents(residents.map((r) => (r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r)))

  const save = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    if (form === 'add') {
      setResidents([{ id: `BRG-2026-${String(residents.length + 200).padStart(5, '0')}`, status: 'Active', ...d }, ...residents])
    } else {
      setResidents(residents.map((r) => (r.id === form.id ? { ...r, ...d } : r)))
    }
    setForm(null)
  }

  return (
    <div className="page">
      <PageHeader title="Resident Management" subtitle="Browse, add, and update resident records.">
        <button className="btn" onClick={() => setForm('add')}>Add resident</button>
      </PageHeader>

      {form && (
        <section className="card">
          <div className="card-head"><h2>{form === 'add' ? 'Add New Resident' : `Edit ${form.name}`}</h2></div>
          <form onSubmit={save} key={form === 'add' ? 'add' : form.id}>
            <div className="form-grid">
              <Field name="name" label="Full name" defaultValue={form === 'add' ? '' : form.name} required />
              <Field name="contact" label="Contact number" defaultValue={form === 'add' ? '' : form.contact} required />
              <Field name="purok" label="Purok" options={['Purok 1', 'Purok 2', 'Purok 3', 'Purok 4']} defaultValue={form === 'add' ? 'Purok 1' : form.purok} />
              <Field name="household" label="Household number" defaultValue={form === 'add' ? '' : form.household} required />
            </div>
            <div className="form-actions">
              <button type="button" className="btn outline" onClick={() => setForm(null)}>Cancel</button>
              <button type="submit" className="btn">Save resident</button>
            </div>
          </form>
        </section>
      )}

      <div className="split">
        <section className="card">
          <div className="toolbar" style={{ marginBottom: 14 }}>
            <input className="search" placeholder="Search by name or ID" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Name</th><th>Purok</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.id} className={viewing?.id === r.id ? 'sel' : ''}>
                    <td>{r.id}</td>
                    <td><b>{r.name}</b><div className="sub">{r.household}</div></td>
                    <td>{r.purok}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td>
                      <div className="actions">
                        <button className="btn outline sm" onClick={() => setViewing(r)}>View</button>
                        <button className="btn outline sm" onClick={() => setForm(r)}>Edit</button>
                        <button className="btn danger sm" onClick={() => toggle(r.id)}>{r.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {list.length === 0 && <tr><td colSpan="5" className="sub">No residents found.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <div className="card-head"><h2>Resident Profile</h2></div>
          {viewing ? (
            <>
              <div className="profile" style={{ marginBottom: 12 }}>
                <div className="av">{viewing.name[0]}</div>
                <div><b style={{ fontSize: 16 }}>{viewing.name}</b><div className="sub">{viewing.id}</div></div>
              </div>
              <div className="kv"><span>Purok</span><b>{viewing.purok}</b></div>
              <div className="kv"><span>Contact</span><b>{viewing.contact}</b></div>
              <div className="kv"><span>Status</span><b>{viewing.status}</b></div>
              <div className="kv"><span>Household</span><b>{viewing.household}</b></div>
              <div className="card-head" style={{ marginTop: 16 }}><h2>Household Members (sample)</h2></div>
              {resident.members.map((m) => <div className="kv" key={m.name}><span>{m.rel}</span><b>{m.name}</b></div>)}
            </>
          ) : (
            <p className="sub">Select "View" on a resident to see their profile and household.</p>
          )}
        </section>
      </div>
    </div>
  )
}

export default ResidentManagement
