import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import NewsPage from "./pages/NewsPage";
import News from "./components/News";
import Home from "./components/Home";
import Kontak from "./components/Kontak";
import Login from "./components/login"; 
import AdminDashboard from "./pages/AdminDashboard";
import ReporterDashboard from "./pages/ReporterDashboard";
import Create from "./pages/Create"; 

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Halaman utama */}
        <Route
          path="/" 
          element={
            <>
              <Navbar />
              <Home />
              <News />
              <NewsPage />
              <Kontak />
            </>
          }
        />

        {/* Halaman login */}
        <Route path="/login" element={<Login />} />

        {/* Halaman dashboard admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        {/* Halaman dashboard reporter */}
        <Route path="/reporter/dashboard" element={<ReporterDashboard />} />

        {/* Halaman tambah berita (akses dari sidebar Admin) */}
        <Route path="/admin/news" element={<Create />} />
      </Routes>
    </Router>
  );
};

export default App;
