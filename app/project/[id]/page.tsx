"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { projectsAPI, seradielAPI } from "@/lib/api";

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
  created_at: string;
  chapters: any[];
}

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "chapters" | "videos" | "ai">(
    "overview"
  );
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await projectsAPI.get(projectId);
        setProject(response.data.data);
      } catch (err) {
        router.push("/dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId, router]);

  const handleGetAISuggestion = async () => {
    setAiLoading(true);
    try {
      const response = await seradielAPI.suggestContinuation(projectId);
      setAiSuggestion(response.data.data.suggestion);
    } catch (err: any) {
      setAiSuggestion("Không thể lấy gợi ý. Vui lòng thử lại!");
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">✨</div>
          <p className="text-xl text-gray-700 font-display">Đang tải dự án...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-gray-700 font-display">Không tìm thấy dự án</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 hover:opacity-80"
          >
            <span className="text-2xl">←</span>
            <span className="text-3xl">✨</span>
            <h1 className="text-2xl font-bold text-purple-700 font-display">Vision Tale</h1>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Project Header */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-2 font-display">
            {project.title}
          </h2>
          <p className="text-gray-600 mb-4">{project.description}</p>
          <div className="flex items-center gap-4">
            <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold">
              {project.status === "completed" ? "✅ Hoàn thành" : "🔄 Đang xử lý"}
            </span>
            <span className="text-gray-500">
              Tạo: {new Date(project.created_at).toLocaleDateString("vi-VN")}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 bg-white rounded-xl shadow-md overflow-hidden">
          <div className="flex border-b border-gray-200">
            {[
              { id: "overview", label: "📋 Tổng quan", icon: "📋" },
              { id: "chapters", label: "📚 Chương", icon: "📚" },
              { id: "videos", label: "🎬 Video", icon: "🎬" },
              { id: "ai", label: "🤖 AI Trợ giúp", icon: "🤖" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 px-6 py-4 font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 font-display">
                    Thông tin dự án
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                    <div>
                      <p className="text-gray-600 text-sm">Tiêu đề</p>
                      <p className="text-lg font-semibold text-gray-800">{project.title}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Mô tả</p>
                      <p className="text-gray-700">{project.description}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">ID dự án</p>
                      <p className="font-mono text-sm text-gray-700">{project.id}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Link
                    href={`/project/${projectId}/edit`}
                    className="flex-1 py-3 rounded-lg bg-purple-500 text-white font-semibold hover:bg-purple-600 transition text-center"
                  >
                    ✏️ Chỉnh sửa
                  </Link>
                  <button className="flex-1 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition">
                    🚀 Xuất video
                  </button>
                </div>
              </div>
            )}

            {/* Chapters Tab */}
            {activeTab === "chapters" && (
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 font-display">
                  Các chương
                </h3>
                {project.chapters && project.chapters.length > 0 ? (
                  <div className="space-y-4">
                    {project.chapters.map((chapter: any, i: number) => (
                      <Link
                        key={i}
                        href={`/project/${projectId}/chapter/${chapter.id}`}
                        className="block p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition cursor-pointer"
                      >
                        <h4 className="font-semibold text-gray-800">📖 {chapter.title}</h4>
                        <p className="text-sm text-gray-600">{chapter.description}</p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">Chưa có chương nào. Hãy tạo chương đầu tiên!</p>
                )}
              </div>
            )}

            {/* Videos Tab */}
            {activeTab === "videos" && (
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 font-display">
                  Video xuất bản
                </h3>
                <p className="text-gray-600">Các video sẽ hiển thị tại đây sau khi xuất.</p>
              </div>
            )}

            {/* AI Helper Tab */}
            {activeTab === "ai" && (
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 font-display">
                  🤖 Trợ giúp từ AI
                </h3>
                <p className="text-gray-600 mb-6">
                  Hãy để AI gợi ý cho câu chuyện của bạn
                </p>
                <button
                  onClick={handleGetAISuggestion}
                  disabled={aiLoading}
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:shadow-lg transition disabled:opacity-50"
                >
                  {aiLoading ? "Đang suy nghĩ..." : "Nhận gợi ý"}
                </button>

                {aiSuggestion && (
                  <div className="mt-6 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-3">💡 Gợi ý của AI:</h4>
                    <p className="text-blue-700">{aiSuggestion}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
