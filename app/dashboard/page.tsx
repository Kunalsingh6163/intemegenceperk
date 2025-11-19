import React from "react";
import Image from "next/image";
import Aapbar from "../components/appbar/Appbar";
import Sidebar from "../components/sidebar/Sidebar";
import Info from "./Info";

type Course = {
  id: string;
  title: string;
  instructor: string;
  progress: number; // 0 - 100
  lessons: number;
  image: string;
  category?: string;
  description?: string;
};

const sampleCourses: Course[] = [
  {
    id: "c1",
    title: "React for Beginners",
    instructor: "Jane Doe",
    progress: 45,
    lessons: 28,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=60",
    category: "Frontend",
    description: "Build interactive UIs with React and hooks.",
  },
  {
    id: "c2",
    title: "Node.js & Express",
    instructor: "John Smith",
    progress: 10,
    lessons: 18,
    image:
      "https://images.unsplash.com/photo-1526378722916-5c1b1a1f8d8b?w=800&q=60",
    category: "Backend",
    description: "APIs, routing and middleware with Node.js.",
  },
  {
    id: "c3",
    title: "TypeScript Essentials",
    instructor: "Priya Kumar",
    progress: 78,
    lessons: 22,
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=60",
    category: "Language",
    description: "Stronger types for safer apps.",
  },
  {
    id: "c4",
    title: "UI/UX Fundamentals",
    instructor: "Ahmed Khan",
    progress: 0,
    lessons: 12,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=60",
    category: "Design",
    description: "Design thinking and prototyping basics.",
  },
];

function CourseCard({ course }: { course: Course }) {
  return (
    <article className="bg-white rounded-2xl shadow-md overflow-hidden">
      <div className="relative w-full h-40 md:h-48">
        <Image
          src={course.image}
          alt={course.title}
          //   fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 768px) 100vw, 33vw"
          height={150}
          width={150}
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h4 className="text-lg font-semibold">{course.title}</h4>
            <p className="text-xs text-gray-500 mt-1">
              {course.instructor} • {course.lessons} lessons
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-blue-600">
              {course.category}
            </div>
            <div className="text-xs text-gray-500">{course.progress}%</div>
          </div>
        </div>

        <p className="text-sm text-gray-600 mt-3 line-clamp-2">
          {course.description}
        </p>

        <div className="mt-4">
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{ width: `${course.progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between">
            <button className="px-3 py-2 rounded-lg bg-green-600 text-white text-sm">
              Resume
            </button>
            <button className="px-3 py-2 rounded-lg border text-sm">
              Details
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function LMSDashboard({
  courses = sampleCourses,
}: {
  courses?: Course[];
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-6 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6">
        <Sidebar />
        <main className="w-full">
          {/* Hero */}
          <section className="bg-white rounded-2xl p-6 mb-6 shadow-sm flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-extrabold">
                Continue learning
              </h1>
              <p className="text-sm text-gray-600 mt-2">
                Pick up where you left off or try a new course.
              </p>

              <div className="mt-4 flex gap-3">
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white">
                  Browse Courses
                </button>
                <button className="px-4 py-2 rounded-lg border">
                  My Progress
                </button>
              </div>
            </div>

            <div className="w-40 h-40 md:w-48 md:h-48 rounded-xl overflow-hidden relative">
              <Image
                src={courses[0]?.image || "/placeholder.png"}
                alt={courses[0]?.title || "course"}
                fill
                style={{ objectFit: "cover" }}
                sizes="160px"
              />
            </div>
          </section>
          {/* Course Grid */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Your Courses</h3>
              <div className="text-sm text-gray-500">
                {courses.length} courses
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
