import { useState } from "react";
import Title from "../../components/owner/Title"
import { apiRequest, fileToDataUrl } from "../../utils/api";

const AddCar=()=>{
    const[image,setImage]=useState(null)
    const[message,setMessage]=useState("")
    const[error,setError]=useState("")
    const[car,setCar]=useState({
        brand:"",
        model:"",
        year:0,
        priceperDay:0,
        category:"",
        transmission:"",
        fuel_type:"",
        seating_capacity:"",
        location:"",
        description:""
    })
    const handleSubmit=async(e)=>{
        e.preventDefault()
        setMessage("")
        setError("")

        try{
            const imageData=image ? await fileToDataUrl(image) : ""
            await apiRequest("/cars",{
                method:"POST",
                body:JSON.stringify({...car,image:imageData})
            })
            setMessage("Car added successfully")
            setImage(null)
            setCar({
                brand:"",
                model:"",
                year:0,
                priceperDay:0,
                category:"",
                transmission:"",
                fuel_type:"",
                seating_capacity:"",
                location:"",
                description:""
            })
        }catch(error){
            setError(error.message)
        }

    }
    return(
        <>
        <div className="bg-dark text-white text-center py-3"> Add car details</div>
        <div className="container mt-5">
            <Title title="Add New Car" subtitle="Fill in details to list a new car for booking,including price,availability,and car specifications."/>
            <form onSubmit={handleSubmit}>
                {message && <div className="alert alert-success">{message}</div>}
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="my-3">
                    <label>Upload a picture of your car</label>
                    <input type="file" className="form-control" accept="image/*" onChange={e=>setImage(e.target.files[0])} required />
                </div>
                <div className="my-3">
                    <div className="row">
                        <div className="col-lg-6">
                            <label >Brand</label>
                            <input type="text" className="form-contrtol" placeholder="eg.BMW,Mercedes,Audi..." value={car.brand} onChange={e=>setCar({...car,brand:e.target.value})} />
                        </div>
                        <div className="col-lg-6">
                            <label >Brand</label>
                            <input type="text" className="form-control" placeholder="e.g. X5,E-class,M4..." value={car.model} onChange={e=>setCar({...car,model:e.target.value})} />
                        </div>
                    </div>
                </div>
                <div className="my-3">
                    <div className="row">
                        <div className="col-lg-4">
                            <label >Year</label>
                            <input type="number" className="form-control" placeholder="2026" value={car.year} onChange={e=>setCar({...car,year:e.target.value})} />
                        </div>
                        <div className="col-lg-4">
                            <label >Daily price</label>
                            <input type="number" className="form-control" placeholder="2000" value={car.priceperDay} onChange={e=>setCar({...car,priceperDay:e.target.value})} />
                        </div>
                        <div className="col-lg-4">
                            <label >Category</label>
                            <select className="form-select" onChange={e=>setCar({...car,category:e.target.value})} value={car.category}>
                                <option value="">Select Category</option>
                                <option value="Sedan">Sedan</option>
                                <option value="SUV">SUV</option>
                                <option value="Van">Van</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="my-3">
                    <div className="row">
                        <div className="col-lg-4">
                            <label>Transmission</label>
                            <select className="form-select" onChange={e=>setCar({...car,transmission:e.target.value})} value={car.transmission}>
                                <option value="">Select a transmission</option>
                                <option value="automatic">Automatic</option>
                                <option value="manual">Manual</option>
                                <option value="semi-automatic">Semi-Automatic</option>
                            </select>
                        </div>
                        <div className="col-lg-4">
                            <label >Fuel Type</label>
                            <select className="form-select" onChange={e=>setCar({...car,fuel_type:e.target.value})} value={car.fuel_type}>
                            <option value="">Select a Fuel type</option>
                            <option value="gas">Gas</option>
                            <option value="diesel">Diesel</option>
                            <option value="petrol">Petrol</option>
                            <option value="electric">Electric</option>
                            <option value="hybrid">Hybrid</option>
                            </select>
                        </div>
                        <div className="col-lg-4">
                            <label >Seating Capacity</label>
                            <input type="number" className="form-control" placeholder="2" value={car.seating_capacity} onChange={e=>setCar({...car,seating_capacity:e.target.value})} />
                        </div>
                    </div>
                </div>
                <div className="my-3">
                    <div className="row">
                        <div className="col-lg-12">
                            <label >Location</label>
                            <select  className="form-select" onChange={e=>setCar({...car,location:e.target.value})} value={car.location}>
                                <option value="">Select a Location</option>
                                <option value="mohali">Mohali</option>
                                <option value="chandigarh">Chandigarh</option>
                                <option value="kharar">Kharar</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="my-3">
                    <div className="row">
                        <div className="col-lg-12">
                            <label >Description</label>
                            <textarea className="form-control" placeholder="e.g. A luxurious SUV with a spacious interior and a powerful engine." value={car.description} onChange={e=>setCar({...car,description:e.target.value})}></textarea>

                        </div>
                    </div>
                </div>
                <div className="my-3">
                    <button type="submit" className="btn btn-success">list Your Car</button>
                </div>
            </form>
            </div>
            </>
    )
}
export default AddCar
