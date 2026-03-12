import { Routes, Route } from               'react-router'
import './App.css'
import LoginForm from './pages/LoginForm'
import CreateNewUser from './pages/create-new-user'
import Admin from './pages/Admin'
import AgentDashboardPage from './pages/AgentDashboardPage'
import HomePage from './pages/Home-Page'

function App() {

  return (
    <>
    
    
      <Routes >
        <Route path='/' element={<LoginForm />}/>
        <Route path='*' element={<HomePage/>}/>
        <Route path='/adminPage' element={<Admin />}/>
        <Route path='/agentPage' element={<AgentDashboardPage />}/>
        <Route path='/reportHandig' element={<AgentDashboardPage />}/>
        <Route path='/reportCsv' element={<AgentDashboardPage />}/>
        <Route path='/myReports' element={<AgentDashboardPage />}/>
        <Route path='/createAcount' element={<AgentDashboardPage />}/>
        <Route path='/allAgents' element={<AgentDashboardPage />}/>
        <Route path='/allReports' element={<AgentDashboardPage />}/>

      </Routes>
    </>
  )
}

export default App
