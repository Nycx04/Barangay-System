import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Field from '../../components/Field'
import StatusBadge from '../../components/StatusBadge'
import { residentComplaints } from '../../data/mockData'

const steps = ['Pending', 'Under Review', 'In Progress', 'Resolved']
const categories = ['Noise', 'Disputes', 'Garbage', 'Public safety', 'Others']

function Complaints() {
  const [tab, setTab] = useState('list')
  const [sent, setSent] = useState(false)

  return (
    <div className="page">
      <PageHeader title="Complaints" subtitle="Submit a complaint and track what the barangay is doing about it." />
      <div className="tabs">
        <button className={tab === 'list' ? 'tab on' : 'tab'} onClick={() => setTab('list')}>My Complaints</button>
        <button className={tab === 'new' ? 'tab on' : 'tab'} onClick={() => { setTab('new'); setSent(false) }}>Submit a Complaint</button>
      </div>

      {tab === 'new' ? (
        <section className="card" style={{ maxWidth: 760 }}>
          <div className="card-head"><h2>New Complaint</h2></div>
          {sent ? (
            <>
              <div className="success">Your complaint was submitted. Reference number: <b>CMP-035</b></div>
              <div className="form-actions" style={{ justifyContent: 'flex-start' }}>
                <button className="btn" onClick={() => setTab('list')}>View my complaints</button>
              </div>
            </>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
              <div className="form-grid">
                <Field label="Category" options={categories} />
                <Field label="Date of incident" type="date" required />
                <Field label="Location of incident" className="full" placeholder="Street, purok, or landmark" required />
                <Field label="Description" textarea className="full" placeholder="Describe what happened" required />
              </div>
              <div className="form-actions"><button type="submit" className="btn">Submit complaint</button></div>
            </form>
          )}
        </section>
      ) : (
        <div className="page">
          {residentComplaints.map((c) => {
            const idx = steps.indexOf(c.status)
            return (
              <section className="card" key={c.id}>
                <div className="card-head">
                  <h2>{c.id} · {c.category}</h2>
                  <StatusBadge status={c.status} />
                </div>
                <p>{c.desc}</p>
                <p className="sub" style={{ margin: '6px 0 14px' }}>{c.date} · {c.location}</p>
                <ul className="steps">
                  {steps.map((s, i) => <li key={s} className={i <= idx ? 'done' : ''}>{s}</li>)}
                </ul>
                <div className="muted-box" style={{ marginTop: 14 }}>
                  <b>Update from barangay staff</b>
                  <p className="sub">{c.update}</p>
                </div>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Complaints
