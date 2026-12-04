import CourseList from "../../../components/courses/CourseList";

async function getCourses() {
  const courseModule = await import("../../../dataCourse/course.json");
  return courseModule.default.data ?? [];
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <main className="container mx-auto space-y-4 px-4 py-8">
      <h1 className="text-3xl font-bold">All Courses</h1>
      <p className="text-gray-500">Find the skill you want to build next.</p>
      <CourseList courses={courses} />
    </main>
  );
}
