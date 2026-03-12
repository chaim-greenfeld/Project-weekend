
import { useNavigate } from "react-router";
import Button from "../components/ui/button";

function Admin() {
  const navigate = useNavigate()

  const reportHandig = () => {
    navigate("/reportHandig");
  };
  const reportCsv = () => {
    navigate("/reportCsv");
  };
  const myReports = () => {
    navigate("/myReports");
  };
  const createAcount = () => {
    navigate("/createAcount");
  };
  const allAgents = () => {
    navigate("/allAgents");
  };
  const allReports = () => {
    navigate("/allReports");
  };

  return (
    <div>
      <Button label='aaa' onClick={reportHandig}/>
      <Button label="bbb" onClick={reportCsv}/>
      <Button label="cc" onClick={myReports} />
      <Button label="dd" onClick={createAcount}/>
      <Button label="ee" onClick={allAgents}/>
      <Button label="ff" onClick={allReports}/>

    </div>
  )
}

export default Admin
