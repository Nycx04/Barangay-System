import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import StatusBadge from '../../components/StatusBadge'
import { residentRequests } from '../../data/mockData'

const filters = ['All', 'Pending', 'Approved', 'Ready for Pickup', 'Completed', 'Rejected']

function Timeline({ status }) {
  const steps = status === 'Rejected' ? ['Submitted', 'Rejected'] : ['Submitted', 'Approved', 'Ready for Pickup', 'Completed']
  const idx = status === 'Pending' ? 0 : steps.indexOf(status)
  return (
    <ul className="steps">
      {steps.map((s, i) => (
        <li key={s} className={i <= idx ? (status === 'Rejected' && i === idx ? 'bad' : 'done') : ''}>{s}</li>
      ))}
    </ul>
  )
}

function MyRequests() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(residentRequests[0])
  const list = residentRequests.filter((r) => filter === 'All' || r.status === filter)

  return (
    <div className="page">
      <PageHeader title="Request Tracking" subtitle="Follow the status of every document you requested." />
      <div className="tabs">
        {filters.map((f) => (
          <button key={f} className={filter === f ? 'tab on' : 'tab'} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="split">
        <section className="card">
          <div className="card-head"><h2>Request History</h2></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Reference</th><th>Document</th><th>Date</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.ref} className={selected?.ref === r.ref ? 'sel' : ''}>
                    <td><b>{r.ref}</b></td>
                    <td>{r.type}<div className="sub">{r.purpose}</div></td>
                    <td>{r.date}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td><button className="btn outline sm" onClick={() => setSelected(r)}>View</button></td>
                  </tr>
                ))}
                {list.length === 0 && <tr><td colSpan="5" className="sub">No requests with this status.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>

        {selected && (
          <section className="card">
            <div className="card-head"><h2>{selected.ref}</h2><StatusBadge status={selected.status} /></div>
            <Timeline status={selected.status} />
            <div style={{ marginTop: 16 }}>
              <div className="kv"><span>Document</span><b>{selected.type}</b></div>
              <div className="kv"><span>Purpose</span><b>{selected.purpose}</b></div>
              <div className="kv"><span>Date requested</span><b>{selected.date}</b></div>
              <div className="kv"><span>Preferred pickup</span><b>{selected.pickup}</b></div>
            </div>
            {selected.status === 'Rejected' && (
              <div className="notice" style={{ marginTop: 14 }}><b>Reason for rejection:</b> {selected.reason}</div>
            )}
            {selected.status === 'Ready for Pickup' && (
              <div className="success" style={{ marginTop: 14 }}>Your document is ready. Please claim it at the Barangay Hall.</div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}

export default MyRequests
