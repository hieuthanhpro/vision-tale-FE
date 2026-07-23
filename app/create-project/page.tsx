"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { projectsAPI } from "@/lib/api";
import Link from "next/link";

export default function CreateProjectPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await projectsAPI.create({ title, description });
      const projectId = response.data.data.id;
      router.push(`/project/${projectId}`);
    } catch (err: any) {
      setError(err.response?.data?.msg || "Tạo dự án thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80">
            <span className="text-xl">←</span>
            <span className="text-3xl">✨</span>
            <h1 className="text-2xl font-bold text-purple-700 font-display">Vision Tale</h1>
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2 font-display">
            Tạo dự án mới 🎨
          </h2>
          <p className="text-gray-600 mb-8">
            Bắt đầu chuyến phiêu lưu tạo phim của bạn
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                📝 Tên dự án
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ví dụ: Cuộc phiêu lưu của Mèo"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none transition text-lg"
                required
              />
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                ✍️ Mô tả câu chuyện
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tô tả câu chuyện của bạn... Ví dụ: Một chú mèo thông minh đi tìm kho báu bị mất..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none transition text-lg h-32 resize-none"
                required
              />
            </div>

            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">💡 Mẹo:</h4>
              <p className="text-blue-700">
                Càng chi tiết mô tả, AI càng tạo ra phim tuyệt vời. Hãy kể về nhân vật, bối cảnh và những gì xảy ra trong câu chuyện!
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-lg hover:shadow-lg transition disabled:opacity-50"
            >
              {loading ? "Đang tạo..." : "Tạo dự án 🚀"}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t-2 border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-4">Các ý tưởng cho bạn:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "🐉 Công chúa và rồng phiêu lưu",
                "🚀 Chuyến đi vào không gian",
                "🏰 Lâu đài bí ẩn trong rừng",
                "🌊 Cuộc phiêu lưu dưới đại dương",
              ].map((idea, i) => (
                <div key={i} className="p-3 bg-purple-50 rounded-lg text-purple-900">
                  {idea}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
