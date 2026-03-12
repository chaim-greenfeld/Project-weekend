
import Button from "../components/ui/button";
import { useNavigate } from "react-router";


function AgentDashboardPage() {
    const navigate = useNavigate()
    const reportHandig=()=>{
    navigate('/reportHandig')
  }
  const reportCsv=()=>{
    navigate('/reportCsv')
  }
  const myReports=()=>{
    navigate('/myReports')
  }

    return (
      <>
      <Button label="a" onClick={reportHandig}/>
      <Button label="b" onClick={reportCsv}/>
      <Button label="c" onClick={myReports}/>
      </>
    )
}

export default AgentDashboardPage
