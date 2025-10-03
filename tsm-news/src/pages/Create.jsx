import { useState } from "react";

const Create = () => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    author: "",
    content: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSaveDraft = () => {
    if (window.confirm("Apakah kamu yakin ingin menyimpan berita ini sebagai draft?")) {
      console.log("Draft disimpan:", formData);
      alert("Berita berhasil disimpan sebagai Draft ✅");
    }
  };

  const handlePublish = () => {
    if (window.confirm("Apakah kamu yakin ingin mempublikasikan berita ini?")) {
      console.log("Berita dipublish:", formData);
      alert("Berita berhasil dipublikasikan 🚀");
    }
  };

  return (
    <div className="div">
      <div className="p-6">
        <h1 className="text-xl font-semibold mb-6">➕ Tambah Berita Baru</h1>

        <form className="bg-white p-6 rounded-lg shadow-md space-y-4">
          {/* Judul */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Judul</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              placeholder="Masukkan judul berita"
            />
          </div>

          {/* Kategori */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Kategori</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
            >
              <option value="">-- Pilih Kategori --</option>
              <option value="Achievement">Achievement</option>
              <option value="Event">Event</option>
              <option value="Business">Business</option>
            </select>
          </div>

          {/* Tanggal */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Tanggal</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              />
          </div>

          {/* Penulis */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Penulis</label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="w-full mt-1 p-2 border rounded-lg"
              placeholder="Masukkan nama penulis"
              />
          </div>

          {/* Isi Berita */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Isi Berita</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="6"
              className="w-full mt-1 p-2 border rounded-lg"
              placeholder="Tulis isi berita..."
            ></textarea>
          </div>

          {/* Upload Gambar */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Upload Gambar</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="mt-1"
            />
          </div>

          {/* Tombol Aksi */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Simpan (Draft)
            </button>
            <button
              type="button"
              onClick={handlePublish}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Publish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;