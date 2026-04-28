import { useParams, useNavigate } from "react-router-dom";
import { useCourses } from "../hooks/useCourses";
import { useState, useEffect } from "react";

export default function EditCourse() {
  const { id } = useParams();
  const { courses, updateCourse, fetchCourses } = useCourses();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (courses.length === 0) {
      fetchCourses();
    } else {
      const course = courses.find((c) => c.id === id);
      if (course) {
        setTitle(course.title);
        setPrice(course.price);
      }
    }
  }, [courses, id]);

  const submit = (e) => {
    e.preventDefault();
    updateCourse(id, { title, price: Number(price) });
    navigate("/dashboard");
  };

  return (
    <form onSubmit={submit}>
      <h2>Edit</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <br />

      <input value={price} onChange={(e) => setPrice(e.target.value)} />
      <br />

      <button>Update</button>
    </form>
  );
}