import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Pages/Login';
import Signup from './Pages/SignUp';
import StoreList from './Pages/StoreList';
import StoreOwnerDashboard from './Pages/StoreOwnerDashboard';
import Dashboard from './Pages/Dashboard';
import Home from './Pages/Home';
import AdminHome from './Pages/AdminHome';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin-stores" element={<AdminHome />} />
        <Route path="/stores" element={<StoreList />} />
        <Route path="/store-owner" element={<StoreOwnerDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
