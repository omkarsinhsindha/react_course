import { useEffect, useState } from "react";
import { useCourses } from "../hooks/useCourses";
import { Link } from "react-router-dom";

export default function Courses() {
  const { courses, fetchCourses } = useCourses();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  let filtered = (courses || []).filter((c) =>
    (c.title || "").toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);

  return (
    <div style={page}>
      <div style={header}>
        <h1 style={{ margin: 0 }}>Courses</h1>
        <p style={sub}>Find something worth learning</p>
      </div>

      <div style={toolbar}>
        <input
          style={input}
          placeholder="Search courses..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select style={input} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="low">Price Low</option>
          <option value="high">Price High</option>
        </select>
      </div>

      <div style={list}>
        {filtered.map((c) => (
          <div key={c.id} style={item}>
            <div>
              <h3 style={{ margin: "0 0 5px" }}>{c.title}</h3>
              <p style={meta}>{c.tag} • {c.level}</p>
            </div>

            <div style={right}>
              <span style={price}>₹{c.price}</span>

              <Link to={`/courses/${c.id}`}>
                <button style={btn}>View</button>
              </Link>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p style={{ textAlign: "center" }}>No courses found</p>
        )}
      </div>
    </div>
  );
}

const page = {
  maxWidth: "900px",
  margin: "40px auto",
  padding: "0 20px",
};

const header = {
  marginBottom: "20px",
};

const sub = {
  color: "#777",
};

const toolbar = {
  display: "flex",
  gap: "10px",
  marginBottom: "25px",
};

const input = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  flex: 1,
};

const list = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const item = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px",
  background: "#fff",
  borderRadius: "8px",
  border: "1px solid #eee",
};

const meta = {
  color: "#888",
  fontSize: "14px",
};

const right = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const price = {
  fontWeight: "bold",
};

const btn = {
  padding: "6px 12px",
  border: "none",
  background: "#111",
  color: "#fff",
  borderRadius: "6px",
};