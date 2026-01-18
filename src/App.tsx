import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home';
import Login from './pages/login/Login';
import InvestorPage from './pages/investor/Investor';
import AdvisorPage from './pages/advisor/Advisor';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/investor" element={<InvestorPage />} />
        <Route path="/advisor" element={<AdvisorPage />} />
      </Routes>
    </Router>
  );
}

export default App;