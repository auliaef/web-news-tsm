/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";

const Berita = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-r from-red-900 to-red-900 p-24 flex flex-col md:flex-row items-center gap-10 text-white shadow-xl">

      <motion.div
        whileHover={{ y: -10, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="bg-white text-gray-800 rounded-2xl shadow-2xl p-8 w-full">
        <h2 className="text-3xl font-bold mb-4">
          Jurusan TBSM, Cetak Generasi Ahli Otomotif
        </h2>

        <p className="text-lg leading-relaxed mb-4 font-medium">
          Jurusan Teknik Bisnis dan Sepeda Motor (TBSM) di SMK Negeri 8 Jember hadir
          sebagai wadah untuk mencetak generasi muda yang terampil, disiplin, dan siap
          menghadapi tantangan dunia kerja di bidang otomotif.
        </p>

        {showMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-600 mb-5 font-medium">
              Jurusan Teknik dan Bisnis Sepeda Motor (TBSM) di SMKN 8 Jember menjadi salah
              satu program keahlian yang banyak diminati oleh para siswa. Sejak berdirinya,
              jurusan ini konsisten mencetak lulusan yang terampil di bidang otomotif,
              khususnya pada servis dan perawatan sepeda motor, yang saat ini menjadi kebutuhan
              utama masyarakat.
            </p>
            <p className="text-gray-600 mb-5 font-medium">
              Dalam proses pembelajaran, siswa TBSM tidak hanya dibekali teori di kelas, tetapi
              juga praktik langsung di bengkel sekolah yang telah dilengkapi dengan fasilitas memadai.
              Mulai dari perawatan mesin, sistem kelistrikan, hingga teknologi injeksi modern, semua
              diajarkan secara komprehensif agar siswa siap menghadapi tantangan di dunia kerja.
            </p>
            <p className="text-gray-600 mb-5 font-medium">
                Selain itu, SMKN 8 Jember juga menjalin kerja sama dengan berbagai industri otomotif
                dan dealer resmi, seperti bengkel AHASS dan Yamaha, sehingga siswa memiliki kesempatan
                untuk melakukan praktik kerja lapangan (PKL) secara langsung. Hal ini menjadi bekal
                penting bagi mereka untuk memahami budaya kerja industri sekaligus menambah pengalaman
                nyata di lapangan.
            </p>
            <p className="text-gray-600 mb-5 font-medium">
                “Harapan kami, lulusan TBSM tidak hanya siap bekerja di dunia industri, tetapi juga
                mampu menciptakan lapangan kerja sendiri,” ujar salah satu guru produktif TBSM.
                Banyak alumni jurusan ini yang kini bekerja di bengkel resmi maupun membuka usaha
                bengkel mandiri di berbagai daerah.
            </p>
            <p className="text-gray-600 mb-5 font-medium">
                Dengan kurikulum yang terus menyesuaikan perkembangan teknologi kendaraan bermotor,
                jurusan TBSM SMKN 8 Jember berkomitmen untuk mencetak generasi yang kompeten,
                profesional, dan siap bersaing di era modern.
            </p>
          </motion.div>
        )}

        <button
          onClick={() => setShowMore(!showMore)}
          className="mt-4 px-5 py-2 bg-red-950 hover:bg-red-700 text-white font-semibold rounded-full shadow-md transition">
          {showMore ? "Tutup" : "Baca Selengkapnya"}
        </button>
      </motion.div>
    </motion.section>
  );
};

export default Berita;
