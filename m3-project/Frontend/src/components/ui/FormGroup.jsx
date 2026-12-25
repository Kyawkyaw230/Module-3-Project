function FormGroup({ label, type = 'text', value, onChange, placeholder, name, required = true }) {
  const inputId = name || label.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <label htmlFor={inputId} className="mb-4 flex flex-col gap-2 text-sm font-medium text-slate-800">
      {label}
      <input
        id={inputId}
        name={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={type === 'number' ? 0 : undefined}
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
      />
    </label>
  )
}

export default FormGroup
