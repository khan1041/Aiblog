

import './App.css'
import Footer from './Page/Footer'
import Login from './Authentication/Login'

import {  Route, Routes, useLocation } from 'react-router-dom'

import Details from './Page/Details'
import Dashboard from './dashboard/Dashboard'
import HomePage from './Page/HomePage'
import NotFound from './Page/NotFound'
function App() {

   const location = useLocation();
   const dasbord= location.pathname === '/';

   const token=localStorage.getItem("token")
console.log(token)
  return (
    <>

   <div>

   </div>
 <Routes>

             <Route path="/login" element={<Login/> }/>
             <Route path="/" element={<HomePage/> }/>

            <Route path="/dashboard" element={token?<Dashboard/>:<NotFound/> }/>
            <Route path="/*" element={<NotFound/> }/>

           <Route path="/Details/:id" element={<Details/> }/>

  </Routes>
   {dasbord?<Footer/>:""}

    </>
  )
}

export default App
