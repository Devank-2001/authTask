import { useState } from 'react'
import Login from '../components/Login'
import Register from '../components/Register'

const AuthPage = () => {
  const [toggle, setToggle] = useState(true)
  return toggle ? <Login setToggle={setToggle} /> : <Register setToggle={setToggle} />
}

export default AuthPage