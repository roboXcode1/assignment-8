import CourseList from "../../../components/courses/CourseList";

async function getCourses() {
  const courseModule = await import("../../../dataCourse/course.json");
  return courseModule.default.data ?? [];
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <main className="container mx-auto space-y-6 px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">All Courses</h1>
        <p className="text-sm sm:text-base text-slate-600">Find the skill you want to build next.</p>
      </div>
      <CourseList courses={courses} />
    </main>
  );
}
