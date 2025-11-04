"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import AdminLayout from "@/components/AdminLayout";

export default function EditCertificate() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    certificate_number: "",
    name: "",
    place_of_birth: "",
    date_of_birth: "",
    certificate_title: "",
    category: "",
    issued_date: "",
    pdf_url: ""
  });

  // Helper: parse date input supporting DD/MM/YYYY or YYYY-MM-DD, return YYYY-MM-DD or null if invalid
  function normalizeDateInput(value) {
    if (!value) return null;
    const v = String(value).trim();
    // If already ISO YYYY-MM-DD and valid
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) {
      const d = new Date(v);
      if (!isNaN(d.getTime())) return v;
      return null;
    }
    // If DD/MM/YYYY
    const m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (m) {
      const dd = parseInt(m[1], 10);
      const mm = parseInt(m[2], 10);
      const yyyy = parseInt(m[3], 10);
      if (mm < 1 || mm > 12 || dd < 1 || dd > 31) return null;
      const iso = `${yyyy}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
      const d = new Date(iso);
      if (!isNaN(d.getTime())) return iso;
      return null;
    }
    return null;
  }

  useEffect(() => {
    if (params.id) {
      loadCertificate();
    }
  }, [params.id]);

  const loadCertificate = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/certificates/${params.id}`);
      if (response.ok) {
        const certificate = await response.json();
        // Format dates for input fields
        const formattedData = {
          ...certificate,
          date_of_birth: certificate.date_of_birth ? new Date(certificate.date_of_birth).toISOString().split('T')[0] : '',
          issued_date: certificate.issued_date ? new Date(certificate.issued_date).toISOString().split('T')[0] : ''
        };
        setFormData(formattedData);
      } else {
        setError("Sertifikat tidak ditemukan");
        window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: 'Sertifikat tidak ditemukan' } }));
      }
    } catch (err) {
      setError("Gagal memuat data sertifikat");
      window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: 'Gagal memuat data sertifikat' } }));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      // Normalize dates before submitting
      const dobISO = normalizeDateInput(formData.date_of_birth);
      const issuedISO = normalizeDateInput(formData.issued_date);
      if (!dobISO || !issuedISO) {
        const msg = !dobISO
          ? "Format Tanggal Lahir tidak valid. Gunakan dd/mm/yyyy atau yyyy-mm-dd."
          : "Format Tanggal Terbit tidak valid. Gunakan dd/mm/yyyy atau yyyy-mm-dd.";
        setError(msg);
        window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: msg } }));
        setSaving(false);
        return;
      }

      const payload = {
        ...formData,
        date_of_birth: dobISO,
        issued_date: issuedISO,
      };

      const response = await fetch(`http://localhost:5000/api/certificates/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'success', message: 'Sertifikat berhasil diperbarui' } }));
        setTimeout(() => {
          router.push('/admin/certificates');
        }, 800);
      } else {
        const msg = data.error || data.message || "Gagal mengupdate sertifikat";
        setError(msg);
        window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: msg } }));
      }
    } catch (err) {
      setError("Terjadi kesalahan koneksi");
      window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: 'Terjadi kesalahan koneksi' } }));
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
        </div>
      </AdminLayout>
    );
  }

  if (error && !formData.id) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <div className="text-red-600 text-lg mb-4">{error}</div>
          <Link
            href="/admin/certificates"
            className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            ← Kembali ke Daftar Sertifikat
          </Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Edit Sertifikat
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Edit data sertifikat: {formData.name}
            </p>
          </div>
          <Link
            href="/admin/certificates"
            className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            ← Kembali
          </Link>
        </motion.div>

        {/* Form */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <motion.div
                className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.div>
            )}

            {/* Info Card */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                    Informasi Sertifikat
                  </h3>
                  <div className="mt-1 text-sm text-blue-700 dark:text-blue-300">
                    <p>ID: {formData.id} | Kode Verifikasi: <span className="font-mono bg-blue-100 dark:bg-blue-800 px-1 rounded">{formData.verify_code}</span></p>
                    <p className="text-xs mt-1">Kode verifikasi tidak dapat diubah</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nomor Sertifikat */}
              <div>
                <label htmlFor="certificate_number" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nomor Sertifikat *
                </label>
                <input
                  type="text"
                  id="certificate_number"
                  name="certificate_number"
                  required
                  value={formData.certificate_number}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Contoh: CERT-2024-001"
                />
              </div>

              {/* Nama */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Nama lengkap penerima sertifikat"
                />
              </div>

              {/* Tempat Lahir */}
              <div>
                <label htmlFor="place_of_birth" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tempat Lahir *
                </label>
                <input
                  type="text"
                  id="place_of_birth"
                  name="place_of_birth"
                  required
                  value={formData.place_of_birth}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Contoh: Jakarta"
                />
              </div>

              {/* Tanggal Lahir */}
              <div>
                <label htmlFor="date_of_birth" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tanggal Lahir *
                </label>
                <input
                  type="date"
                  id="date_of_birth"
                  name="date_of_birth"
                  required
                  value={formData.date_of_birth}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                />
              </div>

              {/* Kategori */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Kategori *
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="">Pilih Kategori</option>
                  <option value="Pendidikan">Pendidikan</option>
                  <option value="Pelatihan">Pelatihan</option>
                  <option value="Sertifikasi">Sertifikasi</option>
                  <option value="Penghargaan">Penghargaan</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              {/* Tanggal Terbit */}
              <div>
                <label htmlFor="issued_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tanggal Terbit *
                </label>
                <input
                  type="date"
                  id="issued_date"
                  name="issued_date"
                  required
                  value={formData.issued_date}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            {/* Judul Sertifikat */}
            <div>
              <label htmlFor="certificate_title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Judul Sertifikat *
              </label>
              <input
                type="text"
                id="certificate_title"
                name="certificate_title"
                required
                value={formData.certificate_title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                placeholder="Contoh: Sertifikat Kelulusan Program Web Development"
              />
            </div>

            {/* URL PDF */}
            <div>
              <label htmlFor="pdf_url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                URL PDF Sertifikat
              </label>
              <input
                type="url"
                id="pdf_url"
                name="pdf_url"
                value={formData.pdf_url || ''}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                placeholder="https://example.com/certificate.pdf"
              />
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Opsional: Link ke file PDF sertifikat
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <Link
                href="/admin/certificates"
                className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Batal
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {saving ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Menyimpan...
                  </div>
                ) : (
                  "Update Sertifikat"
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
