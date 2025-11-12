
export interface  IMet{
 title: string;
    schedule: {
        date: string;
        time: string;
        location: {
            city: string;
            room: string;
        }
    }
}

export interface IStudent {
  name: string;
  grades: {
    subjects: { name: string; marks: number }[];
    overall: number;
  };
}


export interface IEmployee {
id: number;
    info: {
        name: string;
        position: string;
        department: {
            name: string;
            floor: number;
        };
    };
}


export interface IBooking {
  passenger: { name: string; age: number };
  trip: {
    from: string;
    to: string;
    date: string;
    seat: { type: string; number: string };
  };
}

export interface ICourse {
  title: string;
  duration: string;
  instructor: {
    name: string;
    contact: { email: string; phone: string };
  };
}


export interface IOrder {
  orderId: string;
  customer: { name: string };
  items: { name: string; price: number }[];
  total: number;
}


export interface IPlaylist {
  name: string;
  createdBy: string;
  songs: { title: string; artist: string }[];
}


export interface IEnrollment {
  student: {
    id: string;
    name: string;
    year: number;
    program: { name: string; department: string };
  };
  semester: string;
  subjects: { code: string; title: string; credits: number }[];
  advisor: { name: string; email: string };
}


export interface IPatientRecord {
  patientId: string;
  name: string;
  age: number;
  visit: {
    date: string;
    doctor: { name: string; department: string };
    prescription: { medicine: string; dosage: string; frequency: string }[];
  };
  insurance: { provider: string; policyNo: string };
}


export interface ITransaction {
  account: { holder: string; number: string };
  details: {
    amount: number;
    type: string;
    date: string;
    branch: { name: string; ifsc: string };
  };
}


export interface IProduct {
  name: string;
  price: number;
  manufacturer: { brand: string; warranty: string };
  reviews: { rating: number; total: number };
}


export interface IMovie {
  info: {
    title: string;
    director: { name: string; country: string };
    release: { year: number; language: string };
  };
}


export interface IShipment {
  trackingId: string;
  destination: { city: string; country: string };
  status: { current: string; lastUpdated: string };
}


export interface IAdmission {
  student: { name: string; age: number };
  college: { name: string; course: string };
  session: { start: string; end: string };
}


export interface IConference {
  name: string;
  year: number;
  location: { city: string; venue: string };
  speakers: { name: string; topic: string }[];
}


export interface IInvoice {
  invoiceNo: string;
  customer: { name: string; city: string };
  billing: {
    items: { name: string; price: number }[];
    total: number;
  };
  date: string;
}


export interface IOrderNow {
  orderId: string;
  customer: { name: string; location: string };
  items: { name: string; price: number }[];
  totalAmount: number;
  status: string;
}


export interface ITicket {
  passenger: { name: string; age: number };
  flight: {
    airline: string;
    number: string;
    route: { from: string; to: string };
  };
  seat: string;
  date: string;
}


export interface  ITransactionBank {
  txnId: string;
  sender: { name: string; account: string };
  receiver: { name: string; account: string };
  amount: number;
  date: string;
}


export interface IProductSell {
  id: string;
  title: string;
  specs: { processor: string; storage: string; color: string };
  price: number;
}


export interface IGuestBook {
  bookingId: string;
  guest: { name: string; nights: number };
  hotel: { name: string; city: string };
  room: { type: string; number: number };
  checkIn: string;
}


export interface ICart {
  user: { name: string };
  items: { name: string; quantity: number; price: number }[];
  total: number;
}

export interface IRestaurantOrder {
  orderId: string;
  customer: { name: string; table: number };
  items: { name: string; price: number }[];
  total: number;
}


export interface IClassSchedule {
  subject: string;
  teacher: { name: string; room: string };
  time: { start: string; end: string };
}


export interface IEcommerceOrder {
  orderId: string;
  customer: {
    name: string;
    contact: { email: string; phone: string };
    address: { street: string; city: string; pin: number };
  };
  items: { name: string; qty: number; price: number }[];
  payment: { mode: string; status: string };
  delivery: { expected: string; status: string };
}
