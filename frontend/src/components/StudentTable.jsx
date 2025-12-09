import { Link } from "react-router-dom";

const StudentTable = ({ students, onDelete }) => {
  if (!students.length) return <p>No students yet.</p>;

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Class</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s._id}>
            <td>{s.name}</td>
            <td>{s.age}</td>
            <td>{s.class}</td>
            <td className="actions">
              <Link to={`/edit/${s._id}`} className="btn secondary">Edit</Link>
              <button className="btn danger" onClick={() => onDelete(s._id, s.name)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StudentTable;

