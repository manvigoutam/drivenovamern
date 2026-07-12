import {useEffect,useState} from "react"
import Title from "../../components/owner/Title"
import { apiRequest } from "../../utils/api"
const ManageBookings=()=>{
    const[bookings,setBookings]=useState([])
    const[error,setError]=useState("")
    const fetchOwnerBookings=async()=>{
        try{
            const data=await apiRequest("/bookings/owner")
            setBookings(data.bookings || [])
        }catch(error){
            setError(error.message)
        }
    }
    const updateStatus=async(id,status)=>{
        try{
            const data=await apiRequest(`/bookings/${id}/status`,{
                method:"PATCH",
                body:JSON.stringify({status})
            })
            setBookings(bookings.map(booking=>booking._id===id ? data.booking : booking))
        }catch(error){
            setError(error.message)
        }
    }
    useEffect(()=>{
        fetchOwnerBookings()
    },[])
    return(
        <>
        <div className="bg-dark text-white text-center py-3">Manage Bookings Details</div>
        <div className="container mt-5">
            <Title title="Manage Bookings" subtitle="Trrack all customer bookings,approve or cancel request and manange booking status"/>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="mt-2">
                <table className="table">
                    <thead>
                        <tr>
                            <th>car</th>
                            <th>Date Range</th>
                            <th>Total</th>
                            <th>Paymnet</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                       {
                        bookings.map((booking)=>(
                        <tr key={booking._id}>
                            <td>
                                <img src={booking.car?.image} alt="" className="image-car-dashboard" />
                                <div>
                                    <p>{booking.car?.brand}</p>
                                </div>
                            </td>
                            <td>
                                {booking.pickupDate} to {booking.returnDate}
                            </td>
                            <td>
                                {booking.price || booking.totalPrice}
                            </td>
                            <td>
                                <span className={booking.paymentStatus==="paid" ? "bg-success-subtle text-success-emphasis px-2 py-1 rounded" : "bg-primary-subtle text-primary-emphasis px-2 py-1 rounded"}>
                                    {booking.paymentMethod || booking.payment || "cash"} - {booking.paymentStatus || "pending"}
                                </span>
                            </td>
                            <td>
                                <select className="form-select" value={booking.status} onChange={e=>updateStatus(booking._id,e.target.value)}>
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="cancelled">Cancelled</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </td>
                        </tr>
                       ))
                       }
                    </tbody>
                </table>
                {bookings.length===0 && !error && <p className="text-muted">No bookings yet.</p>}
            </div>

        </div>
        </>
        
    )
}
export default ManageBookings
