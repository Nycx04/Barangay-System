import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Field from '../../components/Field'
import StatusBadge from '../../components/StatusBadge'
import { adminRequests } from '../../data/mockData'

const tabs = ['Pending', 'Approved', 'Ready for Pickup', 'Completed', 'Rejected']

function DocumentApproval() {
  const [requests, setRequests] = useState(adminRequests)
  const [tab, setTab] = useState('Pending')
  const [selectedRef, setSelectedRef] = useState('REQ-0145')
  const [rejecting, setRejecting] = useState(false)
  const [reason, setReason] = useState('')

  const list = requests.filter((r) => r.status === tab)
  const selected = requests.find((r) => r.ref === selectedRef)

  const update = (status, extra = {}) => {
    setRequests(requests.map((r) => (r.ref === selectedRef ? { ...r, status, ...extra } : r)))
    setRejecting(false)
    setReason('')
    setTab(status)
  }

  return (
    <div className="page">
      <PageHeader title="Document Approval" subtitle="Review requests, then move them through to completion." />
      <div className="tabs">
        {tabs.map((t) => (
          <button key={t} className={tab === t ? 'tab on' : 'tab'} onClick={() => setTab(t)}>
            {t} ({requests.filter((r) => r.status === t).length})
          </button>
        ))}
      </div>

      <div className="split">
        <section className="card">
          <div className="card-head"><h2>{tab} requests</h2></div>
          {list.map((r) => (
            <div className="row" key={r.ref}>
              <div className="grow"><b>{r.type}</b><span className="sub">{r.ref} · {r.resident} · {r.date}</span></div>
              <button className="btn outline sm" onClick={() => { setSelectedRef(r.ref); setRejecting(false) }}>Review</button>
            </div>
          ))}
          {list.length === 0 && <p className="sub">Nothing here right now.</p>}
        </section>

        <section className="card">
          <div className="card-head"><h2>Review</h2>{selected && <StatusBadge status={selected.status} />}</div>
          {selected ? (
            <>
              <div className="kv"><span>Reference</span><b>{selected.ref}</b></div>
              <div className="kv"><span>Resident</span><b>{selected.resident}</b></div>
              <div className="kv"><span>Document</span><b>{selected.type}</b></div>
              <div className="kv"><span>Purpose</span><b>{selected.purpose}</b></div>
              {selected.reason && <div className="notice" style={{ marginTop: 12 }}><b>Rejection reason:</b> {selected.reason}</div>}

              {rejecting && (
                <div style={{ marginTop: 14 }}>
                  <Field label="Reason for rejection" textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Explain what the resident needs to fix" />
                </div>
              )}

              <div className="form-actions" style={{ justifyContent: 'flex-start' }}>
                {selected.status === 'Pending' && !rejecting && (
                  <>
                    <button className="btn" onClick={() => update('Approved')}>Approve</button>
                    <button className="btn danger" onClick={() => setRejecting(true)}>Reject</button>
                  </>
                )}
                {selected.status === 'Pending' && rejecting && (
                  <>
                    <button className="btn danger" onClick={() => update('Rejected', { reason: reason || 'No reason provided.' })}>Confirm rejection</button>
                    <button className="btn outline" onClick={() => setRejecting(false)}>Cancel</button>
                  </>
                )}
                {selected.status === 'Approved' && <button className="btn" onClick={() => update('Ready for Pickup')}>Mark as Ready for Pickup</button>}
                {selected.status === 'Ready for Pickup' && <button className="btn" onClick={() => update('Completed')}>Mark as Completed (released)</button>}
              </div>
            </>
          ) : (
            <p className="sub">Select a request to review.</p>
          )}
        </section>
      </div>
    </div>
  )
}

export default DocumentApproval
