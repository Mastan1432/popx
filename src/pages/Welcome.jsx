import React from 'react'
import { useNavigate } from 'react-router-dom'
import "../styles/welcome.css"

const Welcome = () => {
    const navigate=useNavigate();

    const handleCreateAccount=()=>{
        navigate("/signup");
    }

    const handleLogin=()=>{
        navigate("/login");
    }


  return (
   <div className='welcome-container'>
   <h1>Welcome to Popx</h1>
   
   <div className='welcome-description'><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p></div>

   <button className='primary' onClick={handleCreateAccount}>Create Account</button>

   <button className='secondary' onClick={handleLogin}>Already Registered? Login</button>
   </div>
    
  )
}

export default Welcome