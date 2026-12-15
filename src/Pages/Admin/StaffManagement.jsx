import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Field from '../../components/Field'
import StatusBadge from '../../components/StatusBadge'
import { staffList } from '../../data/mockData'

const roles = ['Administrator', 'Secretary', 'Staff']

function StaffManagement() {
  const [staff, setStaff] = useState(staffList)
  const [adding, setAdding] = useState(false)
  const [viewing, setViewing] = useState(null)

  const setRole = (id, role) => setStaff(staff.map((s) => (s.id === id ? { ...s, role } : s)))
  const toggle = (id) => setStaff(staff.map((s) => (s.id === id ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s)))
  const add = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    setStaff([...staff, { id: Date.now(), status: 'Active', name: d.name, email: d.email, role: d.role }])
    setAdding(false)
  }

  return (
    <div className="page">
      <PageHeader title="Staff Management" subtitle="Manage barangay staff accounts and roles.">
        <button className="btn" onClick={() => setAdding(true)}>Add staff account</button>
      </PageHeader>

      {adding && (
        <section className="card">
          <div className="card-head"><h2>New Staff Account</h2></div>
          <form onSubmit={add}>
            <div className="form-grid">
              <Field name="name" label="Full name" required />
              <Field name="email" label="Email" type="email" required />
              <Field name="role" label="Role" options={roles} defaultValue="Staff" />
              <Field name="password" label="Temporary password" type="password" required />
            </div>
            <div className="form-actions">
              <button type="button" className="btn outline" onClick={() => setAdding(false)}>Cancel</button>
              <button type="submit" className="btn">Create account</button>
            </div>
          </form>
        </section>
      )}

      <div className="split">
        <section className="card">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {staff.map((s) => (
                  <tr key={s.id} className={viewing?.id === s.id ? 'sel' : ''}>
                    <td><b>{s.name}</b><div className="sub">{s.email}</div></td>
                    <td>
                      <select className="search" style={{ minHeight: 36, padding: '4px 8px' }} value={s.role} onChange={(e) => setRole(s.id, e.target.value)} aria-label={`Role for ${s.name}`}>
                        {roles.map((r) => <option key={r}>{r}</option>)}
                      </select>
                    </td>
                    <td><StatusBadge status={s.status} /></td>
                    <td>
                      <div className="actions">
                        <button className="btn outline sm" onClick={() => setViewing(s)}>View</button>
                        <button className="btn danger sm" onClick={() => toggle(s.id)}>{s.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <div className="card-head"><h2>Account Details</h2></div>
          {viewing ? (
            <>
              <div className="kv"><span>Name</span><b>{viewing.name}</b></div>
              <div className="kv"><span>Email</span><b>{viewing.email}</b></div>
              <div className="kv"><span>Role</span><b>{staff.find((s) => s.id === viewing.id)?.role}</b></div>
              <div className="kv"><span>Status</span><b>{staff.find((s) => s.id === viewing.id)?.status}</b></div>
            </>
          ) : (
            <p className="sub">Select "View" on a staff account to see its details.</p>
          )}
        </section>
      </div>
    </div>
  )
}

export default StaffManagement
