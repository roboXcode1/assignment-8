import Image from "next/image";
import Link from "next/link";
import courseData from "../../../../dataCourse/course.json";
import EnrollButton from "../../../../components/courses/EnrollButton";

export default async function CourseDetails({ params }) {
  const { id } = await params;
  const course = courseData.data.find((item) => item.id === Number(id));

  if (!course) {
    return <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center text-slate-600">Course not found.</main>;
  }

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid gap-8 lg:gap-12 md:grid-cols-2 items-center rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
        <Image
          src={course.image}
          alt={course.title}
          width={600}
          height={400}
          className="h-auto w-full rounded-xl object-cover"
        />
        <section className="space-y-4">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{course.category}</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">{course.title}</h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{course.description}</p>
          <p className="text-sm sm:text-base font-semibold text-slate-800">Instructor: {course.instructor}</p>
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="rounded-lg bg-slate-100 px-3 py-1 font-medium text-slate-700">{course.duration}</span>
            <span className="rounded-lg bg-slate-100 px-3 py-1 font-medium text-slate-700">{course.level}</span>
            <span className="rounded-lg bg-amber-50 px-3 py-1 font-semibold text-amber-700">Rating: {course.rating}</span>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <EnrollButton courseTitle={course.title} />
            <Link href="/course" className="btn btn-outline border-slate-300 text-slate-700 hover:bg-slate-100 rounded-xl">Back to Courses</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
