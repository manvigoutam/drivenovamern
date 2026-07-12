import { Navigate, Routes, Route } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import Home from './pages/home'
import Cardetails from './pages/cardetails'
import Cars from './pages/cars'
import Mybookings from './pages/mybookings'
import Navbar from './components/navbar'
import Footer from './components/footer'
import OwnerNavbar from './components/owner/OwnerNavbar'
import Dashboard from './pages/owner/Dashboard'
import AddCar from './pages/owner/AddCar'
import ManageCars from './pages/owner/ManageCars'
import ManageBookings from './pages/owner/ManageBookings'
import Login from './pages/login'
import { getStoredUser, getToken } from './utils/api'

const OwnerRoute = ({ children }) => {
  const user = getStoredUser()
  if (!getToken()) return <Navigate to="/login" replace />
  if (user?.role !== "owner") return <Navigate to="/cars" replace />
  return (
    <>
      <OwnerNavbar />
      {children}
    </>
  )
}

const UserRoute = ({ children }) => {
  const user = getStoredUser()
  if (!getToken()) return <Navigate to="/login" replace />
  if (user?.role === "owner") return <Navigate to="/owner/dashboard" replace />
  return children
}

const GuestRoute = ({ children }) => {
  const user = getStoredUser()
  if (user?.role === "owner") return <Navigate to="/owner/dashboard" replace />
  if (user) return <Navigate to="/cars" replace />
  return children
}

const App=()=>{
  const isOwnerPath=useLocation().pathname.startsWith("/owner")
  return(
    <div>
      {!isOwnerPath && <Navbar/>}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/car-detail/:id' element={<Cardetails/>}/>
        <Route path='/cars' element={<Cars/>}/>
        <Route path='/mybookings' element={<UserRoute><Mybookings/></UserRoute>}/>
        <Route path='/my-bookings' element={<UserRoute><Mybookings/></UserRoute>}/>
        <Route path='/owner/dashboard' element={<OwnerRoute><Dashboard/></OwnerRoute>} />
        <Route path='/owner/addcar' element={<OwnerRoute><AddCar/></OwnerRoute>} />
        <Route path='/owner/managecar' element={<OwnerRoute><ManageCars/></OwnerRoute>} />
        <Route path='/owner/managebookings' element={<OwnerRoute><ManageBookings/></OwnerRoute>} />
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/reset-password" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isOwnerPath && <Footer/>}
    </div>
  )
}  
export default App
