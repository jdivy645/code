import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Home from './pages/Home.jsx';
import Calculator from './pages/Calculator.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import Certificates from './pages/Certificates.jsx';
import CertificateVerify from './pages/CertificateVerify.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import ChatbotWidget from './components/chatbot/ChatbotWidget.jsx';

export default function App() {
  return (
    <div className="min-h-full flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/certificate/verify" element={<CertificateVerify />} />
          <Route path="/certificate/verify/:certificateId" element={<CertificateVerify />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
