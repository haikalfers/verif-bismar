"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Variants animasi
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Komponen tombol utama agar konsisten
/**
 * @param {{ href: string, children: React.ReactNode, className?: string }} props
 */
function MainButton({ href, children, className = "" }) {
  return (
    <Link
      href={href}
      className={`inline-block px-6 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition font-semibold tracking-wide focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 ${className}`}
    >
      {children}
    </Link>
  );
}

export default function Home() {
  return (
    <main className="bg-gradient-to-r from-red-200 to-red-500 text-gray-900 dark:text-gray-100 transition-colors duration-500 min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 max-w-7xl mx-auto gap-12">
        {/* Left Content */}
        <motion.div
          className="max-w-xl space-y-7"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200 text-sm font-semibold tracking-wide shadow-sm">
            SELAMAT DATANG DI PORTAL VERIFIKASI SERTIFIKAT
          </span>
          <h1 className="h-heading text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6 md:mb-8 pt-2 md:pt-4">
            Solusi Digital untuk <br />
            <span className="text-white">Dokumen Sertifikat Anda</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-800 dark:text-gray-200 leading-relaxed font-medium mb-8 md:mb-10 max-w-2xl">
            Platform digital yang memudahkan pengelolaan, verifikasi, dan pengunduhan Sertifikat. Membantu lembaga pendidikan dalam memastikan keabsahan dokumen akademik secara efisien.
          </p>
          <MainButton href="/verifikasi">🔍 Verifikasi Sertifikat</MainButton>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="mt-10 md:mt-0 flex justify-center"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src="/students.png"
            alt="Ilustrasi siswa dan siswi sebagai hero section"
            width={520}
            height={420}
            className="drop-shadow-2xl rounded-2xl"
            priority
          />
        </motion.div>
      </section>

      <div className="border-t border-gray-200 dark:border-gray-700 my-0" />

      {/* Features Section */}
      <section className="px-6 md:px-16 py-16 bg-gray-50 dark:bg-gray-800 transition max-w-7xl mx-auto">
        <motion.h2
          className="h-heading text-3xl font-bold text-center mb-10 tracking-tight text-gray-800 dark:text-gray-100"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          Kenapa Memilih Kami?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "⚡ Cepat & Mudah", desc: "Proses verifikasi Sertifikat dilakukan secara instan dan akurat." },
            { title: "🔒 Aman & Terpercaya", desc: "Data dijamin keamanannya dengan teknologi enkripsi terbaru." },
            { title: "🌐 Akses Kapanpun", desc: "Bisa diakses kapan saja dan di mana saja secara online." },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-6 bg-white dark:bg-gray-700 rounded-xl shadow hover:shadow-lg transition border border-gray-100 dark:border-gray-700"
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="border-t border-gray-200 dark:border-gray-700 my-0" />

      {/* Steps Section */}
      <section className="px-6 md:px-16 py-16 bg-white dark:bg-gray-900 transition max-w-7xl mx-auto">
        <motion.h2
          className="h-heading text-3xl font-bold text-center mb-6 tracking-tight text-gray-800 dark:text-gray-100"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          3 Langkah Mudah Memeriksa Sertifikat
        </motion.h2>
        <motion.p
          className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          Ikuti prosedur sederhana berikut untuk memverifikasi keaslian Sertifikat Anda secara cepat dan akurat.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <Image
              src="/graduate.png"
              alt="Ilustrasi lulusan untuk langkah verifikasi"
              width={400}
              height={400}
              className="rounded-2xl shadow-lg"
            />
          </motion.div>

          {/* Steps */}
          <div className="space-y-7">
            {[
              {
                step: "1",
                title: "Masukkan Informasi",
                desc: "Isi kolom dengan Nama, Tanggal Lahir, dan Kode Verifikasi untuk mengakses Data Sertifikat.",
              },
              {
                step: "2",
                title: "Proses Data",
                desc: "Sistem akan memproses informasi Anda secara otomatis dengan cepat dan aman.",
              },
              {
                step: "3",
                title: "Dapatkan Hasil",
                desc: "Jika data valid, sistem akan menampilkan hasil pencarian Data Sertifikat Anda.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-start space-x-4"
                initial="hidden"
                whileInView="visible"
                variants={fadeUp}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg shadow">
                  {item.step}
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  <span className="font-semibold">{item.title}</span> <br />
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-gray-200 dark:border-gray-700 my-0" />

      {/* CTA Section */}
      <section className="px-6 md:px-16 py-16 text-center max-w-7xl mx-auto">
        <motion.h2
          className="h-heading text-3xl font-bold mb-6 tracking-tight text-gray-800 dark:text-gray-100"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          Siap Memulai?
        </motion.h2>
        <motion.p
          className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed"
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          Verifikasi keaslian Sertifikat Anda hanya dengan sekali klik.
        </motion.p>
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          <MainButton href="/verifikasi" className="px-8 py-3 text-lg">🚀 Mulai Verifikasi</MainButton>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-16 py-10 bg-red-600 text-white border-t border-red-700 mt-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Identitas */}
          <div>
            <Image
              src="/logo.png"
              alt="Logo Institusi Indo Bismar"
              width={120}
              height={40}
              className="mb-3"
            />
            <p className="text-sm">
              Portal Verifikasi Sertifikat <br />
              Indo Bismar
            </p>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
              <span className="text-2xl">☰</span> USEFUL LINKS
            </h3>
            <ul className="space-y-3 text-base">
              <li>
                <Link href="/" className="hover:underline hover:text-red-200 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:underline hover:text-red-200 transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/verifikasi" className="hover:underline hover:text-red-200 transition">
                  Service
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:underline hover:text-red-200 transition">
                  Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
              <span className="text-2xl">☰</span> CONTACT US
            </h3>
            <ul className="space-y-4 text-base">
              <li>
                <a 
                  href="https://www.instagram.com/indobismar/?hl=id" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-red-200 transition"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  Instagram
                </a>
              </li>
              <li>
                <a 
                  href="https://www.youtube.com/@PTINDOBISMARGROUP" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-red-200 transition"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  YouTube
                </a>
              </li>
              <li>
                <a 
                  href="https://www.tiktok.com/@officialindobismar" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-red-200 transition"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                  Tik-Tok
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/6283145319592" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-red-200 transition"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 text-center text-sm border-t border-red-700 pt-6">
          &copy; {new Date().getFullYear()} Portal Verifikasi Sertifikat Indo Bismar. Semua hak cipta dilindungi.
        </div>
      </footer>
    </main>
  );
}
