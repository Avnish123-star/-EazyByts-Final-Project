import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

function EventDetailsPage() {
  const [event, setEvent] = useState(null);
  const [isBooked, setIsBooked] = useState(false); // NEW: Sirf is page ke liye booking status
  const [isLoading, setIsLoading] = useState(true); // NEW: Loading state for everything
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        // 1. Event ki details fetch karein (purana code)
        const eventRes = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/events/${id}`);
        setEvent(eventRes.data);

        // 2. NEW: Check karein ki user logged in hai ya nahi
        if (user && user.token) {
          const config = { headers: { Authorization: `Bearer ${user.token}` } };
          const bookingsRes = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/bookings/my-bookings`, config);
          
          // 3. NEW: Check karein ki kya yeh event bookings ki list mein hai
          const alreadyBooked = bookingsRes.data.some(booking => booking.event._id === id);
          setIsBooked(alreadyBooked);
        }
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setIsLoading(false); // Sab kuch fetch hone ke baad loading band karein
      }
    };

    if (id) {
      fetchDetails();
    }
  }, [id, user]); // 'user' ko bhi dependency banayein

  const handleBooking = async () => {
    // ... (Login check waala code bilkul same hai)
    if (!user || !user.token) {
        alert('Please log in...');
        navigate('/login');
        return;
    }
    try {
        // ... (API call ka code bilkul same hai)
        const token = user.token;
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const bookingData = { eventId: id };
        await axios.post('http://localhost:3000/api/bookings', bookingData, config);
        alert('Event booked successfully!');
        setIsBooked(true); // NEW: Booking ke baad button turant update karein
    } catch (error) {
        console.error('Error creating booking:', error);
        alert('Failed to book event. Please try again.');
    }
  };

  if (isLoading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4 mt-8">
      <div className="bg-white shadow-xl rounded-lg overflow-hidden">
        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{event.title}</h1>
          <p className="text-gray-600 mb-6">{event.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">Date & Time</p>
              <p className="text-gray-600">{new Date(event.date).toLocaleString()}</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="font-semibold text-gray-700">Location</p>
              <p className="text-gray-600">{event.location}</p>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <p className="text-3xl font-bold text-green-600">Price: ₹{event.price}</p>
            
            {/* --- NEW: Conditional Button Logic --- */}
            {isBooked ? (
              <button
                disabled
                className="bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold text-lg cursor-not-allowed"
              >
                Already Booked
              </button>
            ) : (
              <button
                onClick={handleBooking}
                className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-green-600 transition-colors"
              >
                Book Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetailsPage;

