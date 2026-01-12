import React, { useState } from "react";
import "../StudentResult.css";

const StudentResult = () => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    marks: "",
  });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = formData.marks >= 35 ? "Pass" : "Fail";

    if (editId !== null) {
      setStudents(
        students.map((stu, index) =>
          index === editId
            ? { ...formData, result }
            : stu
        )
      );
      setEditId(null);
    } else {
      setStudents([...students, { ...formData, result }]);
    }

    setFormData({ name: "", subject: "", marks: "" });
  };

  const handleEdit = (index) => {
    setFormData(students[index]);
    setEditId(index);
  };

  const handleDelete = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h2>Student Result CRUD</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="marks"
          placeholder="Marks"
          value={formData.marks}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId !== null ? "Update" : "Add"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Subject</th>
            <th>Marks</th>
            <th>Result</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5">No Records Found</td>
            </tr>
          ) : (
            students.map((stu, index) => (
              <tr key={index}>
                <td>{stu.name}</td>
                <td>{stu.subject}</td>
                <td>{stu.marks}</td>
                <td className={stu.result === "Pass" ? "pass" : "fail"}>
                  {stu.result}
                </td>
                <td>
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentResult;
