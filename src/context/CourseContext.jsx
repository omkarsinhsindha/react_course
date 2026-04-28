import { createContext, useState } from "react";
import { BASE_URL } from "../services/firebase";

export const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    try {
      const res = await fetch(BASE_URL + "courses.json");
      const data = await res.json();

      if (!data) {
        setCourses([]);
        return;
      }

      const arr = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));

      setCourses(arr);
    } catch {
      setCourses([]);
    }
  };

  const addCourse = async (course) => {
    try {
      await fetch(BASE_URL + "courses.json", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(course),
      });
      fetchCourses();
    } catch {}
  };

  const deleteCourse = async (id) => {
    try {
      await fetch(BASE_URL + `courses/${id}.json`, {
        method: "DELETE",
      });
      fetchCourses();
    } catch {}
  };

  const updateCourse = async (id, updatedData) => {
    try {
      await fetch(BASE_URL + `courses/${id}.json`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData),
      });
      fetchCourses();
    } catch {}
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        fetchCourses,
        addCourse,
        deleteCourse,
        updateCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};