import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import AddMovie from './components/AddMovie';
import HomeUser from './components/HomeUser';
import HomeManager from './components/HomeManager';
import Watch from './components/Watch';
import ResetPassword from './components/ResetPassword';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/addmovie" element={<AddMovie />} />
      <Route path="/Homeuser" element={<HomeUser />} />
      <Route path="/watch/:name" element={<Watch />} />
      <Route path="/Homemanager" element={<HomeManager />} />
      <Route path="/reset-password" element={<ResetPassword />} />


    </Routes>
  );
}

export default App;
