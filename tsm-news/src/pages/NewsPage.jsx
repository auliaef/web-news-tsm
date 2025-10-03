import React, { useState } from "react";

const NewsPage = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const beritaData = [
    {
      id: 1,
      title: "Diterima Kerja",
      img: "public/images/tsm1.webp",
      shortDesc:
        "ADITYA REZA F., alumni SMKN 8 JEMBER tahun 2025 dari jurusan TBSM...",
      fullDesc: `ADITYA REZA F., alumni SMKN 8 Jember Tahun 2025 dari jurusan TBSM, berhasil membuktikan kualitas
      lulusan dengan diterimanya ia bekerja di YAMAHA INDO PERKASA bahkan sebelum lulus. Prestasi ini menjadi
      bukti nyata bahwa kompetensi yang dibekalkan di sekolah mampu bersaing di dunia kerja. Pihak sekolah
      berharap pencapaian ini bisa menjadi motivasi bagi siswa lain untuk terus berusaha, belajar, dan
      mengembangkan diri agar siap menghadapi dunia industri.`,
    },
    {
      id: 2,
      title: "Juara LKS",
      img: "public/images/tsm3.webp",
      shortDesc:
        "Hafid Fathul Ulum, mendapatkan juara 2 pada LKS DIKMEN KABUPATEN JEMBER 2025...",
      fullDesc: `Hafid Fathul Ulum, mendapatkan juara 2 pada LKS DIKMEN KABUPATEN JEMBER 2025 
      yang dilaksanakan pada bulan Februari 2025, ia mendapatkan juara 2 pada bidang lomba "Motorcycle
      Repair and Maintenance"`,
    },
    {
      id: 3,
      title: "Diterima Kampus Luar Negeri",
      img: "public/images/tsm2.webp",
      shortDesc:
        "AHMAD FAISAL RADITYA, alumni SMKN 8 Jember Tahun 2025 diterima universitas luar negeri...",
      fullDesc: `AHMAD FAISAL RADITYA, alumni SMKN 8 Jember Tahun 2025 dari jurusan TBSM diterima di universitas 
      luar negeri, tepatnya di YUAN ZE UNIVERSITY TAIWAN. Dari sini dapat diketahui bahwa di SMKN 8 Jember tidak
      hanya mempersiapkan diri untuk bersaing di dunia kerja, tetapi juga bersaing di dunia
      pendidikan.`,
    },
  ];

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="bg-gradient-to-b from-red-250 to-red-200 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-10 text-center text-gray-800">
          Achievements
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {beritaData.map((berita, index) => (
            <div
              key={berita.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={berita.img}
                  alt={berita.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4">
                  <h2 className="text-white text-lg font-bold">{berita.title}</h2>
                </div>
              </div>
              <div className="p-4">
                <p
                  className={`text-gray-700 text-sm transition-all duration-300 ${
                    expandedIndex === index ? "line-clamp-none" : "line-clamp-3"
                  }`}
                >
                  {expandedIndex === index ? berita.fullDesc : berita.shortDesc}
                </p>
                <button
                  onClick={() => toggleExpand(index)}
                  className="mt-3 px-4 py-2 bg-red-950 text-white font-semibold rounded-full hover:bg-red-700 transition-colors duration-300"
                >
                  {expandedIndex === index ? "Tutup" : "Baca Selengkapnya"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
