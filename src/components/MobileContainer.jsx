import React from 'react'
import "../styles/global.css"


const MobileContainer = ({children}) => {
  return (
    <div className='app-wrapper'>
        <div className='mobile-container'>
            {children}
        </div>
    </div>
  )
}

export default MobileContainer