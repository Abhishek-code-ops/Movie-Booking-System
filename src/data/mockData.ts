import { Movie, Theater, Event } from '../types';

export const cities = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Ahmedabad',
];

export const movies: Movie[] = [
  {
    id: '1',
    title: 'Dune: Part Two',
    image: 'https://images.unsplash.com/photo-1655367574486-f63675dd69eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NjUwMTE2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    rating: 8.9,
    votes: '234K',
    language: ['English', 'Hindi', 'Tamil'],
    duration: '2h 46m',
    releaseDate: '1 Mar 2024',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson'],
    director: 'Denis Villeneuve'
  },
  {
    id: '2',
    title: 'Oppenheimer',
    image: 'https://images.unsplash.com/photo-1534188278934-76700c2da08b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZXxlbnwxfHx8fDE3NjQ5MTI4NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: ['Biography', 'Drama', 'History'],
    rating: 8.5,
    votes: '567K',
    language: ['English', 'Hindi'],
    duration: '3h 0m',
    releaseDate: '21 Jul 2023',
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon'],
    director: 'Christopher Nolan'
  },
  {
    id: '3',
    title: 'The Holdovers',
    image: 'https://images.unsplash.com/photo-1655367574486-f63675dd69eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NjUwMTE2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: ['Comedy', 'Drama'],
    rating: 7.9,
    votes: '89K',
    language: ['English'],
    duration: '2h 13m',
    releaseDate: '10 Nov 2023',
    description: 'A curmudgeonly instructor at a New England prep school is forced to remain on campus during Christmas break.',
    cast: ['Paul Giamatti', 'Da\'Vine Joy Randolph', 'Dominic Sessa'],
    director: 'Alexander Payne'
  },
  {
    id: '4',
    title: 'Killers of the Flower Moon',
    image: 'https://images.unsplash.com/photo-1534188278934-76700c2da08b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZXxlbnwxfHx8fDE3NjQ5MTI4NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: ['Crime', 'Drama', 'History'],
    rating: 7.8,
    votes: '145K',
    language: ['English', 'Hindi'],
    duration: '3h 26m',
    releaseDate: '20 Oct 2023',
    description: 'Members of the Osage tribe in the United States are murdered under mysterious circumstances in the 1920s.',
    cast: ['Leonardo DiCaprio', 'Robert De Niro', 'Lily Gladstone'],
    director: 'Martin Scorsese'
  },
  {
    id: '5',
    title: 'The Conjuring 4',
    image: 'https://images.unsplash.com/photo-1630338679229-99fb150fbf88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBtb3ZpZSUyMGRhcmt8ZW58MXx8fHwxNzY0OTM5NDExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: ['Horror', 'Mystery', 'Thriller'],
    rating: 7.3,
    votes: '156K',
    language: ['English', 'Hindi', 'Tamil', 'Telugu'],
    duration: '2h 15m',
    releaseDate: '15 Dec 2024',
    description: 'Ed and Lorraine Warren face their most terrifying case yet as they investigate a series of supernatural events.',
    cast: ['Patrick Wilson', 'Vera Farmiga', 'Sterling Jerins'],
    director: 'Michael Chaves'
  },
  {
    id: '6',
    title: 'The Grand Budapest Hotel',
    image: 'https://images.unsplash.com/photo-1649446801521-61ea6333f4c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBmaWxtfGVufDF8fHx8MTc2NDk4Mzc5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: ['Comedy', 'Adventure'],
    rating: 8.1,
    votes: '789K',
    language: ['English'],
    duration: '1h 39m',
    releaseDate: '7 Mar 2014',
    description: 'The adventures of Gustave H, a legendary concierge at a famous hotel, and Zero Moustafa, the lobby boy.',
    cast: ['Ralph Fiennes', 'F. Murray Abraham', 'Mathieu Amalric'],
    director: 'Wes Anderson'
  },
  {
    id: '7',
    title: 'Love in Paris',
    image: 'https://images.unsplash.com/photo-1708787788824-07d6d97b0111?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMG1vdmllJTIwY291cGxlfGVufDF8fHx8MTc2NDk2MTA1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: ['Romance', 'Drama'],
    rating: 7.5,
    votes: '92K',
    language: ['English', 'French', 'Hindi'],
    duration: '2h 5m',
    releaseDate: '14 Feb 2024',
    description: 'A chance encounter in the City of Love leads to an unforgettable romance that changes two lives forever.',
    cast: ['Emma Stone', 'Ryan Gosling', 'Marion Cotillard'],
    director: 'Sofia Coppola'
  },
  {
    id: '8',
    title: 'Mission: Impossible 8',
    image: 'https://images.unsplash.com/photo-1534188278934-76700c2da08b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZXxlbnwxfHx8fDE3NjQ5MTI4NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: ['Action', 'Adventure', 'Thriller'],
    rating: 8.2,
    votes: '425K',
    language: ['English', 'Hindi', 'Tamil'],
    duration: '2h 43m',
    releaseDate: '25 Dec 2024',
    description: 'Ethan Hunt and his IMF team embark on their most dangerous mission yet to save the world from a new threat.',
    cast: ['Tom Cruise', 'Rebecca Ferguson', 'Simon Pegg'],
    director: 'Christopher McQuarrie'
  }
];

