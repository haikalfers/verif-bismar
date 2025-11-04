"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import AdminLayout from "@/components/AdminLayout";

function formatDateInput(date) {
  if (!date) return "";
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toLocalDateString(date) {
  try {
    return new Date(date).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });
  } catch (_) {
    return String(date || "");
  }
}

function downloadCSV(filename, rows) {
  const processRow = (row) =>
    row
      .map((val) => {
        const inner = val == null ? "" : String(val).replace(/"/g, '""');
        if (/[",\n]/.test(inner)) return `"${inner}"`;
        return inner;
      })
      .join(",");
  const csvContent = [
    [
      "Nomor Sertifikat",
      "Nama",
      "Perusahaan",
      "Kategori",
      "Judul Sertifikat",
      "Tanggal Terbit",
      "Kode Verifikasi",
      "Template",
      "PDF"
    ],
    ...rows.map((r) => [
      r.certificate_number,
      r.name,
      r.company_name,
      r.category,
      r.certificate_title,
      r.issued_date,
      r.verify_code,
      r.template_id ?? "",
      r.generated_pdf_path ? "YA" : "-",
    ]),
  ]
    .map(processRow)
    .join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function ReportsPage() {
  const [certificates, setCertificates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [company, setCompany] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        // NOTE: Using same base URL pattern as other admin pages for consistency
        const [certRes, catRes] = await Promise.all([
          fetch("http://localhost:5000/api/certificates"),
          fetch("http://localhost:5000/api/certificates/categories"),
        ]);
        if (!certRes.ok) throw new Error("Gagal memuat data sertifikat");
        if (!catRes.ok) throw new Error("Gagal memuat kategori");
        const [certData, catData] = await Promise.all([
          certRes.json(),
          catRes.json(),
        ]);
        if (!mounted) return;
        setCertificates(Array.isArray(certData) ? certData : []);
        setCategories(Array.isArray(catData) ? catData : []);
      } catch (e) {
        if (!mounted) return;
        setError(e?.message || "Terjadi kesalahan memuat data");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const companies = useMemo(() => {
    const set = new Set();
    certificates.forEach((c) => {
      const name = (c.company_name || "").trim();
      if (name) set.add(name);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, "id"));
  }, [certificates]);

  const filtered = useMemo(() => {
    const from = fromDate ? new Date(fromDate + "T00:00:00") : null;
    const to = toDate ? new Date(toDate + "T23:59:59") : null;

    return certificates.filter((c) => {
      // date filter
      const issued = c.issued_date ? new Date(c.issued_date) : null;
      if (from && (!issued || issued < from)) return false;
      if (to && (!issued || issued > to)) return false;

      // company filter
      if (company && String(c.company_name || "") !== company) return false;

      // category filter
      if (category && String(c.category || "") !== category) return false;

      return true;
    });
  }, [certificates, fromDate, toDate, company, category]);

  const kpis = useMemo(() => {
    const total = filtered.length;

    // Total this month
    const now = new Date();
    const m = now.getMonth();
    const y = now.getFullYear();
    const thisMonth = filtered.filter((c) => {
      const d = c.issued_date ? new Date(c.issued_date) : null;
      return d && d.getMonth() === m && d.getFullYear() === y;
    }).length;

    // With PDF
    const withPDF = filtered.filter((c) => !!c.generated_pdf_path).length;

    // Unique companies
    const uniqueCompanies = new Set(filtered.map((c) => c.company_name).filter(Boolean)).size;

    return {
      total,
      thisMonth,
      withPDF,
      uniqueCompanies,
    };
  }, [filtered]);

  const distByCategory = useMemo(() => {
    const map = new Map();
    filtered.forEach((c) => {
      const key = c.category || "(Tanpa Kategori)";
      map.set(key, (map.get(key) || 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [filtered]);

  const distByCompany = useMemo(() => {
    const map = new Map();
    filtered.forEach((c) => {
      const key = c.company_name || "(Tanpa Perusahaan)";
      map.set(key, (map.get(key) || 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10);
  }, [filtered]);

  return (
    <AdminLayout>
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Laporan
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Analisis dan ringkasan data sertifikat berdasarkan perusahaan, kategori, dan periode.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Dari Tanggal
              </label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sampai Tanggal
              </label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                min={fromDate || undefined}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Perusahaan
              </label>
              <select
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Semua</option>
                {companies.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Semua</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={() => downloadCSV(`laporan-sertifikat-${formatDateInput(new Date())}.csv`, filtered)}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm"
            >
              ⬇️ Export CSV
            </button>
            {(fromDate || toDate || company || category) && (
              <button
                onClick={() => { setFromDate(""); setToDate(""); setCompany(""); setCategory(""); }}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-100 rounded-lg text-sm"
              >
                Reset Filter
              </button>
            )}
            {loading && (
              <span className="text-sm text-gray-500 dark:text-gray-400">Memuat data…</span>
            )}
            {error && (
              <span className="text-sm text-red-600 dark:text-red-400">{error}</span>
            )}
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[{
            title: "Total Sertifikat",
            value: kpis.total,
            icon: "📜",
            color: "bg-blue-500",
          },{
            title: "Terbit Bulan Ini",
            value: kpis.thisMonth,
            icon: "🗓️",
            color: "bg-purple-500",
          },{
            title: "Memiliki PDF",
            value: kpis.withPDF,
            icon: "📄",
            color: "bg-green-500",
          },{
            title: "Perusahaan Unik",
            value: kpis.uniqueCompanies,
            icon: "🏢",
            color: "bg-orange-500",
          }].map((stat, idx) => (
            <motion.div
              key={stat.title}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * idx }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{Number(stat.value || 0).toLocaleString()}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Distributions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Distribusi per Kategori</h2>
            <div className="space-y-3">
              {distByCategory.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400">Tidak ada data</p>
              )}
              {distByCategory.map(([name, count]) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{name}</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top 10 Perusahaan</h2>
            <div className="space-y-3">
              {distByCompany.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400">Tidak ada data</p>
              )}
              {distByCompany.map(([name, count]) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{name}</span>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Table */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Rincian Sertifikat</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{filtered.length.toLocaleString()} data</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-300">Nomor</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-300">Nama</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-300">Perusahaan</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-300">Kategori</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-300">Judul</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-300">Terbit</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-300">Kode</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-600 dark:text-gray-300">PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-4 py-2 text-gray-900 dark:text-white whitespace-nowrap">{c.certificate_number}</td>
                    <td className="px-4 py-2 text-gray-700 dark:text-gray-300 whitespace-nowrap">{c.name}</td>
                    <td className="px-4 py-2 text-gray-700 dark:text-gray-300 whitespace-nowrap">{c.company_name}</td>
                    <td className="px-4 py-2 text-gray-700 dark:text-gray-300 whitespace-nowrap">{c.category || '-'}</td>
                    <td className="px-4 py-2 text-gray-700 dark:text-gray-300">{c.certificate_title}</td>
                    <td className="px-4 py-2 text-gray-700 dark:text-gray-300 whitespace-nowrap">{toLocalDateString(c.issued_date)}</td>
                    <td className="px-4 py-2 text-gray-700 dark:text-gray-300 whitespace-nowrap">{c.verify_code}</td>
                    <td className="px-4 py-2 text-gray-700 dark:text-gray-300 whitespace-nowrap">
                      {c.generated_pdf_path ? (
                        <a
                          href={`http://localhost:5000${c.generated_pdf_path}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-red-600 dark:text-red-400 hover:underline"
                        >
                          Unduh
                        </a>
                      ) : (
                        <span className="text-xs text-gray-500">-</span>
                      )}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                      Tidak ada data untuk filter saat ini
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
