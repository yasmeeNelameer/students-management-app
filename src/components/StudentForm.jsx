import React, { useState, useEffect } from 'react';

export default function StudentForm({ onAdd, onUpdate, editingStudent, onCancel }) {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (editingStudent) {
            setName(editingStudent.name);
            setAge(editingStudent.age);
            setEmail(editingStudent.email);
        } else {
            setName('');
            setAge('');
            setEmail('');
        }
    }, [editingStudent]);

    function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim()) {
            setError('Name is required');
            return;
        }
        if (!age || Number(age) <= 0) {
            setError('Enter a valid age');
            return;
        }
        if (!email.trim() || !email.includes('@')) {
            setError('Enter a valid email');
            return;
        }

        if (editingStudent) {
            onUpdate({ name, age, email });
        } else {
            onAdd({ name, age, email });
        }

        setName('');
        setAge('');
        setEmail('');
        setError('');
    }

    return (
        <div className="bg-white text-red-950 p-6 rounded-xl w-full md:w-[380px] shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-center border-b pb-2">
                {editingStudent ? 'Edit Student' : 'Add Student'}
            </h2>

            {error && <p className="text-red-600 text-sm font-bold mb-3">{error}</p>}

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                    type="text"
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-red-950 text-white placeholder-gray-300 p-2 rounded border border-white outline-none"
                />

                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="bg-red-950 text-white placeholder-gray-300 p-2 rounded border border-white outline-none"
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-red-950 text-white placeholder-gray-300 p-2 rounded border border-white outline-none"
                />

                <div className="flex gap-2 mt-2">
                    <button
                        type="submit"
                        className="flex-1 bg-red-950 text-white py-2 rounded font-bold hover:bg-white hover:text-red-950 border border-red-950 transition duration-300"
                    >
                        {editingStudent ? 'Update' : 'Add'}
                    </button>

                    {editingStudent && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="bg-gray-500 text-white px-4 py-2 rounded font-bold hover:bg-gray-600 transition duration-300"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}