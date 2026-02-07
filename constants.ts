
import { ItineraryEvent, CoupleData } from './types';

export const COUPLE_DATA: CoupleData = {
  groomName: "RAHUL",
  brideName: "PRIYA",
  surname: "SHARMA",
  nationality: "IN LOVE",
  weddingDate: "18 DEC 2025",
  location: "UDAIPUR, RAJASTHAN",
  photoUrl: "./images/passport-size-image.png"
};

export const WEDDING_ITINERARY: ItineraryEvent[] = [
  {
    id: "haldi",
    title: "The Haldi Ceremony",
    date: "Dec 17, 2025",
    time: "11:00 AM",
    location: "Courtyard Gardens",
    description: "Join us for a vibrant morning of turmeric, flowers, and joy as we begin the celebrations.",
    stampLabel: "HALDI - UDAIPUR"
  },
  {
    id: "sangeet",
    title: "Musical Sangeet",
    date: "Dec 17, 2025",
    time: "07:00 PM",
    location: "Grand Ballroom",
    description: "An evening of dance, music, and storytelling through performances by family and friends.",
    stampLabel: "SANGEET - ENTERED"
  },
  {
    id: "wedding",
    title: "The Royal Union",
    date: "Dec 18, 2025",
    time: "04:00 PM",
    location: "Lake Palace",
    description: "The main ceremony where we exchange vows and embark on our new journey together.",
    stampLabel: "UNION - VOWS"
  }
];
