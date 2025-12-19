import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const scrollToForm = () => {
    document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">
      {/* School Logo */}
      <motion.a
        href="/"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="absolute top-6 right-4 sm:top-8 sm:right-6 lg:top-8 lg:right-8 z-20 group"
      >
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC5_NkY9YsUuLK9aBoQbRp7sLJKfRGUzp3Ew&s"
          alt="HHT Logo"
          className="h-12 w-auto sm:h-14 lg:h-16 max-w-[100px] sm:max-w-[120px] lg:max-w-[160px] object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
        />
      </motion.a>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20"
            >
              <span className="text-sm">🎓 Trường Cao Đẳng CNC Hà Nội - HHT</span>
            </motion.div>
            
            <h1 className="mb-6 text-white">
              Tuyển sinh Khoa <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">Công nghệ Thông tin</span>
            </h1>
            
            <p className="text-xl mb-8 text-blue-50 max-w-xl">
              Biến đam mê công nghệ của bạn thành sự nghiệp. Tham gia các chương trình đào tạo công nghệ đẳng cấp quốc tế, học hỏi từ những chuyên gia hàng đầu trong môi trường học tập hiện đại.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToForm}
                className="px-8 py-4 bg-white text-blue-600 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Đăng ký tư vấn
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300"
              >
                Khám phá ngành học
              </motion.button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl mb-1">98%</div>
                <div className="text-sm text-blue-100">Tỷ lệ có việc làm</div>
              </div>
              <div>
                <div className="text-3xl mb-1">100+</div>
                <div className="text-sm text-blue-100">Doanh nghiệp đối tác</div>
              </div>
              <div>
                <div className="text-3xl mb-1">20+</div>
                <div className="text-sm text-blue-100">Giảng viên chuyên môn</div>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://raw.githubusercontent.com/sonnb-cell/landing-page/refs/heads/main/25777839333ebc60e52f.jpg"
                alt="Students learning technology"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
            </div>
            
            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-xl p-4 max-w-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💻</span>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Mức lương khởi điểm</div>
                  <div className="text-lg text-gray-900">8-15 triệu/tháng</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}