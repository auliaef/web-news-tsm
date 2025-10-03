import React, { useState } from "react";
import { FaInstagram } from "react-icons/fa";

const Kontak = () => {
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() === "") return;
    console.log("Pesan terkirim:", message);
    setSubmitted(true);
    setMessage("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="w-full bg-gray-50 py-20 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-red-900">Kontak Kami</h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Punya pertanyaan, saran, atau masukan? Silakan hubungi kami melalui kontak di bawah ini.
        </p>
      </div>

      <div className="bg-gradient-to-r from-red-800 via-red-900 to-black text-white 
                      py-10 px-8 flex flex-col md:flex-row justify-between items-center gap-8 
                      rounded-2xl shadow-2xl max-w-5xl mx-auto">

        <div className="flex flex-col gap-3 text-center md:text-left">
          <h3 className="text-2xl font-bold mb-2">Hubungi Kami</h3>
          <p className="text-white/80">📧 Email: <span className="font-medium">email@example.com</span></p>
          <p className="text-white/80">📱 WA: <span className="font-medium">+62 812-3456-7890</span></p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto"
        >
          <input
            type="text"
            placeholder="Tulis masukan kamu..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="px-4 py-2 rounded-xl text-white font-medium w-full sm:w-72 
                       focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-300 
                       shadow-sm transition-all duration-300"
          />
          <button
            type="submit"
            className="bg-red-700 text-white font-semibold px-5 py-2 rounded-xl shadow-md 
                       hover:bg-red-900 active:scale-95 transition-transform duration-300"
          >
            Kirim
          </button>
        </form>
      </div>

      <div className="flex justify-center mt-8">
        <a
          href="https://instagram.com/liasnt.ef"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-red-600 hover:text-red-800 transition-colors duration-300"
        >
          <FaInstagram size={28} />
          <span className="font-medium">Instagram</span>
        </a>
      </div>

      {submitted && (
        <div className="fixed bottom-6 right-6 bg-green-700 text-white px-4 py-2 rounded-full shadow-md animate-bounce">
          Pesan berhasil dikirim!
        </div>
      )}
    </section>
  );
};

export default Kontak;
