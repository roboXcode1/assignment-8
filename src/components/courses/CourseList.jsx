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
    <div className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="course-search" className="block font-bold">
          Search by title
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <input
            id="course-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses"
            className="w-full max-w-md rounded-2xl border px-4 py-2 text-md outline-none focus:border-blue-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                toast.info("Search filter cleared.");
              }}
              className="btn btn-outline btn-sm"
            >
              Clear
            </button>
          )}
        </div>
        {trimmedQuery && (
          <p className="text-sm text-gray-500">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        )}
      </div>

      {courses.length === 0 ? (
        <p>No courses available.</p>
      ) : filteredCourses.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course, index) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
              className="overflow-hidden rounded-lg border"
            >
              <Image
                src={course.image}
                alt={course.title}
                width={600}
                height={400}
                className="h-48 w-full object-cover"
              />
              <div className="space-y-2 p-5">
                <h2 className="text-xl font-semibold">{course.title}</h2>
                <p>{course.instructor}</p>
                <p>
                  {course.duration} | {course.level}
                </p>
                <div className="flex items-center justify-between font-bold">
                  <p>Rating: {course.rating}</p>
                  <Link
                    href={`/course/${course.id}`}
                    className="btn btn-primary mt-2"
                  >
                    Course Details
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">
          No courses found matching &ldquo;{trimmedQuery}&rdquo;.
        </p>
      )}
    </div>
  );
}
