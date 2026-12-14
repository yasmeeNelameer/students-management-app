import React from 'react';

export default function StudentItem({ student, isEditing, onEdit, onDelete }) {
    return (
        <div
            className={`w-full bg-white text-red-950 p-4 rounded-xl border-2 transition duration-300 flex justify-between items-center ${isEditing ? 'border-yellow-500' : 'border-white'
                }`}
        >
            <div>
                <h3 className="text-xl font-bold">{student.name}</h3>
                <p className="text-gray-600 text-sm">{student.email}</p>
                <p className="text-gray-800 font-semibold mt-1">Age: {student.age}</p>
            </div>

            <div className="flex gap-2">
                <button
                    onClick={() => onEdit(student)}
                    className="bg-red-950 text-white px-3 py-1 rounded-lg font-bold hover:bg-white hover:text-red-950 border border-red-950 transition duration-300"
                >
                    {isEditing ? 'Editing' : 'Edit'}
                </button>

                <button
                    onClick={() => onDelete(student.id)}
                    className="bg-red-700 text-white px-3 py-1 rounded-lg font-bold hover:bg-white hover:text-red-700 border border-red-700 transition duration-300"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}