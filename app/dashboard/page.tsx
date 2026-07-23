"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { projectsAPI, authAPI } from "@/lib/api";

interface Project {
  id: string;
  title: string;
  description: string;
  created_at: string;
  status: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const userRes = await authAPI.getProfile();
        setUser(userRes.data.data);

        const projectsRes = await projectsAPI.list();
        setProjects(projectsRes.data.data || []);
      } catch (err) {
        localStorage.removeItem("token");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">✨</div>
          <p className="text-xl text-gray-700 font-display">Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">✨</span>
            <h1 className="text-2xl font-bold text-purple-700 font-display">Vision Tale</h1>
          </div>
          <div className="flex items-center gap-6">
            <div>
              <p className="text-sm text-gray-600">Xin chào 👋</p>
              <p className="font-semibold text-gray-800">{user?.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition font-semibold"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-3 font-display">
            Tạo phim của bạn! 🎬
          </h2>
          <p className="text-gray-600 mb-6">
            Chọn dự án để tiếp tục hoặc tạo một dự án mới
          </p>

          <Link
            href="/create-project"
            className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold hover:shadow-lg transition transform hover:scale-105"
          >
            + Tạo dự án mới
          </Link>
        </section>

        {/* Projects Grid */}
        <section>
          <h3 className="text-2xl font-bold text-gray-800 mb-6 font-display">Các dự án của bạn</h3>

          {projects.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-lg">
              <div className="text-6xl mb-4">🎨</div>
              <h4 className="text-2xl font-bold text-gray-800 mb-2 font-display">
                Chưa có dự án nào
              </h4>
              <p className="text-gray-600 mb-6">
                Bắt đầu tạo dự án đầu tiên của bạn ngay bây giờ!
              </p>
              <Link
                href="/create-project"
                className="inline-block px-6 py-3 rounded-lg bg-purple-500 text-white font-semibold hover:bg-purple-600 transition"
              >
                Tạo dự án
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/project/${project.id}`}
                  className="group"
                >
                  <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition transform hover:scale-105 cursor-pointer h-full">
                    {/* Thumbnail */}
                    <div className="w-full h-40 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center group-hover:from-purple-500 group-hover:to-pink-500 transition">
                      <span className="text-5xl">🎬</span>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 font-display">
                        {project.title}
                      </h4>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Status Badge */}
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                          {project.status === "completed" ? "✅ Hoàn thành" : "🔄 Đang xử lý"}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(project.created_at).toLocaleDateString("vi-VN")}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
