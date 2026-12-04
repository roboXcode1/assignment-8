
import Link from "next/link";
import {
  FaHome,
  FaCompass,
  FaGraduationCap,
  FaBookOpen,
} from "react-icons/fa";

const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-100 px-6 py-12">
      <div className="max-w-2xl w-full text-center">

        {/* Brand */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <div className="bg-indigo-600 text-white p-3 rounded-xl">
            <FaGraduationCap size={25} />
          </div>
          <span className="text-2xl font-extrabold text-gray-900">
            Skill<span className="text-indigo-600">Sphere</span>
          </span>
        </div>

        {/* 404 Illustration */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-indigo-200/40 blur-3xl rounded-full scale-75" />

          <div className="relative flex items-center justify-center gap-2 sm:gap-3">
            <FaBookOpen className="text-indigo-300 text-3xl sm:text-5xl -rotate-12" />

            <h1 className="text-[84px] sm:text-[120px] md:text-[180px] font-black leading-none tracking-tighter bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
              404
            </h1>

            <FaGraduationCap className="text-purple-400 text-3xl sm:text-5xl rotate-12" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-2 rounded-full">
            Oops! Lost Your Learning Path?
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            This Page Is Off the Curriculum!
          </h2>

          <p className="text-gray-500 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            Looks like this page doesn&apos;t exist or has moved.
            Don&apos;t worry! Your learning journey doesn&apos;t stop here.
            Let&apos;s get you back on track.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
          <Link
            href="/"
            className="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none rounded-xl px-8"
          >
            <FaHome />
            Back to Home
          </Link>

          <Link
            href="/courses"
            className="btn bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-xl px-8"
          >
            <FaCompass />
            Explore Courses
          </Link>
        </div>

        {/* Footer */}
        <p className="text-sm text-gray-400 mt-12">
          Keep learning. Keep growing. That&apos;s the SkillSphere way.
        </p>

      </div>
    </main>
  );
};

export default NotFound;
