
import Image from "next/image"; 
import courseData from "../../dataCourse/course.json";
import PopulerCoursesPage from "@/components/shares/PopulerCoursesPage";
import MotionReveal from "@/components/shares/MotionReveal";

function getPopularCourses() {
  return [...courseData.data]
    .sort((courseA, courseB) => courseB.rating - courseA.rating)
    .slice(0, 3);
}

function getTrendingCourses() {
  const highestRating = Math.max(...courseData.data.map((course) => course.rating));
  return courseData.data.filter((course) => course.rating === highestRating);
}

function getTopInstructors() {
  const instructors = courseData.data.reduce((result, course) => {
    const instructor = result.get(course.instructor) || {
      name: course.instructor,
      totalRating: 0,
      courseCount: 0,
    };

    instructor.totalRating += course.rating;
    instructor.courseCount += 1;
    result.set(course.instructor, instructor);
    return result;
  }, new Map());

  return [...instructors.values()]
    .map((instructor) => ({
      ...instructor,
      averageRating: instructor.totalRating / instructor.courseCount,
    }))
    .sort((instructorA, instructorB) => instructorB.averageRating - instructorA.averageRating)
    .slice(0, 3);
}
 
export default function Home() { 
  const popularCourses = getPopularCourses();
  const trendingCourses = getTrendingCourses();
  const topInstructors = getTopInstructors();
  return (
   <div>
     <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 text-white">
      <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-12 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">

      {/* banner content */}
      <MotionReveal className="flex flex-col gap-6 w-full lg:w-1/2">

        <div>
          <p className="inline-block rounded-full border border-blue-400/30 bg-blue-500/20 px-4 py-1.5 mb-4 text-xs sm:text-sm font-medium text-blue-200">
            New cohort open
          </p>

          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Upgrade Your Skills <br />
            Today
          </h3>

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-xl">
            Learn from Industry Experts. Pick a skill-based program and
            <br className="hidden md:block" />
            start with your first lesson in minutes.
          </p>
        </div>

        {/* buttons */}
        <div className="flex flex-wrap gap-3">
          <button className="btn bg-blue-600 hover:bg-blue-500 text-white border-none rounded-xl px-6 shadow-lg shadow-blue-600/25">
            Explore Courses
          </button>

          <button className="btn bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl px-6">
            See How It Works
          </button>
        </div>

      </MotionReveal>

      {/* banner image */}
      <MotionReveal delay={0.15} className="flex justify-center items-center w-full lg:w-1/2">
        <Image
          src={courseData.data[0].image}
          width={600}
          height={400}
          alt={courseData.data[0].title}
          className="h-auto w-full max-w-xl rounded-2xl object-cover shadow-2xl ring-1 ring-white/15"
        />
      </MotionReveal>

      </div>
    </section> 

    {/* populer courses */} 
    <div className="space-y-6 container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
       <div className="space-y-1">
         <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">Popular Courses</h3>
         <p className="text-sm sm:text-base text-slate-600">Top-rated programs selected to accelerate your learning.</p>
       </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
         {popularCourses.length > 0 ? (
           popularCourses.map((course) => (
             <PopulerCoursesPage key={course.id} courses={course} />
           ))
         ) : (
           <p className="text-slate-500">No courses available.</p>
         )}
      </div>
    </div> 
    {/* trending course */}
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-1">
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">Trending Courses</h3>
        <p className="text-sm sm:text-base text-slate-600">Highest-rated courses learners are taking right now.</p>
      </div>
      {trendingCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {trendingCourses.map((course) => (
            <article key={course.id} className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50/60 p-6 shadow-sm transition hover:shadow-md">
              <h4 className="text-lg font-bold text-slate-900">{course.title}</h4>
              <p className="mt-2 inline-block rounded-lg bg-amber-100 px-2.5 py-1 text-sm font-semibold text-amber-800">Rating: {course.rating}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-slate-500">No trending courses available.</p>
      )}
    </section>  
    {/* Top instructor */}
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-1">
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">Top Instructors</h3>
        <p className="text-sm sm:text-base text-slate-600">Learn directly from experienced educators and builders.</p>
      </div>
      {topInstructors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {topInstructors.map((instructor) => (
            <article key={instructor.name} className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50 to-blue-50/60 p-6 shadow-sm transition hover:shadow-md">
              <h4 className="text-lg font-bold text-slate-900">{instructor.name}</h4>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="rounded-lg bg-indigo-100 px-2.5 py-1 font-semibold text-indigo-800">Average rating: {instructor.averageRating.toFixed(1)}</span>
                <span className="font-medium">Courses: {instructor.courseCount}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-slate-500">No instructors available.</p>
      )}
    </section>
   </div>
  );
}
