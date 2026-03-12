

import { useEffect } from "react"
import { LinkType } from "../components/ui/Link"

import { useNavigate } from "react-router"

function HomePage() {
    const navigate = useNavigate()
    useEffect (() => {
        navigate('/')
    },[])
    return (
        <>
        <div>Welcome</div>
        <div>
            <LinkType to={'/login'} label="login" /> <br />
            <LinkType to={'/auth/me'} label="me" />      <br />
            <LinkType to={'/reports'} label="reports" />      <br />
            <LinkType to={'/reports/csv'} label="reports/csv" />      <br />
            <LinkType to={'/admin/users'} label="admin" />      <br />
        </div>
        </>
    )
}

export default HomePage
