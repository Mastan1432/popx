import "../styles/account.css"
import profile from "../assets/internImage.png"
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
const Account= () => {
  const name=localStorage.getItem("Name");
  const email=localStorage.getItem("email");

  const navigate=useNavigate();

  const [profileImage, setProfileImage] = useState(profile);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  // manual clicking for image input
  const handleImageClick = () => {
    fileInputRef.current.click();
  };

   const handleImageChange = (e) => {
    // select 1st image from list of files
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = () => {
      localStorage.setItem("profileImage", reader.result);
      setProfileImage(reader.result);
    };
    
  };

  const logout=()=>{
    localStorage.clear();
    navigate("/");
    
  }

  return (
    <div className='account-container'>
      <div className='heading'>
        <h1>Account Settings</h1>
         <button onClick={logout}>
                  Logout
                </button>
      </div>

      <div className='profile'>
        <div className='image' onClick={handleImageClick}>
          <img src={profileImage}/>
           <span className="camera-icon">📷</span>
           <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageChange}
            hidden
          />
        </div>

        <div className='details'>
          <h1>{name}</h1>
          <h1 className="email">{email}</h1>
        </div>
      </div>

      <div className='description'>
        <p>Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
        Magna Aliquyam Erat.</p>
      </div>
    </div>
  )
}

export default Account;