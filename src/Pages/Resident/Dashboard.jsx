import { useNavigate, Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import { resident, residentRequests, appointments, announcements, notifications } from '../../data/mockData'

const services = [
  { label: 'Barangay Clearance', abbr: 'BC' },
  { label: 'Certificate of Residency', abbr: 'CR' },
  { label: 'Certificate of Indigency', abbr: 'CI' },
  { label: 'Barangay ID', abbr: 'ID' },
  { label: 'File a Complaint', abbr: 'FC', to: '/complaints' },
  { label: 'Announcements', abbr: 'AN', to: '/announcements' },
]

function Dashboard() {
  const navigate = useNavigate()
  const open = residentRequests.filter((r) => ['Pending', 'Approved', 'Ready for Pickup'].includes(r.status))
  const unread = notifications.filter((n) => n.unread).length

  const goTo = (s) => (s.to ? navigate(s.to) : navigate('/request-document', { state: { type: s.label } }))

  return (
    <div className="page">
      <PageHeader title="Dashboard" subtitle="Welcome back, CordotoPogi. Here is a summary of your barangay account.">
        <Link to="/request-document" className="btn">New Document Request</Link>
      </PageHeader>

      <section className="card profile">
        <div className="av">JD</div>
        <div className="grow" style={{ minWidth: 220 }}>
          <b style={{ fontSize: 18 }}>{resident.firstName} {resident.lastName}</b>
          <div className="sub">Resident ID {resident.id}</div>
          <span className="tag">Verified</span><span className="tag">Active resident</span>
        </div>
        <div className="facts">
          <div><span>Household</span><b>{resident.householdNo}</b></div>
          <div><span>Purok</span><b>{resident.purok}</b></div>
          <div><span>Contact</span><b>{resident.contact}</b></div>
        </div>
      </section>

      <div className="grid-4">
        <StatCard value={open.length} label="Open document requests" />
        <StatCard value={residentRequests.filter((r) => r.status === 'Ready for Pickup').length} label="Ready for pickup" />
        <StatCard value={appointments.length} label="Upcoming appointments" />
        <StatCard value={unread} label="Unread notifications" />
      </div>

      <section className="card">
        <div className="card-head"><h2>Barangay Services</h2></div>
        <div className="tiles">
          {services.map((s) => (
            <button key={s.label} className="tile" onClick={() => goTo(s)}>
              <span className="ic">{s.abbr}</span>{s.label}
            </button>
          ))}
        </div>
      </section>

      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>Pending Document Requests</h2><Link to="/my-requests">View all</Link></div>
          {open.map((r) => (
            <div className="row" key={r.ref}>
              <div className="grow"><b>{r.type}</b><span className="sub">{r.ref} · {r.date}</span></div>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </section>

        <section className="card">
          <div className="card-head"><h2>Upcoming Appointments</h2></div>
          {appointments.map((a) => (
            <div className="row" key={a.title}>
              <div className="date"><span>Dec</span><b>{a.day}</b></div>
              <div className="grow"><b>{a.title}</b><span className="sub">{a.info}</span></div>
            </div>
          ))}
        </section>
      </div>

      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>Recent Announcements</h2><Link to="/announcements">View all</Link></div>
          {announcements.slice(0, 3).map((a) => (
            <div className="row" key={a.id}>
              <div className="grow"><b>{a.title}</b><span className="sub">{a.date}</span></div>
              <StatusBadge status={a.category} />
            </div>
          ))}
        </section>

        <section className="card">
          <div className="card-head"><h2>Recent Notifications</h2></div>
          {notifications.map((n) => (
            <div className="row" key={n.id}>
              <span className={n.unread ? 'dot' : 'dot read'} />
              <div className="grow"><b>{n.text}</b><span className="sub">{n.info}</span></div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

export default Dashboard
