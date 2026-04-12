import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home/Home';
import Scholarships from './pages/Scholarships/Scholarships';
import Commissions from './pages/Commissions/Commissions';
import Jobs from './pages/Jobs/Jobs';
import Showcase from './pages/Showcase/Showcase';
import Programs from './pages/Programs/Programs';
import Events from './pages/Events/Events';
import CalendarPage from './pages/Calendar/Calendar';
import Resources from './pages/Resources/Resources';
import Discord from './pages/Discord/Discord';
import Profile from './pages/Profile/Profile';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/commissions" element={<Commissions />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/events" element={<Events />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/discord" element={<Discord />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Layout>
  );
}
