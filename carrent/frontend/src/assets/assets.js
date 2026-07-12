
import car1 from './car1.jpg'
import car2 from './car2.jpg'
import car3 from './car3.jpg'
import car4 from './car4.jpg'
import car5 from './car5.jpg'
import car6 from './car6.jpg'
import car7 from './car7.jpg'
import car8 from './car8.jpg'
import car9 from './car9.jpg'
export const citylist=["chandigarh","ropar","mohali","kurali"]
import testimonial_1 from './testimonial_1.jpg'
import testimonial_2 from './testimonial_2.jpg'
import testimonial_3 from './testimonial_3.jpg'
import testimonial_4 from './testimonial_4.jpg'
import user_profile from './person_1.jpg'

export const testimonials=[
    {
        _id:"t1",
        name:"Jaxon dakhot",
        image:testimonial_1,
        rating:5,
        comment:"Amazing experience! The car was clean, well-maintained. The booking process was smooth and hassle-free. Highly recommended for anyone looking for a reliable rental service. "
    },
    {
        _id:"t2",
        name:"Justin Puth",
        image:testimonial_2,
        rating:5,
        comment:"“I rented a car for a weekend trip and everything was perfect—from pickup to drop-off. The staff was very cooperative and the pricing was completely transparent. Will definitely book again!"
    },
    {
        _id:"t3",
        name:"Emily gomez",
        image:testimonial_3,
        rating:5,
        comment:"Booked a car for a long road trip and it was a great decision. The car performed really well, and there were no issues throughout the journey. Truly a stress-free experience."
    },

    {
        _id:"t4",
        name:"Biyanka grand",
        image:testimonial_4,
        rating:5,
        comment:"This service made my trip so much easier. No hidden charges, timely delivery, and great customer support. Highly satisfied! "
    

    }
]

export const dummyCarData=[
    {   "_id":"c1",
        "owner":"own1",
        "brand":"Ferrari LaFerrari",
        "image":car1,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":2,
        "fuel_type":"hybrid",
        "transmission":"7-speed dual-clutch automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"Its sleek design, advanced technology, and premium comfort make it the perfect choice for those who demand both sophistication and speed. ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    },
      {   "_id":"c2",
        "owner":"own1",
        "brand":"Ford Mustang GT",
        "image":car2,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":4,
        "fuel_type":"hybrid",
        "transmission":"Manual/Automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"Unleash pure American muscle with the Ford Mustang GT — a bold icon built for power and attitude ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    },
      {   "_id":"c3",
        "owner":"own1",
        "brand":"Mercedes-AMG GT",
        "image":car3,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":2,
        "fuel_type":"Pettrol",
        "transmission":"7-speed dual-clutch automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"mercedes 2-seater cars are luxury sports car that combine high speed premium comfort ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    },
      {   "_id":"c4",
        "owner":"own1",
        "brand":"mercedes",
        "image":car4,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":2,
        "fuel_type":"hybrid",
        "transmission":"automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"mercedes 2-seater cars are luxury sports car that combine high speed premium comfort ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    },
      {   "_id":"c5",
        "owner":"own1",
        "brand":"mercedes",
        "image":car5,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":2,
        "fuel_type":"hybrid",
        "transmission":"automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"mercedes 2-seater cars are luxury sports car that combine high speed premium comfort ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    },
      {   "_id":"c6",
        "owner":"own1",
        "brand":"mercedes",
        "image":car6,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":2,
        "fuel_type":"hybrid",
        "transmission":"automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"mercedes 2-seater cars are luxury sports car that combine high speed premium comfort ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    },
      {   "_id":"c7",
        "owner":"own1",
        "brand":"mercedes",
        "image":car7,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":2,
        "fuel_type":"hybrid",
        "transmission":"automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"mercedes 2-seater cars are luxury sports car that combine high speed premium comfort ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    },
      {   "_id":"c8",
        "owner":"own1",
        "brand":"mercedes",
        "image":car8,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":2,
        "fuel_type":"hybrid",
        "transmission":"automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"mercedes 2-seater cars are luxury sports car that combine high speed premium comfort ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    },
      {   "_id":"c9",
        "owner":"own1",
        "brand":"mercedes",
        "image":car9,
        "year":2023,
        "category":"sports-car",
        "seating_capacity":2,
        "fuel_type":"hybrid",
        "transmission":"automatic",
        "priceperDay":5000,
        "location":"chandiagrh",
        "description":"mercedes 2-seater cars are luxury sports car that combine high speed premium comfort ",
        "isAvailable":"true",
        "createdAt":"2026-04-24"
    }

]

export const dummyMyBookingsData=[
  {
    "_id":"b1",
    "car":dummyCarData[0],
    "user":"userid1",
    "owner":"ownerid1",
    "pickupDate":"2026-03-26",
    "returndate":"2026-04-26",
    "status":"confirmed",
    "price":4999,
    "createdAt":"2026-02-26"
  },
  {
    "_id":"b2",
    "car":dummyCarData[1],
    "user":"userid",
    "owner":"ownerid2",
    "pickupDate":"2026-876-78",
    "returnDate":"465-78-787",
    "status":"pending",
    "price":"4999",
    "createdAt":"6879-787-787"
  },
  {
    "_id":"b3",
    "car":dummyCarData[3],
    "user":"userid",
    "owner":"ownerid3",
    "pickupDate":"2026-876-78",
    "returnDate":"465-78-787",
    "status":"pending",
    "price":"4999",
    "createdAt":"6879-787-787"

  }
]

export const dummyUserData={
  "_id":"user1",
  "name":"Manvi Goutam",
  "role":"owner",
  "image":user_profile
}

export const dummyDashboardData={
  "totalCars":6,
  "totalBookings":4,
  "pendingBookings":0,
  "completedBookings":2,
  "recentBookings":[
    dummyMyBookingsData[0],
    dummyMyBookingsData[1],
  ],
  "monthlyRevenue":15000
}