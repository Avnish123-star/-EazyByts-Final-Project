import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EventDetailsPage from './pages/EventDetailsPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage'; // <-- Added import
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <div>
      <Navbar /> {/* This replaces your H1 and HR for a consistent look on all pages */}
      <main style={{ padding: '20px' }}>
        <Routes>
          {/* Your existing routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/event/:id" element={<EventDetailsPage />} />
          
          {/* New routes for Register and Login */}
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* New route for the Dashboard */}
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;