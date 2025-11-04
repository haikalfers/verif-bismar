"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import AdminLayout from "@/components/AdminLayout";

export default function AddCertificate() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    place_of_birth: "",
    date_of_birth: "",
    certificate_title: "",
    category: "",
    competency_field: "",
    issued_date: "",
    place_of_issue: "",
    company_name: "",
    template_id: ""
  });
  const [categories, setCategories] = useState([]);
  const [catLoading, setCatLoading] = useState(true);
  const [catError, setCatError] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [templates, setTemplates] = useState([]);
  const [templatesLoading, setTemplatesLoading] = useState(true);

  // Load categories from backend
  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setCatLoading(true);
        const res = await fetch("http://localhost:5000/api/certificates/categories");
        if (!res.ok) throw new Error("Gagal memuat kategori");
        const data = await res.json();
        if (!cancelled) setCategories(Array.isArray(data) ? data : []);
      } catch (e) {
        if (!cancelled) setCatError(e.message || "Gagal memuat kategori");
      } finally {
        if (!cancelled) setCatLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  // Load active templates from backend
  useEffect(() => {
    let cancelled = false;
    async function loadTemplates() {
      try {
        setTemplatesLoading(true);
        const res = await fetch("http://localhost:5000/api/templates/active");
        if (!res.ok) throw new Error("Gagal memuat template");
        const data = await res.json();
        if (!cancelled) setTemplates(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Error loading templates:", e);
        if (!cancelled) setTemplates([]);
      } finally {
        if (!cancelled) setTemplatesLoading(false);
      }
    }
    loadTemplates();
    return () => { cancelled = true; };
  }, []);

  // Add new category
  const handleAddCategory = async () => {
    const name = newCategory.replace(/\s+/g, ' ').trim();
    if (!name) return;
    try {
      setCatError("");
      const res = await fetch("http://localhost:5000/api/certificates/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      });
      const data = await res.json();
      if (!res.ok && !data?.category) throw new Error(data?.message || "Gagal membuat kategori");
      const cat = data.category || { id: undefined, name };
      // Update list if not exists
      setCategories((prev) => {
        const exists = prev.some((c) => c.name.toLowerCase() === cat.name.toLowerCase());
        return exists ? prev : [...prev, cat].sort((a,b) => a.name.localeCompare(b.name));
      });
      // Select the newly added category
      setFormData((fd) => ({ ...fd, category: cat.name }));
      setNewCategory("");
      // Toast success/info based on message
      const message = data?.message || "Kategori berhasil ditambahkan";
      window.dispatchEvent(new CustomEvent('toast', { detail: { type: res.ok ? 'success' : 'info', message } }));
    } catch (e) {
      setCatError(e.message || "Gagal membuat kategori");
      window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: e.message || 'Gagal membuat kategori' } }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        ...formData,
      };

      const response = await fetch("http://localhost:5000/api/certificates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        // Show success toast then redirect after a short delay
        window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'success', message: 'Sertifikat berhasil ditambahkan' } }));
        setTimeout(() => {
          router.push('/admin/certificates');
        }, 800);
      } else {
        const msg = data.error || data.message || "Gagal menambahkan sertifikat";
        setError(msg);
        window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: msg } }));
      }
    } catch (err) {
      const msg = err.message || "Terjadi kesalahan koneksi";
      setError(msg);
      window.dispatchEvent(new CustomEvent('toast', { detail: { type: 'error', message: msg } }));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
              Tambah Sertifikat Baru
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Tambahkan sertifikat baru ke dalam sistem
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nama Perusahaan */}
              <div>
                <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nama Perusahaan/Institusi *
                </label>
                <input
                  type="text"
                  id="company_name"
                  name="company_name"
                  required
                  value={formData.company_name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Contoh: PT Teknologi Indonesia"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Akan digunakan untuk generate nomor sertifikat otomatis
                </p>
              </div>

              {/* Template Sertifikat */}
              <div>
                <label htmlFor="template_id" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Template Sertifikat *
                </label>
                <select
                  id="template_id"
                  name="template_id"
                  required
                  value={formData.template_id}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="">{templatesLoading ? 'Memuat template...' : 'Pilih Template'}</option>
                  {templates.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Template akan digunakan untuk auto-generate PDF sertifikat
                </p>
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
                  <option value="">{catLoading ? 'Memuat kategori...' : 'Pilih Kategori'}</option>
                  {categories.map((c) => (
                    <option key={c.id || c.name} value={c.name}>{c.name}</option>
                  ))}
                </select>
                {catError && (
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{catError}</p>
                )}
                {/* Inline add category */}
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="Tambah kategori baru"
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddCategory}
                    className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  >Tambah</button>
                </div>
              </div>

              {/* Bidang Kompetensi - Conditional */}
              {formData.category && formData.category.toLowerCase().includes('kompetensi') && (
                <div>
                  <label htmlFor="competency_field" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Bidang Kompetensi *
                  </label>
                  <input
                    type="text"
                    id="competency_field"
                    name="competency_field"
                    required
                    value={formData.competency_field}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Contoh: Web Development, Keamanan Jaringan"
                  />
                </div>
              )}

              {/* Tempat Terbit */}
              <div>
                <label htmlFor="place_of_issue" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tempat Terbit *
                </label>
                <input
                  type="text"
                  id="place_of_issue"
                  name="place_of_issue"
                  required
                  value={formData.place_of_issue}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Contoh: Jakarta, Bandung"
                />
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
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Akan digunakan untuk generate nomor sertifikat (mm-yyyy)
                </p>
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
                disabled={loading}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Menyimpan...
                  </div>
                ) : (
                  "Simpan Sertifikat"
                )}
              </button>
            </div>
          </form>

          {/* Info */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                  Informasi Penting
                </h3>
                <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
                  <ul className="list-disc list-inside space-y-1">
                    <li>Nomor sertifikat akan dibuat otomatis dengan format: xxx/Perusahaan/mm-yyyy</li>
                    <li>Kode verifikasi akan dibuat otomatis oleh sistem</li>
                    <li>Semua field yang bertanda (*) wajib diisi</li>
                    <li>Nama perusahaan akan disanitasi otomatis untuk nomor sertifikat</li>
                    <li>Jika template dipilih, PDF akan di-generate otomatis</li>
                    <li>Gunakan bulk import untuk menambah banyak sertifikat sekaligus</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
