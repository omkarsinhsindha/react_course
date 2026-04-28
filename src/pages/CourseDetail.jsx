import { useParams } from "react-router-dom";
import { useCourses } from "../hooks/useCourses";
import { useEffect } from "react";

export default function CourseDetail() {
  const { id } = useParams();
  const { courses, fetchCourses } = useCourses();

  useEffect(() => {
    if (courses.length === 0) {
      fetchCourses();
    }
  }, []);

  const course = courses.find((c) => c.id === id);

  if (!course) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>{course.title}</h2>
      <p>₹{course.price}</p>
      <p>{course.tag}</p>
      <p>{course.level}</p>
    </div>
  );
}