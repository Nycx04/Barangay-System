import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import StatusBadge from '../../components/StatusBadge'
import { announcements } from '../../data/mockData'

const filters = ['All', 'Emergencies', 'Events', 'Programs', 'General Notices']

function Announcements() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(announcements[0].id)
  const list = announcements.filter((a) => filter === 'All' || a.category === filter)
  const events = announcements.filter((a) => a.category === 'Events')

  return (
    <div className="page">
      <PageHeader title="Announcements" subtitle="News, events, programs, and emergency notices from the barangay." />
      <div className="tabs">
        {filters.map((f) => (
          <button key={f} className={filter === f ? 'tab on' : 'tab'} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="split">
        <div className="page">
          {list.map((a) => (
            <section className="card" key={a.id} style={a.category === 'Emergencies' ? { borderColor: '#D9A6A0', background: '#FDF5F3' } : undefined}>
              <div className="card-head">
                <h2>{a.title}</h2>
                <StatusBadge status={a.category} />
              </div>
              <p className="sub">{a.date}</p>
              {open === a.id && <p style={{ marginTop: 10 }}>{a.body}</p>}
              <button className="btn outline sm" style={{ marginTop: 12 }} onClick={() => setOpen(open === a.id ? null : a.id)}>
                {open === a.id ? 'Hide details' : 'View details'}
              </button>
            </section>
          ))}
          {list.length === 0 && <section className="card sub">No announcements in this category.</section>}
        </div>

        <section className="card">
          <div className="card-head"><h2>Upcoming Events</h2></div>
          {events.map((e) => (
            <div className="row" key={e.id}>
              <div className="grow"><b>{e.title}</b><span className="sub">{e.date}</span></div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

export default Announcements
