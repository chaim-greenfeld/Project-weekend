import type { ChangeEvent } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

type TextField= {
    id: string,
    label: string,
    type?: "text" | 'number'
    name: string
    placeholder: string
    value: string
    onChange: (e:ChangeEvent<HTMLInputElement>) => void
    required: boolean

}

export default function TextField({id, label, type = 'text', name, placeholder,value,onChange,required}:TextField) {
  return (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start'
    }}>
        <Label id={id} label={label}/>
        <Input
            type={type}
            id={id}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
        />

    </div>
  )
}
