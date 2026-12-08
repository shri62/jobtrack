// the list of pages: which url shows which page
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/register';
import Dashboard from './pages/Dashboard';
import SearchDetail from './pages/SearchDetail';
import NotFound from './pages/NotFound';

function App() {
  return (
    <>
      {/* the top bar, shown on every page */}
      <Navbar />

      <main className="container">
        <Routes>
          {/* anyone can see these */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* only logged-in users */}
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/searches/:id" element={<ProtectedRoute><SearchDetail /></ProtectedRoute>} />

          {/* any other url */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
