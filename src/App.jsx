import React, { useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import EmailVerify from './pages/EmailVerify'
import Home from './pages/Home'
import Login from './pages/Login'
import ResetPassword from './pages/ResetPassword'
import { ToastContainer } from 'react-toastify'
import { AppContext } from './context/AppContext'

const Loader = () => (
  <div className="fixed inset-0 bg-white bg-opacity-50 flex justify-center items-center z-50">
    <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const App = () => {
  const { isLoading } = useContext(AppContext);

  return (
    <div>
      <ToastContainer />
      {isLoading && <Loader />}  {/* loader show hoga jab isLoading true ho */}
      
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/email-verify' element={<EmailVerify/>} />
        <Route path='/reset-password' element={<ResetPassword/>} />
      </Routes>
    </div>
  )
}

export default App
