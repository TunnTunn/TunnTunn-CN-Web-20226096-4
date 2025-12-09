import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StudentForm from "../components/StudentForm";
import { fetchStudent, updateStudent } from "../api";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchStudent(id);
        setInitial({ name: data.name, age: data.age, class: data.class });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleUpdate = async (payload) => {
    await updateStudent(id, payload);
    navigate("/");
  };

  if (loading) return <p>Loading...</p>;
  if (!initial) return <p>Student not found</p>;

  return (
    <div className="panel">
      <h2>Edit Student</h2>
      <StudentForm initial={initial} onSubmit={handleUpdate} submitLabel="Update" />
    </div>
  );
};

export default EditStudent;

