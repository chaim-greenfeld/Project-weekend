type ButtonProps = {
    label: string
    onClick: (e?: any) => void
    variant?: 'primary' | 'secondary'
}

export default function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
    return (
        <button
            onClick={onClick}
            style={
                variant === 'secondary' ? { backgroundColor: 'blue' } : { backgroundColor: 'red' }
                }
            >
            {label}
        </button>
    )
}
