import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function DashboardPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchUserBookings = async () => {
      if (user && user.token) {
        try {
          const config = {
            headers: { Authorization: `Bearer ${user.token}` },
          };
          const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/bookings/my-bookings`, config);
          setBookings(response.data);
        } catch (error) {
          console.error('Failed to fetch bookings:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchUserBookings();
  }, [user]);

  if (loading) {
    return <p className="text-center mt-8">Loading your bookings...</p>;
  }

  return (
    // Main container for the dashboard
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">My Dashboard</h2>

      {/* Card for the bookings section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-4 border-b pb-2">My Booked Events</h3>
        {bookings.length > 0 ? (
          // List container
          <div className="space-y-4">
            {bookings.map((booking) => (
              // Each booking item with flexbox for alignment
              <div key={booking._id} className="flex justify-between items-center p-4 border rounded-md bg-gray-50">
                <div>
                  <p className="font-bold text-lg text-gray-800">{booking.event.title}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(booking.event.date).toLocaleDateString()} at {booking.event.location}
                  </p>
                </div>
                {/* A link to view the event again */}
                <Link to={`/event/${booking.event._id}`} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors">
                  View Event
                </Link>
              </div>
            ))}
          </div>
        ) : (
          // Message when there are no bookings
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">You have not booked any events yet.</p>
            <Link to="/" className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition-colors">
              Browse Events
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;