export const theaters: Theater[] = [
  {
    id: '1',
    name: 'PVR Cinemas',
    location: 'Phoenix Market City, Kurla',
    showtimes: ['10:00 AM', '1:30 PM', '5:00 PM', '8:30 PM'],
    features: ['IMAX', 'Dolby Atmos', 'Recliner Seats']
  },
  {
    id: '2',
    name: 'INOX Megaplex',
    location: 'Inorbit Mall, Malad',
    showtimes: ['11:00 AM', '2:30 PM', '6:00 PM', '9:30 PM'],
    features: ['4DX', 'Dolby Atmos']
  },
  {
    id: '3',
    name: 'Cinepolis',
    location: 'Viviana Mall, Thane',
    showtimes: ['9:30 AM', '1:00 PM', '4:30 PM', '8:00 PM'],
    features: ['Premium Seats', 'Dolby 7.1']
  },
  {
    id: '4',
    name: 'Carnival Cinemas',
    location: 'Growel\'s 101 Mall, Kandivali',
    showtimes: ['10:30 AM', '2:00 PM', '5:30 PM', '9:00 PM'],
    features: ['Standard', 'Dolby Digital']
  },
  {
    id: '5',
    name: 'Miraj Cinemas',
    location: 'Metro Junction Mall, Kalyan',
    showtimes: ['11:30 AM', '3:00 PM', '6:30 PM', '10:00 PM'],
    features: ['Premium', 'Dolby Atmos']
  }
];

export const events: Event[] = [
  {
    id: '1',
    title: 'Coldplay: Music of the Spheres',
    image: 'https://images.unsplash.com/photo-1566735355837-2269c24e644e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NjQ5NTg4Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Music',
    date: '19 Jan 2025',
    venue: 'DY Patil Stadium, Mumbai',
    price: '₹2,500 onwards',
    description: 'Experience the magic of Coldplay live with their Music of the Spheres World Tour.',
    duration: '3h 0m',
    ageRating: 'All Ages'
  },
  {
    id: '2',
    title: 'Stand-up Comedy Night',
    image: 'https://images.unsplash.com/photo-1648237409808-aa4649c07ec8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBzaG93JTIwc3RhZ2V8ZW58MXx8fHwxNzY0OTc2NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Comedy',
    date: '15 Dec 2024',
    venue: 'NCPA, Nariman Point',
    price: '₹799 onwards',
    description: 'An evening of laughter with top comedians from across the country.',
    duration: '2h 30m',
    ageRating: '16+'
  },
  {
    id: '3',
    title: 'IPL 2025: MI vs CSK',
    image: 'https://images.unsplash.com/photo-1730739463889-34c7279277a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwbWF0Y2glMjBzdGFkaXVtfGVufDF8fHx8MTc2NTAxNDI0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Sports',
    date: '25 Mar 2025',
    venue: 'Wankhede Stadium, Mumbai',
    price: '₹1,000 onwards',
    description: 'Witness the clash of titans as Mumbai Indians take on Chennai Super Kings.',
    duration: '3h 30m',
    ageRating: 'All Ages'
  },
  {
    id: '4',
    title: 'Broadway Musical: Phantom',
    image: 'https://images.unsplash.com/photo-1604883197144-1b5a879bf587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVhdGVyJTIwcGxheSUyMHN0YWdlfGVufDF8fHx8MTc2NTAxNDI0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Plays',
    date: '5 Feb 2025',
    venue: 'Jamshed Bhabha Theatre, Mumbai',
    price: '₹1,500 onwards',
    description: 'The timeless tale of the Phantom of the Opera comes to life on stage.',
    duration: '2h 45m',
    ageRating: 'All Ages'
  },
  {
    id: '5',
    title: 'Classical Dance Festival',
    image: 'https://images.unsplash.com/photo-1718908721930-31120bc1beb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW5jZSUyMHBlcmZvcm1hbmNlfGVufDF8fHx8MTc2NTAxNDI0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Activities',
    date: '20 Dec 2024',
    venue: 'National Centre for Performing Arts',
    price: '₹600 onwards',
    description: 'A celebration of Indian classical dance forms including Bharatnatyam, Kathak, and Odissi.',
    duration: '3h 0m',
    ageRating: 'All Ages'
  },
  {
    id: '6',
    title: 'Rock Concert: The Legends',
    image: 'https://images.unsplash.com/photo-1566735355837-2269c24e644e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwc3RhZ2UlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NjQ5NTg4Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Music',
    date: '10 Jan 2025',
    venue: 'MMRDA Grounds, BKC',
    price: '₹1,800 onwards',
    description: 'A night of pure rock music featuring legendary bands and artists.',
    duration: '4h 0m',
    ageRating: '18+'
  },
  {
    id: '7',
    title: 'Shakespeare in the Park',
    image: 'https://images.unsplash.com/photo-1604883197144-1b5a879bf587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVhdGVyJTIwcGxheSUyMHN0YWdlfGVufDF8fHx8MTc2NTAxNDI0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Plays',
    date: '28 Dec 2024',
    venue: 'Horniman Circle Gardens',
    price: '₹500 onwards',
    description: 'An outdoor theatrical experience featuring Romeo and Juliet under the stars.',
    duration: '2h 30m',
    ageRating: 'All Ages'
  },
  {
    id: '8',
    title: 'Pro Kabaddi League',
    image: 'https://images.unsplash.com/photo-1730739463889-34c7279277a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwbWF0Y2glMjBzdGFkaXVtfGVufDF8fHx8MTc2NTAxNDI0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Sports',
    date: '18 Jan 2025',
    venue: 'NSCI Dome, Worli',
    price: '₹600 onwards',
    description: 'Watch the best kabaddi players in action in this thrilling league match.',
    duration: '2h 0m',
    ageRating: 'All Ages'
  }
];
