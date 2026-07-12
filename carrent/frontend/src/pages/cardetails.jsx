import { useEffect,useState } from "react"
import { useNavigate,useParams } from "react-router-dom"
import { FaIndianRupeeSign } from "react-icons/fa6"
import { apiRequest, getToken } from "../utils/api"

const loadRazorpayCheckout = () => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true)
            return
        }

        const script = document.createElement("script")
        script.src = "https://checkout.razorpay.com/v1/checkout.js"
        script.onload = () => resolve(true)
        script.onerror = () => resolve(false)
        document.body.appendChild(script)
    })
}

const Cardetails=()=>{
    const{id}=useParams()
    const[car,setCar]=useState({})
    const[pickupDate,setPickupDate]=useState("")
    const[returnDate,setReturnDate]=useState("")
    const[paymentMethod,setPaymentMethod]=useState("cash")
    const[isBooking,setIsBooking]=useState(false)
    const[message,setMessage]=useState("")
    const[error,setError]=useState("")
    const navigate=useNavigate()
    useEffect(()=>{
        const loadCar=async()=>{
            try{
                const data=await apiRequest(`/cars/${id}`)
                setCar(data.car)
            }catch(error){
                setError(error.message)
            }
        }
        loadCar()
      },[id])

    const calculateTotal = () => {
        const pickup = new Date(pickupDate)
        const drop = new Date(returnDate)
        if (!pickupDate || !returnDate || drop <= pickup) return null
        const days = Math.ceil((drop - pickup) / (1000 * 60 * 60 * 24))
        return days * Number(car.priceperDay || 0)
    }

    const createBooking = async (paymentData = {}) => {
        await apiRequest("/bookings",{
            method:"POST",
            body:JSON.stringify({
                carId:id,
                pickupDate,
                returnDate,
                paymentMethod,
                paymentOrderId:paymentData.orderId,
                paymentId:paymentData.paymentId,
                paymentSignature:paymentData.paymentSignature
            })
        })
        setMessage("Booking created successfully")
        setPickupDate("")
        setReturnDate("")
        const data=await apiRequest(`/cars/${id}`)
        setCar(data.car)
    }

    const handleBooking=async(e)=>{
        e.preventDefault()
        setError("")
        setMessage("")

        if(!getToken()){
            navigate("/login")
            return
        }
        if(!car.isAvailable){
            setError("This car is currently unavailable")
            return
        }
        if(!calculateTotal()){
            setError("Please choose a valid pickup and return date")
            return
        }

        try{
            setIsBooking(true)
            if(paymentMethod==="cash"){
                await createBooking()
                return
            }

            const orderData=await apiRequest("/payments/order",{
                method:"POST",
                body:JSON.stringify({carId:id,pickupDate,returnDate})
            })

            if(orderData.demo){
                await apiRequest("/payments/verify",{
                    method:"POST",
                    body:JSON.stringify({demo:true})
                })
                await createBooking({
                    orderId:orderData.order.id,
                    paymentId:`demo_payment_${Date.now()}`,
                    paymentSignature:"demo_signature"
                })
                setMessage("Demo online payment successful. Booking created.")
                return
            }

            const isLoaded=await loadRazorpayCheckout()
            if(!isLoaded){
                setError("Razorpay checkout could not load")
                return
            }

            const checkoutOptions={
                key:orderData.key,
                amount:orderData.order.amount,
                currency:orderData.order.currency,
                name:"DriveNova",
                description:`Booking for ${car.brand}`,
                order_id:orderData.order.id,
                handler:async(response)=>{
                    await apiRequest("/payments/verify",{
                        method:"POST",
                        body:JSON.stringify(response)
                    })
                    await createBooking({
                        orderId:response.razorpay_order_id,
                        paymentId:response.razorpay_payment_id,
                        paymentSignature:response.razorpay_signature
                    })
                }
            }

            new window.Razorpay(checkoutOptions).open()
        }catch(error){
            setError(error.message)
        }finally{
            setIsBooking(false)
        }
    }
    const previewTotal=calculateTotal()
    return(
        <div className="container">
            <div className="my-3">
                <button onClick={()=>navigate(-1)} className="btn btn-dark">back to all cars</button>
            </div>
            <div className="my-3">
                <div className="row">
                    <div className="col-lg-6">
                        <img
                            src={car.image || "/car1.jpg"}
                            alt={car.brand || "Car"}
                            className="img-fluid"
                            onError={(e)=>{e.currentTarget.src="/car1.jpg"}}
                        />
                        <table className="table table-dark">
                            <thead>
                                <tr>
                                    <th colSpan={2}>car details</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>brand</td>
                                    <td>{car.brand}</td>
                                </tr>
                                <tr>
                                    <td>category</td>
                                    <td>{car.category}</td>
                                </tr>
                                <tr>
                                    <td>seating capacity</td>
                                    <td>{car.seating_capacity}</td>
                                </tr>
                                <tr>
                                    <td>fuel type</td>
                                    <td>{car.fuel_type}</td>
                                </tr>
                                <tr>
                                    <td>transmission</td>
                                    <td>{car.transmission}</td>
                                </tr>
                                <tr>
                                    <td>location</td>
                                    <td>{car.location}</td>
                                </tr>
                                <tr>
                                    <td>
                                        description
                                    </td>
                                    <td>{car.description}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="col-lg-6">
                        <form onSubmit={handleBooking}>
                            <div className="my-3">
                                <p><FaIndianRupeeSign className="text-success"/>{car.priceperDay}/perday</p>
                            </div>
                            {!car.isAvailable && <div className="alert alert-warning">This car is currently unavailable.</div>}
                            <hr />
                            {message && <div className="alert alert-success">{message}</div>}
                            {error && <div className="alert alert-danger">{error}</div>}
                            <div className="my-3">
                                <label htmlFor="pickup-date">pickup date</label>
                                <input type="date" className="form-control" required id="pickup-date" value={pickupDate} onChange={e=>setPickupDate(e.target.value)} />
                            </div>
                            <div className="my-3">
                                <label htmlFor="return-date">return-date</label>
                                <input type="date"  className="form-control" required id="return-date" value={returnDate} onChange={e=>setReturnDate(e.target.value)}/>
                            </div>
                            <div className="my-3">
                                <label htmlFor="payment-method">payment method</label>
                                <select id="payment-method" className="form-select" value={paymentMethod} onChange={e=>setPaymentMethod(e.target.value)}>
                                    <option value="cash">Pay Later</option>
                                    <option value="online">Online Payment</option>
                                </select>
                            </div>
                            <div className="my-3 p-3 bg-light rounded">
                                <p className="mb-1 fw-semibold">Checkout Summary</p>
                                <strong><FaIndianRupeeSign className="text-success"/>{previewTotal || car.priceperDay || 0}</strong>
                                <div className="text-muted small">{previewTotal ? "Total rental amount" : "Select dates to calculate total"}</div>
                            </div>
                            <div className="my-3">
                                <button className="btn btn-dark" disabled={isBooking || !car.isAvailable}>
                                    {!car.isAvailable ? "currently unavailable" : isBooking ? "processing..." : paymentMethod==="online" ? "pay & book" : "book now"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default Cardetails
