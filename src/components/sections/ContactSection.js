// src/components/sections/ContactSection.js
import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const formVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, delay: 0.3 } },
};

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatusMessage('Mengirim pesan...');
    setIsSuccess(false);
    setErrors({});

    try {
      const LARAVEL_API_URL = process.env.NEXT_PUBLIC_LARAVEL_API_URL;
      if (!LARAVEL_API_URL) {
        throw new Error("NEXT_PUBLIC_LARAVEL_API_URL is not defined in .env.local");
      }

      const response = await axios.post(`${LARAVEL_API_URL}/contact`, formData);

      setStatusMessage(response.data.message || 'Pesan Anda telah berhasil dikirim!');
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('Error sending contact message:', error);
      setIsSuccess(false);

      if (error.response) {
        if (error.response.status === 422) {
          setErrors(error.response.data.errors);
          setStatusMessage('Ada masalah dengan input Anda. Mohon periksa kembali.');
        } else {
          setStatusMessage(error.response.data.message || 'Terjadi kesalahan saat mengirim pesan.');
        }
      } else if (error.request) {
        setStatusMessage('Tidak dapat terhubung ke server. Mohon coba lagi nanti.');
      } else {
        setStatusMessage('Terjadi kesalahan yang tidak terduga.');
      }
    }
  };

  return (
    <section id="kontak" className="py-20 px-6">
      <motion.div
        className="container mx-auto max-w-4xl bg-gray-800 rounded-lg shadow-xl p-6 md:p-12 mt-8" // p-6 untuk HP
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.h2 variants={sectionVariants} className="text-4xl md:text-5xl font-extrabold text-white mb-8 md:mb-12 text-center"> {/* text-4xl untuk HP */}
          Hubungi Saya
        </motion.h2>
        
        <motion.div
          className="bg-gray-800 rounded-lg shadow-xl p-8 md:p-12"
          variants={formVariants}
        >
          <p className="text-lg mb-4 text-center text-gray-300">
            Saya terbuka untuk peluang baru dan kolaborasi. Jangan ragu untuk menghubungi saya melalui formulir di bawah ini atau melalui media sosial.
          </p>

          <div className="max-w-md mx-auto mt-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Pesan Status */}
              {statusMessage && (
                <div className={`px-4 py-3 rounded relative ${isSuccess ? 'bg-green-100 border border-green-400 text-green-700' : 'bg-red-100 border border-red-400 text-red-700'}`} role="alert">
                  <span className="block sm:inline">{statusMessage}</span>
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">Nama Lengkap</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50" required />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name[0]}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Alamat Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50" required />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email[0]}</p>}
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300">Subjek</label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50" />
                {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject[0]}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">Pesan Anda</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="4" className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50" required></textarea>
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message[0]}</p>}
              </div>
              <div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-300 ease-in-out">
                  Kirim Pesan
                </button>
              </div>
            </form>
          </div>

          <div className="mt-10 text-center space-y-2">
            <h3 className="text-2xl font-bold text-white mb-4">Informasi Lainnya</h3>
            <div className="flex justify-center">
              <p className="text-lg">Email: <a href="mailto:pradithaakaka@gmail.com" className="text-blue-400 hover:underline">pradithaakaka@gmail.com</a></p>
            </div>
            <div className="flex justify-center">
              <p className="text-lg">Telepon: <a href="tel:+6288802309342" className="text-blue-400 hover:underline">+62 888-0230-9342</a></p>
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              <a href="#" className="text-gray-300 hover:text-blue-400">LinkedIn</a>
              <a href="#" className="text-gray-300 hover:text-blue-400">GitHub</a>
              <a href="#" className="text-gray-300 hover:text-blue-400">Twitter</a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
