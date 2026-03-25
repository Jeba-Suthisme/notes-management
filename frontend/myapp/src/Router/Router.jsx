import React from 'react'
import Main from '../Main/Main'
import Login from '../Login/Login'
import Signup from '../Signup/Signup'
import { Routes,Route } from 'react-router-dom'




const Router = () => {
  return (
  <>
 
  <Routes>
    <Route path ='/' element={<Login/>}/>
      <Route path="/login" element={<Login />} />
     <Route path ='/main' element={<Main/>}/>
     <Route path='/signup' element={<Signup/>}/>
  </Routes>
  </>
  )
}

export default Router