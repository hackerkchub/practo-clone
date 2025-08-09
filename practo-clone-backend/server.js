import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

// Dummy doctor data (replace with DB later)
const doctors = [
  {
    id: 1,
    name: 'Aesthetic Heart Dermatology & Cardiology Clinic',
    speciality: 'Dermatologist',
    experience: '11 - 13 years experience',
    area: 'Jayanagar',
    fees: '₹800 Consultation Fees',
    rating: '97%',
    stories: 159,
    img: '/clinic-logo.png',
    availableToday: false
  },
  {
    id: 2,
    name: 'Dr. Sheelavathi Natraj',
    speciality: 'Dermatologist',
    experience: '21 years experience overall',
    area: 'JP Nagar, Bangalore',
    fees: '₹800 Consultation fee at clinic',
    rating: '94%',
    stories: 1506,
    img: '/doctor-female.jpg',
    availableToday: true
  }
];

app.get('/api/doctors', (req, res) => {
  const { location, speciality } = req.query;
  
  // Simple filter
  const filtered = doctors.filter(doc =>
    (!speciality || doc.speciality.toLowerCase().includes(speciality.toLowerCase())) &&
    (!location || doc.area.toLowerCase().includes(location.toLowerCase()))
  );

  res.json(filtered);
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
