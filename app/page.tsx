"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12">
        <div className="flex items-center gap-2">
          <span className="text-3xl">✨</span>
          <h1 className="text-2xl md:text-3xl font-bold text-purple-700 font-display">
            Vision Tale
          </h1>
        </div>
        <div className="flex gap-4">
          <Link
            href="/login"
            className="px-6 py-2 rounded-full bg-white text-purple-700 font-semibold hover:bg-purple-50 transition"
          >
            Đăng nhập
          </Link>
          <Link
            href="/signup"
            className="px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:shadow-lg transition"
          >
            Tạo tài khoản
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={`py-20 px-6 md:px-12 text-center transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-6 font-display">
          Biến giấc mơ thành phim hoạt hình
        </h2>
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
          Kể chuyện của riêng bạn với sức mạnh của AI! Tạo ra những bộ phim hoạt hình kỳ diệu từ ý tưởng của bạn chỉ trong vài phút.
        </p>
        <Link
          href="/signup"
          className="inline-block px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-lg font-bold hover:shadow-xl transition transform hover:scale-105"
        >
          Bắt đầu ngay 🚀
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 md:px-12">
        <h3 className="text-4xl font-bold text-center mb-12 text-gray-800 font-display">
          Tính năng tuyệt vời
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: "🎨",
              title: "AI Tạo ảnh",
              desc: "AI sẽ vẽ những hình ảnh xinh đẹp cho câu chuyện của bạn",
            },
            {
              icon: "🎬",
              title: "Tạo phim",
              desc: "Biến ảnh thành những bộ phim hoạt hình mượt mà",
            },
            {
              icon: "🎙️",
              title: "Lồng tiếng",
              desc: "AI sẽ lồng tiếng cho nhân vật của bạn",
            },
            {
              icon: "✍️",
              title: "Viết chuyện",
              desc: "Viết câu chuyện của riêng bạn hoặc dùng AI gợi ý",
            },
            {
              icon: "👥",
              title: "Nhân vật",
              desc: "Tạo và quản lý những nhân vật độc đáo",
            },
            {
              icon: "🌟",
              title: "Chia sẻ",
              desc: "Chia sẻ các bộ phim của bạn với bạn bè",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition transform hover:scale-105"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3 font-display">
                {feature.title}
              </h4>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 md:px-12 bg-white bg-opacity-50">
        <h3 className="text-4xl font-bold text-center mb-12 text-gray-800 font-display">
          Cách hoạt động
        </h3>
        <div className="max-w-4xl mx-auto">
          {[
            { step: "1", title: "Tạo dự án", desc: "Cho AI biết câu chuyện bạn muốn kể" },
            { step: "2", title: "AI tạo tập dàn", desc: "AI sẽ tạo kế hoạch và hình ảnh" },
            { step: "3", title: "Chỉnh sửa", desc: "Bạn có thể chỉnh sửa để hoàn hảo" },
            { step: "4", title: "Xuất phim", desc: "AI tạo bộ phim chuyên nghiệp" },
          ].map((item, i) => (
            <div key={i} className="flex items-center mb-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 text-white flex items-center justify-center text-2xl font-bold flex-shrink-0 font-display">
                {item.step}
              </div>
              <div className="ml-6">
                <h4 className="text-2xl font-bold text-gray-800 font-display mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
              {i < 3 && (
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-12 bg-gradient-to-b from-purple-500 to-transparent ml-8"></div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-6 md:px-12 text-center">
        <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 font-display">
          Sẵn sàng bắt đầu?
        </h3>
        <p className="text-lg text-gray-600 mb-8">
          Tham gia hàng nghìn em nhỏ đang tạo phim hoạt hình tuyệt vời!
        </p>
        <Link
          href="/signup"
          className="inline-block px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-lg font-bold hover:shadow-xl transition transform hover:scale-105"
        >
          Tạo tài khoản miễn phí 🎉
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-6 md:px-12 text-center">
        <p>© 2026 Vision Tale. Tất cả quyền được bảo lưu. 🌟</p>
      </footer>
    </main>
  );
}
