import React from 'react'
import Dashboard from "./pages/Dashboard"
import { Routes,Route } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Signin from './pages/SignIn'
function App() {
  return (
    <div>
     <Routes>
     <Route path='/' element={<SignUp/>}/>
     <Route path='/Home' element={<Dashboard/>}/>
     <Route path='/Login' element={<Signin/>}/>
     <Route path='/signup' element={<SignUp/>}/>
     </Routes>
    </div>
  )
}

export default App