import { Component, OnInit } from '@angular/core';
import { Iinfo } from '../../model/fname.interface';
import { Istudent } from '../../model/istudent.interface';
import { IMobile } from '../../model/mobile.interface';
import { IMovie } from '../../model/movie.interface';
import { ITraveler } from '../../model/Itraveler.interface';
import { IBook, IPlayer, IRestaurant, IShop, ITrainer } from '../../model/fiveobj.interface';
import { IArtist, ICar, IChef, Iconcert, IDeveloper, IDoctor, IEmployee, IEntrepreneur, IGamer, Influencer, IPhotographer, IPilot, IStudents, ITeacher, IYouTuber } from '../../model/fifteentask.interface';
import { IAdmission, IBooking, ICart, IClassSchedule, IConference, ICourse, IEcommerceOrder, IEnrollment, IGuestBook, IInvoice, IMet, IOrder, IOrderNow, IPatientRecord, IPlaylist, IProduct, IProductSell, IRestaurantOrder, IShipment, IStudent, ITicket, ITransaction, ITransactionBank } from '../../model/twentyfivetask.interface';

@Component({
  selector: 'app-component-a',
  templateUrl: './component-a.component.html',
  styleUrls: ['./component-a.component.scss']
})
export class ComponentAComponent implements OnInit {
  person:Iinfo={
    fname: "Ravi",
    lname: "Kiran",
    age: 30,
    city: "Pune",
    profession: "Software Engineer",
    company: "TechUnity Corp",
    hobby: "cycling",
    experience: 8,
    petName: "Bruno",
    favLang: "JavaScript",
    petType: "dog",
    married: "Yes",
  
  }

    studentInfo:Istudent={
      studentName: "Aarav",
      school: "Sunshine Public School",
      grade: 7,
      favSubject: "Science",
      bestFriend: "Riya",
      favSport: "Cricket",
      dream: "Scientist",
      city: "Nagpur",
      teacherName: "Mrs. Sharma",
      marks: 89,
      cgpa: undefined,
      mentor: undefined,
      project: undefined,
      semester: undefined,
      course: undefined,
      student: undefined
    }
mobile: IMobile = {
  brand: "Apple",
  model: "iPhone 15 Pro",
  price: 145000,
  color: "Titanium Blue",
  storage: "256GB",
  camera: "48MP",
  os: "iOS 18",
  owner: "Rohit",
  purchaseYear: 2024,
  warranty:"2 years"
};

 movie: IMovie = {
  movieName: "Inception",
  director: "Christopher Nolan",
  releaseYear: 2010,
  actor: "Leonardo DiCaprio",
  genre: "Sci-Fi",
  rating: 8.8,
  duration: "2h 28m",
  platform: "Netflix",
  favScene: "Hallway fight"
};


  trip: ITraveler = {
  traveler: "Sanya",
  country: "Japan",
  city: "Tokyo",
  days: 10,
  favPlace: "Shibuya Crossing",
  localFood: "Sushi",
  stayHotel: "Hotel Sakura",
  travelMode: "Flight",
  spent: "₹1,20,000"
};
 
 player: IPlayer = {
  playerName: "Virat Kohli",
  team: "India",
  runs: 122,
  balls: 63,
  opponent: "Pakistan",
  venue: "Melbourne",
  matchType: "T20 World Cup",
  result: "India won by 4 wickets",
  strikeRate: 193.65
};

 bookDetails: IBook = {
  author: "J.K. Rowling",
  book: "Harry Potter and the Sorcerer’s Stone",
  genre: "Fantasy",
  published: 1997,
  copiesSold: "120 million",
  mainCharacter: "Harry Potter",
  setting: "Hogwarts",
  publisher: "Bloomsbury"
};

shop: IShop = {
  shopName: "Gadget Hub",
  owner: "Mehul",
  location: "Mumbai",
  openTime: "10 AM",
  closeTime: "9 PM",
  bestSelling: "Smartwatches",
  foundedYear: 2015,
  employees: 15,
  rating: 4.7
};

trainerInfo: ITrainer = {
  trainer: "Neha",
  gymName: "FitLife Studio",
  experience: 6,
  specialization: "Weight Training",
  location: "Bangalore",
  clients: 120,
  timing: "6 AM - 10 PM",
  rating: 4.9
};

