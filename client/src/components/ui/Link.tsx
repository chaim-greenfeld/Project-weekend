import { Link } from "react-router"


type LinkProps = {
    label: string
    to: string

}

export function LinkType ({label, to}: LinkProps) {
    return (
        <Link to={to}>{label}</Link>
    )
}
