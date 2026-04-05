import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Routes, Route, Navigate,useNavigate } from 'react-router'; // Import React Router
import SignUpForm from './pages/SignUpForm';
import SignIn from './pages/SignIn';
import Homepage from './pages/Homepage';
import AllPets from './pages/AllPets';
function App() {
  const [user,setUser] = useState(null)
  const navigate = useNavigate()


  function loadLoggedInUser(){
    const token = localStorage.getItem('token')
    if(token){
      const userInfo =  JSON.parse(atob(token.split('.')[1])).payload;
      setUser(userInfo)

    }
  }

  useEffect(()=>{
    loadLoggedInUser()
  },[])

  function logout(){
    localStorage.removeItem('token')
    setUser(null)
    navigate('/')
  }

  return (
    <>
      <Navbar user={user} logout={logout}/>
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/sign-up' element={<SignUpForm />} />
        <Route path='/sign-in' element={<SignIn setUser={setUser} />} />
        <Route path='/pets' element={user ? < AllPets /> : <Navigate to='/sign-in'/>} />


      </Routes>

    </>
  )
}

export default App