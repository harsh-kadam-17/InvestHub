import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home';
import Login from './pages/login/Login';
import Investor from './pages/investor/Investor';
import Advisor from './pages/advisor/Advisor';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/investor" element={<Investor />} />
        <Route path="/advisor" element={<Advisor />} />
      </Routes>
    </Router>
  );
}

export default App;