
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
     <div className="flex flex-col md:flex-row justify-between items-center gap-8 px-8 py-8 bg-indigo-400 min-h-[340px]">

      {/* banner content */}
      <MotionReveal className="flex flex-col gap-5">

        <div>
          <p className="inline-block rounded-2xl bg-amber-100 px-5 py-2 mb-3">
            New cohort open
          </p>

          <h3 className="text-3xl font-bold leading-tight">
            Upgrade Your Skills <br />
            Today
          </h3>

          <p className="mt-3 text-base">
            Learn from Industry Experts. Pick a skill-based program and
            <br className="hidden md:block" />
            start with your first lesson in minutes.
          </p>
        </div>

        {/* buttons */}
        <div className="flex flex-wrap gap-3">
          <button className="btn rounded-2xl">
            Explore Courses
          </button>

          <button className="btn rounded-2xl">
            See How It Works
          </button>
        </div>

      </MotionReveal>

      {/* banner image */}
      <MotionReveal delay={0.15} className="flex justify-center items-center">
        <Image
          src={courseData.data[0].image}
          width={600}
          height={400}
          alt={courseData.data[0].title}
          className="h-auto w-full max-w-xl rounded-xl object-cover"
        />
      </MotionReveal>

    </div> 

    {/* populer courses */} 
    <div className="space-y-2 container mx-auto ">
       <h3 className="text-3xl">Populer Courses</h3> 
      <div className="grid gap-20 grid-cols-3">
         {popularCourses.length > 0 ? (
           popularCourses.map((course) => (
             <PopulerCoursesPage key={course.id} courses={course} />
           ))
         ) : (
           <p>No courses available.</p>
         )}
      </div>
    </div> 
    {/* trending course */}
    <section className="container mx-auto mt-8 space-y-2">
      <h3 className="text-3xl">Trending Courses</h3>
      {trendingCourses.length > 0 ? (
        <div className="grid grid-cols-3 gap-20">
          {trendingCourses.map((course) => (
            <article key={course.id} className="rounded-lg bg-amber-100 p-4">
              <h4 className="font-bold">{course.title}</h4>
              <p>Rating: {course.rating}</p>
            </article>
          ))}
        </div>
      ) : (
        <p>No trending courses available.</p>
      )}
    </section>  
    {/* Top instructor */}
    <section className="container mx-auto mt-8 space-y-2">
      <h3 className="text-3xl">Top Instructors</h3>
      {topInstructors.length > 0 ? (
        <div className="grid grid-cols-3 gap-20">
          {topInstructors.map((instructor) => (
            <article key={instructor.name} className="rounded-lg bg-indigo-100 p-4">
              <h4 className="font-bold">{instructor.name}</h4>
              <p>Average rating: {instructor.averageRating.toFixed(1)}</p>
              <p>Courses: {instructor.courseCount}</p>
            </article>
          ))}
        </div>
      ) : (
        <p>No instructors available.</p>
      )}
    </section>
   </div>
  );
}
