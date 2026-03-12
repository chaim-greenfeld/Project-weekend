
import { useNavigate } from "react-router"
import { useState } from "react"

function ReportHandig() {
    const navigate = useNavigate()
    const [message, setMessage] = useState("")
    const [category, setCategory] = useState("")
    const [urgency, setUrgency] = useState("")

    const handlSubmit (e: any) => {
      e.preventDefault()
    }
    






  return (
    <div>
      welcome
      
    </div>
  )
}

export default ReportHandig
