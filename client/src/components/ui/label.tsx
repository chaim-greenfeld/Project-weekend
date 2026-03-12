type LabelProps = {
    id: string
    label: string
}

export function Label({id, label}: LabelProps) {
  return (
    <label htmlFor={id}>{label}</label>
  )
}