 restaurantInfo: IRestaurant = {
  restaurant: "Spice Villa",
  chef: "Rajesh",
  cuisine: "Indian",
  location: "Hyderabad",
  signatureDish: "Butter Chicken",
  rating: 4.8,
  established: 2010,
   branches:5
};





 concertDetails: Iconcert = {
  singer: "Arijit Singh",
  concertName: "Soul Beats Tour",
  location: "Dubai",
  date: "5th June 2025",
  crowd: 25000,
  ticketPrice: 8000,
  duration: "3 hours",
  organizer: "LiveNation"
};

carDetails: ICar = {
  carBrand: "Tesla",
  model: "Model Y",
  owner: "Karan",
  range: "455 km",
  price: "₹70 lakh",
  battery: "75 kWh",
  topSpeed: "217 km/h",
  color: "Midnight Blue"
};

 teacherDetails: ITeacher = {
  teacher: "Mrs. Meena",
  subject: "Mathematics",
  school: "Green Valley School",
  experience: 15,
  favTopic: "Geometry",
  awards: 3,
  city: "Delhi"
};

employeeDetails: IEmployee = {
  employee: "Suresh",
  designation: "Project Manager",
  department: "IT",
  company: "NextGen Solutions",
  years: 10,
  city: "Pune",
  projects: 25,
  teamSize: 12
};

youTuberDetails: IYouTuber = {
  youtuber: "TechGuru",
  subscribers: "2.3M",
  contentType: "Tech Reviews",
  joinYear: 2017,
  uploads: 560,
  favVideo: "iPhone 15 Review",
  country: "India",
  collaborations: undefined,
  totalViews: undefined,
  uploadFrequency: undefined
};

 gamerDetails: IGamer = {
  game: "Valorant",
  player: "Rohan",
  rank: "Diamond",
  playHours: 1200,
  favAgent: "Jett",
  bestWeapon: "Vandal",
  region: "Asia Pacific"
};

developerDetails: IDeveloper = {
  developer: "Sneha",
  stack: "MERN",
  company: "Innovate Labs",
  exp: 5,
  favTech: "React",
  projectCount: 18,
  mentor: "Ankit",
  location: "Chennai",
  frameworks: undefined,
  projects: undefined,
  experience: undefined,
  language: undefined
};

photographerDetails: IPhotographer = {
  photographer: "Rahul",
  camera: "Canon EOS R5",
  specialization: "Wedding Photography",
  experience: 7,
  location: "Jaipur",
  awards: 4,
  clients: 320
};

chefDetails: IChef = {
  chef: "Aditi",
  show: "MasterChef India",
  season: 9,
  dish: "Truffle Risotto",
  rank: "Runner-up",
  city: "Ahmedabad",
  fans: "1M"
};

artistDetails: IArtist = {
  artist: "Ravi",
  artStyle: "Abstract",
  medium: "Oil Paint",
  exhibitions: 12,
  awards: 3,
  city: "Goa",
  favPiece: "The Silent Wave"
};

doctorDetails: IDoctor = {
  doctor: "Dr. Meera",
  specialization: "Cardiologist",
  hospital: "City Care Hospital",
  experience: 12,
  city: "Pune",
  patientsPerDay: 30,
  rating: 4.8
};

pilotDetails: IPilot = {
  pilot: "Captain Arjun",
  airline: "Air India",
  experience: 14,
  aircraft: "Boeing 787 Dreamliner",
  routes: "Delhi–London",
  flightHours: 9500
};

influencerDetails: Influencer = {
  influencer: "Nisha Vlogs",
  platform: "Instagram",
  followers: "850K",
  niche: "Travel & Lifestyle",
  collaborations: 45,
  country: "India"
};

studentDetails: IStudents = {
  student: "Kabir",
  university: "IIT Bombay",
  course: "Computer Science",
  semester: 5,
  cgpa: 9.2,
  project: "AI Chatbot",
  mentor: "Dr. Patel",
};

   entrepreneurDetails: IEntrepreneur = {
  entrepreneur: "Ananya",
  startup: "EcoBox",
  idea: "Sustainable Packaging",
  founded: 2021,
  employees: 22,
  funding: "₹3 crore",
  city:"Bangalore"
}


  constructor() { }

  ngOnInit(): void {
  }

}
