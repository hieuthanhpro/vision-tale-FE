"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { chaptersAPI, mediaAPI } from "@/lib/api";

interface Chapter {
  id: string;
  title: string;
  content: string;
  scenes: any[];
}

export default function ChapterDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  const chapterId = params.chapterId as string;

  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeScene, setActiveScene] = useState<number>(0);

  useEffect(() => {
    const fetchChapter = async () => {
      try {
        const response = await chaptersAPI.get(projectId, chapterId);
        setChapter(response.data.data);
      } catch (err) {
        router.push(`/project/${projectId}`);
      } finally {
        setLoading(false);
      }
    };

    fetchChapter();
  }, [projectId, chapterId, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">✨</div>
          <p className="text-xl text-gray-700 font-display">Đang tải chương...</p>
        </div>
      </div>
    );
  }

  if (!chapter) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-gray-700 font-display">Không tìm thấy chương</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <Link href={`/project/${projectId}`} className="flex items-center gap-2 hover:opacity-80">
            <span className="text-xl">←</span>
            <span className="text-3xl">✨</span>
            <h1 className="text-2xl font-bold text-purple-700 font-display">Vision Tale</h1>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-800 font-display">📖 {chapter.title}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="prose max-w-none">
                <p className="text-lg leading-relaxed text-gray-700">
                  {chapter.content}
                </p>
              </div>

              <div className="mt-8 pt-8 border-t-2 border-gray-200">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 font-display">
                  Các cảnh
                </h3>
                {chapter.scenes && chapter.scenes.length > 0 ? (
                  <div className="space-y-4">
                    {chapter.scenes.map((scene: any, i: number) => (
                      <div
                        key={i}
                        onClick={() => setActiveScene(i)}
                        className={`p-4 rounded-lg cursor-pointer transition ${
                          activeScene === i
                            ? "bg-purple-100 border-2 border-purple-500"
                            : "bg-gray-100 hover:bg-gray-200"
                        }`}
                      >
                        <h4 className="font-semibold text-gray-800">🎬 Cảnh {i + 1}</h4>
                        <p className="text-sm text-gray-600">{scene.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">Chưa có cảnh nào</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Scene Viewer */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 font-display">
                Xem cảnh
              </h3>
              {chapter.scenes && chapter.scenes[activeScene] && (
                <div>
                  <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg aspect-video flex items-center justify-center mb-4">
                    <span className="text-6xl">🎬</span>
                  </div>
                  <p className="text-gray-700">
                    {chapter.scenes[activeScene].description}
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6 space-y-3">
              <button className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:shadow-lg transition">
                🎨 Chỉnh sửa cảnh
              </button>
              <button className="w-full py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition">
                🤖 AI Gợi ý
              </button>
              <button className="w-full py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition">
                🎬 Render cảnh
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
