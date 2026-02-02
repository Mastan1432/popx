import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import MobileContainer from './components/MobileContainer'
import Welcome from './pages/Welcome'
import CreateAcount from './pages/Signup'
import Login from './pages/Login'
import AccountSettings from './pages/Account'
import Signup from './pages/Signup'
import Account from './pages/Account'

function App() {

  return (
    <BrowserRouter>

      <MobileContainer>

        <Routes>

          <Route path='/' element={<Welcome/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/account' element={<Account/>}/>

        </Routes>
        
      </MobileContainer>

    </BrowserRouter>
  )
}

export default App
