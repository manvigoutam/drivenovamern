
import { useEffect,useState } from "react"
import Title from "../../components/owner/Title"
import {MdDelete} from "react-icons/md"
import { apiRequest } from "../../utils/api"
const ManageBookings=()=>{
    const[cars,setCars]=useState([])
    const[error,setError]=useState("")
    const fetchOwnercars=async()=>{
        try{
            const data=await apiRequest("/cars/mine")
            setCars(data.cars || [])
        }catch(error){
            setError(error.message)
        }
    }
    const deleteCar=async(id)=>{
        try{
            await apiRequest(`/cars/${id}`,{method:"DELETE"})
            setCars(cars.filter(car=>car._id!==id))
        }catch(error){
            setError(error.message)
        }
    }
    const toggleAvailability=async(car)=>{
        try{
            const data=await apiRequest(`/cars/${car._id}/availability`,{
                method:"PATCH",
                body:JSON.stringify({isAvailable:!car.isAvailable})
            })
            setCars(cars.map(item=>item._id===car._id ? data.car : item))
        }catch(error){
            setError(error.message)
        }
    }
    useEffect(()=>{
        fetchOwnercars()
    },[])
    return(
        <>
        <div className="bg-dark text-white text-center py-3">manage Car Details</div>
        <div className="container mt-5">
            <Title title="Manage Cars" subtitle="view all listed cars,update their details or remove them from the booking platform"/>
            {error && <div className="alert alert-danger">{error}</div>}
       <div className="mt-2">
        <table className="table">
            <thead>
                <tr>
                    <th>car
                    </th>
                    <th>category</th>
                    <th>price</th>
                    <th>status</th>
                    <th>action</th>
                </tr>
            </thead>
            <tbody>
                {
                    cars.map((car,index)=>(
                        <tr key={index}>
                            <td>
                                <img src={car.image} alt="" className="image-car-dashboard" />
                                <div>
                                    <p>{car.brand}</p>
                                </div>
                            </td>
                            <td>
                                {car.category}
                            </td>
                            <td>
                                {
                                    car.priceperDay
                                }
                            </td>
                            <td>
                                <button className={`btn btn-sm ${car.isAvailable ? "btn-success" : "btn-secondary"}`} onClick={()=>toggleAvailability(car)}>
                                    {car.isAvailable ? "Available" : "Unavailable"}
                                </button>
                            </td>
                            <td>
                                <MdDelete style={{cursor:"pointer",color:"red"}} onClick={()=>deleteCar(car._id)}/>
                            </td>
                        </tr>

                    ))
                }
                
            </tbody>
        </table>
        {cars.length===0 && !error && <p className="text-muted">No cars added yet.</p>}

       </div>
        </div>
        </>
       
    )
}
export default ManageBookings
