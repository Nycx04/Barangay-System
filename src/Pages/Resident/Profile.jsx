import { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Field from '../../components/Field'
import { resident } from '../../data/mockData'

function Profile() {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(resident)
  const [saved, setSaved] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = (e) => { e.preventDefault(); setEditing(false); setSaved('Your profile was updated.') }

  return (
    <div className="page">
      <PageHeader title="My Profile" subtitle="View and update your personal information.">
        {!editing && <button className="btn" onClick={() => { setEditing(true); setSaved('') }}>Edit information</button>}
      </PageHeader>
      {saved && <div className="success">{saved}</div>}

      <form onSubmit={save} className="page">
        <div className="grid-2">
          <section className="card">
            <div className="card-head"><h2>Personal Information</h2></div>
            <div className="form-grid">
              <Field label="First name" value={form.firstName} onChange={set('firstName')} disabled={!editing} />
              <Field label="Middle name" value={form.middleName} onChange={set('middleName')} disabled={!editing} />
              <Field label="Last name" value={form.lastName} onChange={set('lastName')} disabled={!editing} />
              <Field label="Birthdate" type="date" value={form.birthdate} onChange={set('birthdate')} disabled={!editing} />
              <Field label="Sex" options={['Female', 'Male']} value={form.sex} onChange={set('sex')} disabled={!editing} />
              <Field label="Civil status" options={['Single', 'Married', 'Widowed', 'Separated']} value={form.civil} onChange={set('civil')} disabled={!editing} />
            </div>
          </section>

          <section className="card">
            <div className="card-head"><h2>Contact Details</h2></div>
            <div className="form-grid">
              <Field label="Email" type="email" value={form.email} onChange={set('email')} disabled={!editing} className="full" />
              <Field label="Contact number" value={form.contact} onChange={set('contact')} disabled={!editing} />
              <Field label="Purok" options={['Purok 1', 'Purok 2', 'Purok 3', 'Purok 4']} value={form.purok} onChange={set('purok')} disabled={!editing} />
              <Field label="Home address" value={form.address} onChange={set('address')} disabled={!editing} className="full" />
            </div>
          </section>
        </div>

        {editing && (
          <div className="form-actions" style={{ marginTop: 0 }}>
            <button type="button" className="btn outline" onClick={() => { setForm(resident); setEditing(false) }}>Cancel</button>
            <button type="submit" className="btn">Save changes</button>
          </div>
        )}
      </form>

      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>Household Information</h2></div>
          <div className="kv"><span>Household number</span><b>{resident.householdNo}</b></div>
          <div className="kv"><span>Household head</span><b>{resident.head}</b></div>
          {resident.members.map((m) => (
            <div className="kv" key={m.name}><span>{m.rel}</span><b>{m.name}</b></div>
          ))}
        </section>

        <section className="card">
          <div className="card-head"><h2>Change Password</h2></div>
          <form onSubmit={(e) => { e.preventDefault(); setSaved('Your password was changed.') }}>
            <div className="form-grid">
              <Field label="Current password" type="password" className="full" required />
              <Field label="New password" type="password" required />
              <Field label="Confirm new password" type="password" required />
            </div>
            <div className="form-actions"><button type="submit" className="btn">Update password</button></div>
          </form>
        </section>
      </div>
    </div>
  )
}

export default Profile
