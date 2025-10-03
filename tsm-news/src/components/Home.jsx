/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <section className="relative text-white pt-20">
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src="/images/tsm.jpeg"
            alt="Banner TBSM"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[90vh] px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Jurusan Teknik dan Bisnis Sepeda Motor (TBSM)
        </motion.h1>

        <motion.p
          className="max-w-2xl text-lg text-gray-200 mb-6 drop-shadow-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Menjadi teknisi andal dan wirausaha sukses di bidang otomotif roda dua.
          Dapatkan keterampilan teknis dan bisnis hanya di jurusan TBSM!
        </motion.p>
      </div>
    </section>
  );
};

export default Home;