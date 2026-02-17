import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Navbar = () => {

  const [theme, settheme] = useContext(ThemeDataContext)

  return (
    <div className='navbar'>
      <h1>Navbar</h1>
      {theme}
      <button onClick={()=>{
        if(theme === 'light'){
            settheme('dark') 
        }else{
            settheme('light')
        }
      }}>
        Change Theme
      </button>
    </div>
  )
}

export default Navbar
