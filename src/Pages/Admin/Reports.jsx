import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import { monthlyRequests, complaintsByCategory, populationByPurok } from '../../data/mockData'

function Reports() {
  const [period, setPeriod] = useState('Monthly')
  const maxReq = Math.max(...monthlyRequests.map((m) => m.value))
  const maxCmp = Math.max(...complaintsByCategory.map((c) => c.value))
  const resolved = 29
  const unresolved = 13
  const total = resolved + unresolved
  const residents = populationByPurok.reduce((s, p) => s + p.residents, 0)

  return (
    <div className="page">
      <PageHeader title="Reports and Analytics" subtitle="Statistics on residents, requests, and complaints.">
        <select className="search" style={{ minWidth: 150 }} value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option>Monthly</option><option>Yearly</option>
        </select>
        <button className="btn" onClick={() => window.print()}>Print report</button>
      </PageHeader>

      <div className="grid-4">
        <StatCard value={residents.toLocaleString()} label="Registered residents" />
        <StatCard value={monthlyRequests.reduce((s, m) => s + m.value, 0)} label="Document requests (6 months)" />
        <StatCard value={total} label="Complaints received" />
        <StatCard value={`${Math.round((resolved / total) * 100)}%`} label="Complaints resolved" />
      </div>

      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>{period} Document Requests</h2></div>
          <div className="vbars">
            {monthlyRequests.map((m) => (
              <div className="vbar" key={m.label}>
                {m.value}
                <i style={{ height: `${(m.value / maxReq) * 80}%` }} />
                {m.label}
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="card-head"><h2>Complaints by Category</h2></div>
          {complaintsByCategory.map((c) => (
            <div className="hbar" key={c.label}>
              <span>{c.label}</span>
              <div className="track"><i style={{ width: `${(c.value / maxCmp) * 100}%` }} /></div>
              <b>{c.value}</b>
            </div>
          ))}
          <div className="card-head" style={{ marginTop: 22 }}><h2>Resolved vs Unresolved</h2></div>
          <div className="hbar"><span>Resolved</span><div className="track"><i style={{ width: `${(resolved / total) * 100}%` }} /></div><b>{resolved}</b></div>
          <div className="hbar"><span>Unresolved</span><div className="track"><i className="warn" style={{ width: `${(unresolved / total) * 100}%` }} /></div><b>{unresolved}</b></div>
        </section>
      </div>

      <section className="card">
        <div className="card-head"><h2>Population Statistics by Purok</h2></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Purok</th><th>Residents</th><th>Households</th></tr></thead>
            <tbody>
              {populationByPurok.map((p) => (
                <tr key={p.purok}><td><b>{p.purok}</b></td><td>{p.residents}</td><td>{p.households}</td></tr>
              ))}
              <tr><td><b>Total</b></td><td><b>{residents}</b></td><td><b>{populationByPurok.reduce((s, p) => s + p.households, 0)}</b></td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default Reports
