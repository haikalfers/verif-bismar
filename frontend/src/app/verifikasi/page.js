"use client";
import { useState } from "react";

export default function VerifikasiPage() {
  const [name, setName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState(""); // YYYY-MM-DD
  const [verifyCode, setVerifyCode] = useState("");
  const [hasil, setHasil] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const API_BASE = (() => {
    if (typeof window === "undefined") return "";
    const host = window.location.hostname;
    const isLocal = host === "localhost" || host === "127.0.0.1";
    return isLocal ? "http://localhost:5000" : `http://${host}:5000`;
  })();

  const handleDownloadPDF = async (pdfPath, fileName) => {
    setDownloading(true);
    try {
      const response = await fetch(`${API_BASE}${pdfPath}`);
      if (!response.ok) throw new Error('Gagal mengunduh PDF');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName || 'sertifikat.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Gagal mengunduh PDF. Silakan coba lagi.');
    } finally {
      setDownloading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi input
    if (!name.trim()) {
      alert("Nama tidak boleh kosong!");
      return;
    }
    if (!dateOfBirth) {
      alert("Tanggal lahir tidak boleh kosong!");
      return;
    }
    if (!verifyCode.trim()) {
      alert("Kode verifikasi tidak boleh kosong!");
      return;
    }

    setLoading(true);
    setHasil(null);

    try {
      const res = await fetch(`${API_BASE}/api/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verify_code: verifyCode.trim(),
          name: name.trim(),
          date_of_birth: dateOfBirth, // format YYYY-MM-DD dari input type=date
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setHasil({ status: "invalid", error: data?.message || "Sertifikat tidak ditemukan" });
      } else {
        setHasil({ status: "valid", detail: data.certificate });
      }
    } catch (err) {
      setHasil({ status: "invalid", error: "Terjadi kesalahan jaringan" });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-500 via-rose-500 to-red-700 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <h1 className="h-heading text-2xl font-bold text-center mb-6">🔍 Verifikasi Sertifikat</h1>

        {/* Form Input */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Nama</label>
            <input
              type="text"
              placeholder="Masukkan nama lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-red-500 outline-none text-gray-900 dark:text-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Tanggal Lahir</label>
            <input
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-red-500 outline-none text-gray-900 dark:text-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Kode Verifikasi</label>
            <input
              type="text"
              placeholder="Masukkan kode verifikasi (8 karakter)"
              value={verifyCode}
              onChange={(e) => setVerifyCode(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-red-500 outline-none text-gray-900 dark:text-gray-100"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow transition"
              disabled={loading}
            >
              {loading ? "Memverifikasi..." : "Verifikasi Sekarang"}
            </button>
          </div>
        </form>

        {/* Hasil Verifikasi */}
        {hasil && (
          <div className="mt-6 p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
            {hasil.status === "valid" ? (
              <div>
                <div className="flex items-center mb-4">
                  <svg className="w-6 h-6 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <p className="font-bold text-lg text-green-600 dark:text-green-400">Sertifikat Terverifikasi</p>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex">
                    <span className="font-semibold w-40">Nama:</span>
                    <span>{hasil.detail?.name}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold w-40">Kategori:</span>
                    <span>{hasil.detail?.category ?? "-"}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold w-40">Judul Sertifikat:</span>
                    <span>{hasil.detail?.certificate_title ?? "-"}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold w-40">Tanggal Terbit:</span>
                    <span>{hasil.detail?.issued_date ? new Date(hasil.detail.issued_date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }) : "-"}</span>
                  </div>
                  <div className="flex">
                    <span className="font-semibold w-40">Instansi:</span>
                    <span>{hasil.detail?.company_name ?? "-"}</span>
                  </div>
                </div>

                {/* PDF Actions */}
                {(hasil.detail?.generated_pdf_path || hasil.detail?.pdf_url) && (
                  <div className="mt-6 pt-4 border-t border-gray-300 dark:border-gray-600">
                    <p className="text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">📄 Dokumen Sertifikat:</p>
                    <div className="flex flex-wrap gap-3">
                      {hasil.detail?.generated_pdf_path && (
                        <>
                          <a
                            href={`${API_BASE}${hasil.detail.generated_pdf_path}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition-colors"
                          >
                            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            Lihat PDF
                          </a>
                          <button
                            onClick={() => handleDownloadPDF(
                              hasil.detail.generated_pdf_path,
                              `Sertifikat_${hasil.detail.name.replace(/\s+/g, '_')}.pdf`
                            )}
                            disabled={downloading}
                            className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            {downloading ? 'Mengunduh...' : 'Download PDF'}
                          </button>
                        </>
                      )}
                      {!hasil.detail?.generated_pdf_path && hasil.detail?.pdf_url && (
                        <a
                          href={hasil.detail.pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition-colors"
                        >
                          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Lihat Sertifikat
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <div className="flex items-center mb-2">
                  <svg className="w-6 h-6 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                  </svg>
                  <p className="font-bold text-lg text-red-600 dark:text-red-400">Data Tidak Ditemukan</p>
                </div>
                {hasil.error && <p className="text-sm mt-2 text-red-600 dark:text-red-400">{hasil.error}</p>}
                <p className="text-sm mt-3 text-gray-600 dark:text-gray-400">
                  Pastikan Nama, Tanggal Lahir, dan Kode Verifikasi yang Anda masukkan sudah benar.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
