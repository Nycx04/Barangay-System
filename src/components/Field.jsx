// One reusable form field: text input, select (pass options) or textarea (pass textarea)
export default function Field({ label, type = 'text', options, textarea, className = '', ...rest }) {
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      {options ? (
        <select {...rest}>{options.map((o) => <option key={o}>{o}</option>)}</select>
      ) : textarea ? (
        <textarea rows={4} {...rest} />
      ) : (
        <input type={type} {...rest} />
      )}
    </label>
  )
}
