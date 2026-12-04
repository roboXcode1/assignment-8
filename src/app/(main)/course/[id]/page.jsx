import Image from "next/image";
import Link from "next/link";
import courseData from "../../../../dataCourse/course.json";
import EnrollButton from "../../../../components/courses/EnrollButton";

export default async function CourseDetails({ params }) {
  const { id } = await params;
  const course = courseData.data.find((item) => item.id === Number(id));

  if (!course) {
    return <main className="container mx-auto  px-4 py-8">Course not found.</main>;
  }

  return (
    <main className="container mx-auto  grid gap-8 px-4 py-8 md:grid-cols-2">
      <Image
        src={course.image}
        alt={course.title}
        width={600}
        height={400}
        className="h-auto w-full rounded-xl object-cover"
      />
      <section className="space-y-4">
        <p className="text-sm text-gray-500">{course.category}</p>
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <p>{course.description}</p>
        <p>Instructor: {course.instructor}</p>
        <p>{course.duration} | {course.level} | Rating: {course.rating}</p>
        <div className="flex flex-wrap gap-3">
          <EnrollButton courseTitle={course.title} />
          <Link href="/course" className="btn btn-outline">Back to courses</Link>
        </div>
      </section>
    </main>
  );
}
