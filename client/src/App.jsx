import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AttemptPage from './pages/AttemptPage';
import './styles/main.scss';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/assignment/:id" element={<AttemptPage />} />
      </Routes>
    </Router>
  );
}

export default App;
