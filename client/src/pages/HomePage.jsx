import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const categories = ['All', 'Music', 'Tech', 'Sports', 'Art', 'Food'];

function HomePage() {
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All'); // NEW: State for category filter

  // NEW: This effect now re-fetches data whenever the selectedCategory changes
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        // Build the URL dynamically based on the selected category
        let url = `${import.meta.env.VITE_API_BASE_URL}/api/events`;
        if (selectedCategory !== 'All') {
          url += `?category=${selectedCategory}`;
        }
        const response = await axios.get(url);
        setEvents(response.data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    fetchEvents();
  }, [selectedCategory]); // Dependency array now includes selectedCategory

  // Client-side search still works on the (potentially pre-filtered) events
  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Upcoming Events</h2>

      {/* --- NEW: Category Filter Buttons --- */}
      <div className="flex justify-center gap-2 mb-6 flex-wrap">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              selectedCategory === category
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search within this category..."
          className="w-full px-4 py-2 border rounded-md"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map(event => (
          <div key={event._id} className="border rounded-lg p-4 shadow-md hover:shadow-lg">
            <Link to={`/event/${event._id}`}>
              <h3 className="text-xl font-semibold text-blue-600 hover:underline">{event.title}</h3>
            </Link>
            <p className="text-gray-600 mt-2">Location: {event.location}</p>
            <p className="text-gray-500 text-sm">Date: {new Date(event.date).toLocaleDateString()}</p>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No events found.</p>
      )}
    </div>
  );
}

export default HomePage;