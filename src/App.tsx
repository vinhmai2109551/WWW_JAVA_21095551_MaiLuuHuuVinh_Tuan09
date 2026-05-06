import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import TourPage from './pages/TourPage';
import MockDataDashboard from './pages/MockDataDashboard';

function App() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/tours" element={<TourPage />} />
      <Route path="/mockdata" element={<MockDataDashboard />} />
      <Route path="*" element={<Navigate to="/auth" replace />} />
    </Routes>
  );
}

export default App;