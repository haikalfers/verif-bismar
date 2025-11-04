"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import AdminLayout from "@/components/AdminLayout";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalCertificates: 0,
    totalUsers: 0,
    todayVerifications: 0,
    pendingApprovals: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load certificates count
      const certificatesResponse = await fetch("http://localhost:5000/api/certificates");
      if (certificatesResponse.ok) {
        const certificates = await certificatesResponse.json();
        setStats(prevStats => ({
          ...prevStats,
          totalCertificates: certificates.length,
        }));

        // Create recent activities from certificates data
        const activities = certificates.slice(0, 4).map((cert, index) => ({
          id: index + 1,
          action: `Sertifikat "${cert.certificate_title}" ditambahkan`,
          user: "Admin",
          time: new Date(cert.created_at || Date.now()).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            hour: '2-digit',
            minute: '2-digit'
          })
        }));
        setRecentActivities(activities);
      }

      // Mock data for other stats (you can replace with real API calls)
      setStats(prevStats => ({
        ...prevStats,
        totalUsers: 12,
        todayVerifications: Math.floor(Math.random() * 50) + 10,
        pendingApprovals: Math.floor(Math.random() * 10),
      }));

    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Sertifikat",
      value: stats.totalCertificates,
      icon: "📜",
      color: "bg-blue-500",
      change: "+12%",
    },
    {
      title: "Total Pengguna",
      value: stats.totalUsers,
      icon: "👥",
      color: "bg-green-500",
      change: "+5%",
    },
    {
      title: "Verifikasi Hari Ini",
      value: stats.todayVerifications,
      icon: "✅",
      color: "bg-purple-500",
      change: "+8%",
    },
    {
      title: "Menunggu Persetujuan",
      value: stats.pendingApprovals,
      icon: "⏳",
      color: "bg-orange-500",
      change: "-2%",
    },
  ];

  const quickActions = [
    {
      title: "Tambah Sertifikat",
      description: "Tambahkan sertifikat baru ke sistem",
      href: "/admin/certificates/add",
      icon: "➕",
      color: "bg-red-500 hover:bg-red-600",
    },
    {
      title: "Kelola Sertifikat",
      description: "Lihat dan kelola semua sertifikat",
      href: "/admin/certificates",
      icon: "📜",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      title: "Lihat Laporan",
      description: "Analisis dan statistik sistem",
      href: "/admin/reports",
      icon: "📊",
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      title: "Management Template",
      description: "Kelola template sertifikat",
      href: "/admin/templates",
      icon: "📄",
      color: "bg-purple-500 hover:bg-purple-600",
    },
  ];

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Selamat Datang di Dashboard Admin
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Kelola sistem verifikasi sertifikat dengan mudah dan efisien
          </p>
        </motion.div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value.toLocaleString()}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                    {stat.change} dari bulan lalu
                  </p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Aksi Cepat
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickActions.map((action, index) => (
                <Link
                  key={action.title}
                  href={action.href}
                  className={`${action.color} text-white p-4 rounded-lg transition-colors duration-200 block`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{action.icon}</span>
                    <div>
                      <h3 className="font-semibold">{action.title}</h3>
                      <p className="text-sm opacity-90">{action.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Recent Activities */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Aktivitas Terbaru
            </h2>
            <div className="space-y-4">
              {recentActivities.length > 0 ? (
                recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {activity.action}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {activity.user} • {activity.time}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                  Belum ada aktivitas terbaru
                </p>
              )}
            </div>
            <Link
              href="/admin/certificates"
              className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 mt-4 inline-block"
            >
              Lihat semua sertifikat →
            </Link>
          </motion.div>
        </div>

        {/* System Status */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Status Sistem
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Database: Online</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">API: Berfungsi Normal</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Backup: Terjadwal</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
