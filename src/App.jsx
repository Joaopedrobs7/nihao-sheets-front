import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Services from './pages/Services';
import CreateService from './pages/CreateService';
import ResetPassword from './pages/ResetPassword'; // Implementar similar ao Login
import Home from './pages/Home'; // Sua página index.html portada

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/services" element={<Services />} />
        <Route path="/novo-servico" element={<CreateService />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;