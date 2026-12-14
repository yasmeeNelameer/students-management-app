import React from 'react';
import StudentItem from './StudentItem';

export default function StudentList({ students, editingStudent, editingId, onEdit, onDelete }) {
    const activeId = editingStudent ? editingStudent.id : editingId;

    if (students.length === 0) {
        return (
            <div className="flex-1 w-full bg-white text-red-950 p-8 rounded-xl font-bold text-center border-2 border-white">
                <h2 className="text-xl mb-1">No students yet</h2>
                <p className="text-gray-500 font-normal text-sm">Add your first student from the form</p>
            </div>
        );
    }

    return (
        <div className="flex-1 w-full flex flex-col gap-3">
            {students.map((student) => (
                <StudentItem
                    key={student.id}
                    student={student}
                    isEditing={student.id === activeId}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}