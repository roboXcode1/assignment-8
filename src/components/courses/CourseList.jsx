"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { toast } from "react-toastify";

export default function CourseList({ courses = [] }) {
  const [searchQuery, setSearchQuery] = useState("");

  const trimmedQuery = searchQuery.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const filteredCourses = normalizedQuery
    ? courses.filter((course) =>
        course.title?.toLowerCase().includes(normalizedQuery)
      )
    : courses;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <label htmlFor="course-search" className="block text-sm font-semibold text-slate-700">
          Search by title
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <input
            id="course-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses..."
            className="w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 shadow-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                toast.info("Search filter cleared.");
              }}
              className="btn btn-outline btn-sm rounded-xl border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              Clear
            </button>
          )}
        </div>
        {trimmedQuery && (
          <p className="text-sm text-slate-500">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        )}
      </div>

      {courses.length === 0 ? (
        <p className="text-slate-500">No courses available.</p>
      ) : filteredCourses.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredCourses.map((course, index) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <Image
                src={course.image}
                alt={course.title}
                width={600}
                height={400}
                className="h-48 sm:h-52 w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-xs font-semibold text-blue-700">
                    {course.category || "Course"}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">{course.title}</h2>
                  <p className="text-sm font-medium text-slate-600">{course.instructor}</p>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {course.duration} &bull; {course.level}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <p className="rounded-lg bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">Rating: {course.rating}</p>
                  <Link
                    href={`/course/${course.id}`}
                    className="btn btn-sm sm:btn-md bg-blue-600 hover:bg-blue-700 text-white border-none rounded-xl"
                  >
                    Course Details
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <p className="text-slate-500">
          No courses found matching &ldquo;{trimmedQuery}&rdquo;.
        </p>
      )}
    </div>
  );
}
