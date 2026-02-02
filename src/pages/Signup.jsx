import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/signup.css"
const Signup = () => {
  const navigate = useNavigate();

  const[formData,setFormData]=useState({
    name:"",
    phoneNumber:"",
    email:"",
    password:"",
    companyName:"",
    agency:""
  });


  const handleChange=(e)=>{
    const{name,value}=e.target;

    setFormData((prev)=>(
      {...prev,[name]:value}
    ));
  }


  const handleSubmit=(e)=>{
    e.preventDefault();

    localStorage.setItem("Name",formData.name);
    localStorage.setItem("email",formData.email);

    setFormData({
      name:"",
      phoneNumber:"",
      email:"",
      password:"",
      companyName:"",
      agency:""
    });

    navigate("/account");
  }



  const isFormValid =
  formData.name &&
  formData.phoneNumber &&
  formData.email &&
  formData.password &&
  formData.agency;


  return (
    <div className="signup-container">

       <h1>Create your PopX account</h1>

      <form className="form" onSubmit={handleSubmit}>
          <div className="inputs-container">

             <fieldset>
                  <legend>Full Name<span>*</span></legend>
                  <input
                    type="text"
                    placeholder="Marry Doe"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </fieldset>

                <fieldset>
                <legend>Phone number<span>*</span></legend>
              <input 
                type="text" 
                name="phoneNumber"
                placeholder="9876543210"
                value={formData.phoneNumber} 
                onChange={handleChange}
                required
              />
              </fieldset>
             

             <fieldset>
                 <legend>Email address<span>*</span></legend>
              <input 
                type="email" 
                name="email"
                placeholder="marry@gmail.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              </fieldset>

             
              <fieldset>
                <legend>Password<span>*</span></legend>
              <input 
                type="password" 
                name="password"
                placeholder="Marry Doe"
                value={formData.password}
                onChange={handleChange}
                required
              />
              </fieldset>

             <fieldset>
                <legend>Company name</legend>
              <input 
                type="text" 
                name="companyName"
                placeholder="Marry Doe"
                value={formData.companyName}
                onChange={handleChange}
                required
              />
              </fieldset>


              <label>Are you an Agency?<span>*</span></label>
              <div className="radio-group">
                <label>
                  <input 
                    type="radio" 
                    value="yes"
                    name="agency"
                    checked={formData.agency === "yes"}
                    onChange={handleChange}
                  /> {" "}
                  Yes
                </label>
                <label>
                  <input 
                    type="radio" 
                    value="no" 
                    name="agency" 
                    checked={formData.agency === "no"}
                    onChange={handleChange}
                  />{" "}
                   No
                  </label>
              </div>
          </div>

          <button 
            className="primary" 
            type="submit"
            disabled={!isFormValid}
          >
            Create Account
          </button>
          <Link style={{textDecoration:"none",color:"gray"}} to="/login">Already Have Account</Link>
      </form>
    </div>
  );
};

export default Signup;
