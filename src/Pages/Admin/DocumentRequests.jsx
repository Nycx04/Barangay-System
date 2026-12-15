import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import StatusBadge from '../../components/StatusBadge'
import { adminRequests } from '../../data/mockData'

const statuses = ['All', 'Pending', 'Approved', 'Ready for Pickup', 'Completed', 'Rejected']
const types = ['All', 'Barangay Clearance', 'Certificate of Residency', 'Certificate of Indigency', 'Barangay ID']

function DocumentRequests() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [type, setType] = useState('All')
  const [selected, setSelected] = useState(null)

  const list = adminRequests.filter((r) =>
    (r.ref + r.resident).toLowerCase().includes(query.toLowerCase()) &&
    (status === 'All' || r.status === status) &&
    (type === 'All' || r.type === type)
  )

  return (
    <div className="page">
      <PageHeader title="Document Requests" subtitle="All document requests submitted by residents." />

      <div className="toolbar">
        <input className="search" placeholder="Search by reference or resident" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="search" value={status} onChange={(e) => setStatus(e.target.value)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
        <select className="search" value={type} onChange={(e) => setType(e.target.value)}>{types.map((s) => <option key={s}>{s}</option>)}</select>
      </div>

      <div className="split">
        <section className="card">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Reference</th><th>Resident</th><th>Document</th><th>Date</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.ref} className={selected?.ref === r.ref ? 'sel' : ''}>
                    <td><b>{r.ref}</b></td>
                    <td>{r.resident}</td>
                    <td>{r.type}</td>
                    <td>{r.date}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td><button className="btn outline sm" onClick={() => setSelected(r)}>Details</button></td>
                  </tr>
                ))}
                {list.length === 0 && <tr><td colSpan="6" className="sub">No matching requests.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <div className="card-head"><h2>Request Details</h2></div>
          {selected ? (
            <>
              <div className="kv"><span>Reference</span><b>{selected.ref}</b></div>
              <div className="kv"><span>Resident</span><b>{selected.resident}</b></div>
              <div className="kv"><span>Document</span><b>{selected.type}</b></div>
              <div className="kv"><span>Purpose</span><b>{selected.purpose}</b></div>
              <div className="kv"><span>Date requested</span><b>{selected.date}</b></div>
              <div className="kv"><span>Status</span><b>{selected.status}</b></div>
              {selected.reason && <div className="notice" style={{ marginTop: 12 }}><b>Rejection reason:</b> {selected.reason}</div>}
              <div className="card-head" style={{ marginTop: 16 }}><h2>History</h2></div>
              <div className="kv"><span>{selected.date}</span><b>Submitted</b></div>
              {selected.status !== 'Pending' && <div className="kv"><span>Processed</span><b>{selected.status}</b></div>}
            </>
          ) : (
            <p className="sub">Select a request to see the resident information and request details.</p>
          )}
        </section>
      </div>
    </div>
  )
}

export default DocumentRequests
