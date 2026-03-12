import type { ChangeEvent } from "react"

type InputProps = {
    type: "text" | 'number'
    id: string
    name: string
    placeholder: string
    value: string
    onChange: (e:ChangeEvent<HTMLInputElement>) => void
    required: boolean
}

export function Input(props: InputProps) {
  return (
    <input
        style={{
            padding: 12
        }}
        type={props.type}
        id={props.id}
        name={props.name}
        placeholder={props.placeholder}
        value={props.value}
        onChange={props.onChange}
        required={props.required}
    />
  )
}