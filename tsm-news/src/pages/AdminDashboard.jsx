import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Home, Users, Newspaper, LogOut, Edit, Trash2, User } from "lucide-react";

const AdminDashboard = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-red-900 text-white flex flex-col fixed h-screen shadow-lg">
        <div className="p-6 text-2xl font-bold border-b border-red-700">
          Halaman Admin
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="flex items-center gap-3 w-full text-left px-4 py-2 rounded-lg hover:bg-red-800 transition"
              >
                <Home size={20} /> Beranda
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("/admin/users")}
                className="flex items-center gap-3 w-full text-left px-4 py-2 rounded-lg hover:bg-red-800 transition"
              >
                <Users size={20} /> Pengguna
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("/admin/news")}
                className="flex items-center gap-3 w-full text-left px-4 py-2 rounded-lg hover:bg-red-800 transition"
              >
                <Newspaper size={20} /> Berita
              </button>
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t border-red-700">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-600 transition"
          >
            <LogOut size={18} /> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Beranda</h1>
          <div className="flex items-center space-x-3">
            <span className="text-gray-600">Selamat datang, {user?.role || "Admin"}</span>
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
              <User size={22} />
            </div>
          </div>
        </div>

        {/* Statistik */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <p className="text-gray-500">Total Pengguna</p>
            <p className="text-3xl font-bold text-red-700">5</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <p className="text-gray-500">Berita Diposting</p>
            <p className="text-3xl font-bold text-green-600">500</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">
            <p className="text-gray-500">Sesi Aktif</p>
            <p className="text-3xl font-bold text-red-600">90</p>
          </div>
        </div>

        {/* Tabel Pengguna Terbaru */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4">Pengguna Terbaru</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-sm">
                <th className="px-4 py-2">NAMA</th>
                <th className="px-4 py-2">EMAIL</th>
                <th className="px-4 py-2">PERAN</th>
                <th className="px-4 py-2">STATUS</th>
                <th className="px-4 py-2">AKSI</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">Lubee</td>
                <td className="px-4 py-2">lubee@gmail.com</td>
                <td className="px-4 py-2">Admin</td>
                <td className="px-4 py-2">
                  <span className="px-2 py-1 text-sm bg-green-100 text-green-700 rounded-lg">
                    Aktif
                  </span>
                </td>
                <td className="px-4 py-2 flex gap-2">
                  <button className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                    <Edit size={16} />
                  </button>
                  <button className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
              {/* Tambahkan baris data lainnya */}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
