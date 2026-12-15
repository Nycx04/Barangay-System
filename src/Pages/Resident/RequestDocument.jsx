import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import Field from '../../components/Field'

const docs = [
  { name: 'Barangay Clearance', abbr: 'BC', fee: '₱50', desc: 'For employment, travel, and general use.' },
  { name: 'Certificate of Residency', abbr: 'CR', fee: '₱30', desc: 'Proof that you live in the barangay.' },
  { name: 'Certificate of Indigency', abbr: 'CI', fee: 'Free', desc: 'For aid, scholarships, and medical help.' },
  { name: 'Barangay ID', abbr: 'ID', fee: '₱100', desc: 'Official barangay identification card.' },
]
const purposes = ['Employment', 'School enrollment', 'Travel', 'Medical assistance', 'Legal matters', 'Others']

function RequestDocument() {
  const location = useLocation()
  const navigate = useNavigate()
  const [type, setType] = useState(location.state?.type || docs[0].name)
  const [purpose, setPurpose] = useState(purposes[0])
  const [submitted, setSubmitted] = useState(false)
  const selected = docs.find((d) => d.name === type)

  if (submitted) {
    return (
      <div className="page">
        <PageHeader title="Request Submitted" />
        <section className="card" style={{ maxWidth: 560 }}>
          <div className="success">Your request was submitted. Reference number: <b>REQ-0143</b></div>
          <p className="sub" style={{ margin: '14px 0' }}>You can follow its progress under Request Tracking. We will notify you once it is reviewed.</p>
          <div className="form-actions" style={{ justifyContent: 'flex-start' }}>
            <button className="btn" onClick={() => navigate('/my-requests')}>Track my requests</button>
            <button className="btn outline" onClick={() => setSubmitted(false)}>Make another request</button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      <PageHeader title="Document Request" subtitle="Choose a document and fill out the request form." />

      <section className="card">
        <div className="card-head"><h2>1. Select a document</h2></div>
        <div className="tiles four">
          {docs.map((d) => (
            <button key={d.name} type="button" className={type === d.name ? 'tile on' : 'tile'} onClick={() => setType(d.name)}>
              <span className="ic">{d.abbr}</span>
              {d.name}
              <small>{d.desc}</small>
              <small>Fee: {d.fee}</small>
            </button>
          ))}
        </div>
      </section>

      <form className="split" onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
        <section className="card">
          <div className="card-head"><h2>2. Request form</h2></div>
          <div className="form-grid">
            <Field label="Document type" options={docs.map((d) => d.name)} value={type} onChange={(e) => setType(e.target.value)} />
            <Field label="Purpose" options={purposes} value={purpose} onChange={(e) => setPurpose(e.target.value)} />
            {purpose === 'Others' && <Field label="Please specify" className="full" placeholder="State your purpose" required />}
            <Field label="Number of copies" type="number" min="1" defaultValue="1" />
            <Field label="Preferred pickup date" type="date" required />
            <Field label="Additional notes (optional)" textarea className="full" placeholder="Anything the barangay staff should know" />
          </div>
          <div className="form-actions"><button type="submit" className="btn">Submit request</button></div>
        </section>

        <section className="card">
          <div className="card-head"><h2>Summary</h2></div>
          <div className="kv"><span>Document</span><b>{selected.name}</b></div>
          <div className="kv"><span>Purpose</span><b>{purpose}</b></div>
          <div className="kv"><span>Fee (sample)</span><b>{selected.fee}</b></div>
          <div className="muted-box" style={{ marginTop: 14 }}>
            <p className="sub">Bring a valid ID when you pick up your document. Pay the fee at the Treasurer's window.</p>
          </div>
        </section>
      </form>
    </div>
  )
}

export default RequestDocument
