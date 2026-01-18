import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (role: 'investor' | 'advisor') => {
    // This keeps your existing animations but triggers the move
    if (role === 'investor') {
      navigate('/investor');
    } else {
      navigate('/advisor');
    }
  };

  return (
    <div className="your-current-layout">
      {/* Attach these to your "Investor" and "Advisor" buttons */}
      <button onClick={() => handleLogin('investor')}>Login as Investor</button>
      <button onClick={() => handleLogin('advisor')}>Login as Advisor</button>
    </div>
  );
}