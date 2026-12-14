import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  function addStudent(data) {
    setStudents((prev) => [...prev, { id: Date.now(), ...data }]);
  }

  function updateStudent(data) {
    setStudents((prev) =>
      prev.map((s) => (s.id === editingStudent.id ? { ...s, ...data } : s))
    );
    setEditingStudent(null);
  }

  function deleteStudent(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingStudent?.id === id) setEditingStudent(null);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Students</h1>
        <p>{students.length} {students.length === 1 ? "student" : "students"}</p>
      </header>

      <div className="layout">
        <StudentForm
          onAdd={addStudent}
          onUpdate={updateStudent}
          editingStudent={editingStudent}
          onCancel={() => setEditingStudent(null)}
        />
        <StudentList
          students={students}
          editingStudent={editingStudent}
          onEdit={setEditingStudent}
          onDelete={deleteStudent}
        />
      </div>
    </div>
  );
}