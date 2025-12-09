import { useEffect, useMemo, useState } from "react";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";
import { fetchStudents, createStudent, deleteStudent } from "../api";

const Home = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await fetchStudents();
      setStudents(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (payload) => {
    const { data } = await createStudent(payload);
    setStudents((prev) => [data, ...prev]);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;
    await deleteStudent(id);
    setStudents((prev) => prev.filter((s) => s._id !== id));
  };

  const filtered = useMemo(() => {
    const byName = students.filter((s) =>
      s.name.toLowerCase().includes(search.trim().toLowerCase())
    );
    return byName.sort((a, b) =>
      sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );
  }, [students, search, sortAsc]);

  return (
    <div className="layout">
      <div className="panel">
        <h2>Add Student</h2>
        <StudentForm onSubmit={handleAdd} submitLabel="Add" />
      </div>
      <div className="panel">
        <div className="controls">
          <input
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn secondary" onClick={() => setSortAsc((p) => !p)}>
            Sort {sortAsc ? "A→Z" : "Z→A"}
          </button>
        </div>
        {loading ? <p>Loading...</p> : <StudentTable students={filtered} onDelete={handleDelete} />}
      </div>
    </div>
  );
};

export default Home;

