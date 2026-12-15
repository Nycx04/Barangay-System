import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Field from '../../components/Field'
import StatusBadge from '../../components/StatusBadge'
import { adminComplaints, staffList } from '../../data/mockData'

const categories = ['Noise', 'Disputes', 'Garbage', 'Public safety', 'Others']
const statuses = ['Pending', 'Under Review', 'In Progress', 'Resolved']

function ComplaintManagement() {
  const [complaints, setComplaints] = useState(adminComplaints)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedId, setSelectedId] = useState(complaints[0].id)
  const [saved, setSaved] = useState(false)

  const list = complaints.filter((c) =>
    (c.id + c.resident + c.category).toLowerCase().includes(query.toLowerCase()) &&
    (filter === 'All' || c.status === filter)
  )
  const selected = complaints.find((c) => c.id === selectedId)
  const change = (k) => (e) => { setSaved(false); setComplaints(complaints.map((c) => (c.id === selectedId ? { ...c, [k]: e.target.value } : c))) }

  return (
    <div className="page">
      <PageHeader title="Complaint Management" subtitle="Review, assign, and update resident complaints." />
      <div className="toolbar">
        <input className="search" placeholder="Search complaints" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="search" value={filter} onChange={(e) => setFilter(e.target.value)}>
          {['All', ...statuses].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="split">
        <section className="card">
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Resident</th><th>Category</th><th>Assigned to</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.id} className={selectedId === c.id ? 'sel' : ''}>
                    <td><b>{c.id}</b><div className="sub">{c.date}</div></td>
                    <td>{c.resident}</td>
                    <td>{c.category}</td>
                    <td>{c.assigned}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td><button className="btn outline sm" onClick={() => { setSelectedId(c.id); setSaved(false) }}>Open</button></td>
                  </tr>
                ))}
                {list.length === 0 && <tr><td colSpan="6" className="sub">No complaints found.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        {selected && (
          <section className="card">
            <div className="card-head"><h2>{selected.id}</h2><StatusBadge status={selected.status} /></div>
            <p>{selected.desc}</p>
            <p className="sub" style={{ margin: '6px 0 14px' }}>{selected.resident} · {selected.date} · {selected.location}</p>
            <div className="form-grid">
              <Field label="Category" options={categories} value={selected.category} onChange={change('category')} />
              <Field label="Status" options={statuses} value={selected.status} onChange={change('status')} />
              <Field label="Assign to" className="full" options={['Unassigned', ...staffList.map((s) => s.name)]} value={selected.assigned} onChange={change('assigned')} />
              <Field label="Feedback to resident" textarea className="full" value={selected.feedback} onChange={change('feedback')} placeholder="Write an update the resident will see" />
            </div>
            {saved && <div className="success" style={{ marginTop: 12 }}>Update sent to the resident.</div>}
            <div className="form-actions"><button className="btn" onClick={() => setSaved(true)}>Save and notify resident</button></div>
          </section>
        )}
      </div>
    </div>
  )
}

export default ComplaintManagement
