
export interface IPlayer {
  playerName: string;
  team: string;
  runs: number;
  balls: number;
  opponent: string;
  venue: string;
  matchType: string;
  result: string;
  strikeRate: number;
}




 export interface IBook {
  author: string;
  book: string;
  genre: string;
  published: number;
  copiesSold: string;
  mainCharacter: string;
  setting: string;
  publisher: string;
}

export interface IShop {
  shopName: string;
  owner: string;
  location: string;
  openTime: string;
  closeTime: string;
  bestSelling: string;
  foundedYear: number;
  employees: number;
  rating: number;
}


export interface ITrainer {
  trainer: string;
  gymName: string;
  experience: number;
  specialization: string;
  location: string;
  clients: number;
  timing: string;
  rating: number;
}



export interface IRestaurant {
  restaurant: string;
  chef: string;
  cuisine: string;
  location: string;
  signatureDish: string;
  rating: number;
  established: number;
  branches: number;
}

