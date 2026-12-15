import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import { adminResidents, adminComplaints, activities } from '../../data/mockData'

const modules = [
  { label: 'Residents', to: '/admin/residents', abbr: 'RS' },
  { label: 'Document Requests', to: '/admin/requests', abbr: 'DR' },
  { label: 'Document Approval', to: '/admin/approvals', abbr: 'DA' },
  { label: 'Complaints', to: '/admin/complaints', abbr: 'CM' },
  { label: 'Announcements', to: '/admin/announcements', abbr: 'AN' },
  { label: 'Reports', to: '/admin/reports', abbr: 'RP' },
  { label: 'Staff', to: '/admin/staff', abbr: 'ST' },
]

function AdminDashboard() {
  return (
    <div className="page">
      <PageHeader title="Admin Dashboard" subtitle="An overview of barangay activity." />

      <div className="grid-4">
        <StatCard value="1,248" label="Registered residents" />
        <StatCard value="18" label="Pending document requests" />
        <StatCard value="42" label="Complaints received" />
        <StatCard value="7" label="Pending appointments" />
      </div>

      <section className="card">
        <div className="card-head"><h2>Quick Access</h2></div>
        <div className="tiles" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
          {modules.map((m) => (
            <Link key={m.to} to={m.to} className="tile"><span className="ic">{m.abbr}</span>{m.label}</Link>
          ))}
        </div>
      </section>

      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>Recent Resident Registrations</h2><Link to="/admin/residents">View all</Link></div>
          {adminResidents.slice(0, 4).map((r) => (
            <div className="row" key={r.id}>
              <div className="grow"><b>{r.name}</b><span className="sub">{r.id} · {r.purok}</span></div>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </section>

        <section className="card">
          <div className="card-head"><h2>Recent Complaints</h2><Link to="/admin/complaints">View all</Link></div>
          {adminComplaints.slice(0, 4).map((c) => (
            <div className="row" key={c.id}>
              <div className="grow"><b>{c.id} · {c.category}</b><span className="sub">{c.resident} · {c.date}</span></div>
              <StatusBadge status={c.status} />
            </div>
          ))}
        </section>
      </div>

      <section className="card">
        <div className="card-head"><h2>Recent System Activities</h2></div>
        {activities.map((a) => (
          <div className="row" key={a}><span className="dot" /><div className="grow">{a}</div></div>
        ))}
      </section>
    </div>
  )
}

export default AdminDashboard
