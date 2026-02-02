import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import "../styles/login.css"

const Login = () => {
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const navigate=useNavigate();

  const handleSubmit=(e)=>{
    e.preventDefault();

    const storedEmail=localStorage.getItem("email");
    const storedPassword=localStorage.getItem("password");

    if(email === storedEmail && password===storedPassword){
      navigate("/account");
    }
    else{
      alert("Invalid credentials");
    }
  }

  const isFormValid=email&&password;

  return (
     <div className="login-container">

       <h1>Signin to your PopX account</h1>
       <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
       </p>

      <form className="form" onSubmit={handleSubmit}>
          <div className="inputs-container">

             <fieldset>
                 <legend>Email address<span>*</span></legend>
              <input 
                type="email" 
                name="email"
                placeholder="marry@gmail.com"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                required
              />
              </fieldset>

             
              <fieldset>
                <legend>Password<span>*</span></legend>
              <input 
                type="password" 
                name="password"
                placeholder="Marry Doe"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required
              />
              </fieldset>

               <button 
                  className="primary" 
                  type="submit"
                  disabled={!isFormValid}
                >
                  Login
                </button>
                <Link style={{textDecoration:"none",color:"gray"}} to="/signup">Create Account</Link>
          </div>
      </form>
      
    </div>
  )
}

export default Login