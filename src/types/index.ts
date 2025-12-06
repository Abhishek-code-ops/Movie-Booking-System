export interface Movie {
  id: string;
  title: string;
  image: string;
  genre: string[];
  rating: number;
  votes: string;
  language: string[];
  duration: string;
  releaseDate: string;
  description: string;
  cast: string[];
  director: string;
}

export interface Theater {
  id: string;
  name: string;
  location: string;
  showtimes: string[];
  features: string[];
}

export interface Event {
  id: string;
  title: string;
  image: string;
  category: string;
  date: string;
  venue: string;
  price: string;
  description: string;
  duration: string;
  ageRating: string;
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'available' | 'selected' | 'booked';
  price: number;
}

export interface Booking {
  movie: Movie;
  theater: Theater;
  showtime: string;
  seats: Seat[];
  date: string;
  totalPrice: number;
}