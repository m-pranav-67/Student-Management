// import React, { useState } from 'react'
// import axios from 'axios'

// const allowedDomain="https://jsonplaceholder.typicode.com";
// const api=axios.create({
//     baseURL:allowedDomain
// })

// const Students = () => {
//   const [students, setStudents] = useState([])
//   const [userId, setUserId] = useState('')
//   const [id, setId] = useState('')
//   const [title, setTitle] = useState('')
//   const [completed, setCompleted] = useState('')

//   const getStudents = async () => { const res = await api.get('/todos') 
//     setStudents(res.data)}

//   const addStudent = () => {setStudents([...students, { userId, id, title, completed }])
//     setUserId('')
//     setId('')
//     setTitle('')
//     setCompleted('')
//   }

//   const selectStudent = (s) => {
//     setUserId(s.userId)
//     setId(s.id)
//     setTitle(s.title)
//     setCompleted(String(s.completed))
//   }

//   const updateField = (field, value) => {
//     if (field === 'userId') setUserId(value)
//     if (field === 'title') setTitle(value)
//     if (field === 'completed') setCompleted(value)
//     setStudents(students.map((s) => 
//       String(s.id) === String(id) ? { ...s, [field]: value } : s
//     ))
//   }
//   return (
//     <div className="p-4 flex flex-col gap-4">
//       <div className="flex flex-col gap-2 max-w-sm">
//         <button onClick={getStudents} className="bg-blue-500 text-white p-2 rounded"> Get Students </button>
//         <input placeholder="User ID" value={userId} onChange={(e) => updateField('userId', e.target.value)} className="border p-2 rounded" />
//         <input placeholder="ID" value={id} onChange={(e) => setId(e.target.value)} className="border p-2 rounded" />
//         <input placeholder="Title" value={title} onChange={(e) => updateField('title', e.target.value)}className="border p-2 rounded"/>
//         <input placeholder="Completed (true/false)" value={completed} onChange={(e) => updateField('completed', e.target.value)} className="border p-2 rounded"/>
//         <button onClick={addStudent} className="bg-green-500 text-white p-2 rounded"> Add Student </button>
//       </div>
//       <div className="flex flex-col gap-2">
//         {students.map((s) => ( <div key={s.id} className="flex gap-4 items-center border-b py-1"> <span className="w-12">{s.userId}</span>
//             <span className="w-12">{s.id}</span>
//             <span className="flex-1">{s.title}</span>
//             <span className="w-16">{String(s.completed)}</span>
//             <button onClick={() => selectStudent(s)} className="bg-yellow-500 text-white px-2 py-1 rounded text-xs"> Update </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Students

import axios from "axios";
import { useState } from "react";
import { Button } from "./ui/button";

const allowedDomain = "https://jsonplaceholder.typicode.com";

const api = axios.create({
    baseURL: allowedDomain,
});

// Domain whitelisting
api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL);

    if (url.origin !== allowedDomain) {
        throw new Error("Request to unallowed domain");
    }

    return config;
});

const Students = () => {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [editingId, setEditingId] = useState(null);

    // Get Students
    const getstudents = async () => {
        try {
            const response = await api.get("/users");

            setStudents(response.data);
        } catch (error) {
            console.error("Error fetching students:", error);
            alert("Failed to fetch students");
        }
    };

    // Add Student
    const addstudents = async () => {
        if (!name.trim() || !email.trim()) {
            alert("Please enter both name and email");
            return;
        }

        try {
            const response = await api.post("/users", {
                name: name.trim(),
                email: email.trim(),
            });

            // Assign unique local ID
            const newStudent = {
                ...response.data,
                id: Date.now(),
            };

            setStudents((prevStudents) => [
                ...prevStudents,
                newStudent,
            ]);

            setName("");
            setEmail("");

            alert("Student added successfully!");
        } catch (error) {
            console.error("Error adding student:", error);
            alert("Failed to add student");
        }
    };

    // Select student for editing
    const handleEdit = (student) => {
        setEditingId(student.id);
        setName(student.name);
        setEmail(student.email);
    };

    // Update Student
    const updatestudents = async () => {
        if (editingId === null) {
            alert("Please select a student");
            return;
        }

        if (!name.trim() || !email.trim()) {
            alert("Please enter both name and email");
            return;
        }

        const updatedData = {
            name: name.trim(),
            email: email.trim(),
        };

        try {
            // Newly added students are updated locally
            if (editingId > 10) {
                setStudents((prevStudents) =>
                    prevStudents.map((student) =>
                        student.id === editingId
                            ? {
                                ...student,
                                ...updatedData,
                            }
                            : student
                    )
                );

                setName("");
                setEmail("");
                setEditingId(null);

                alert("Student updated successfully!");
                return;
            }

            // Update existing JSONPlaceholder users
            const response = await api.put(
                `/users/${editingId}`,
                updatedData
            );

            console.log("API response:", response.data);

            setStudents((prevStudents) =>
                prevStudents.map((student) =>
                    student.id === editingId
                        ? {
                            ...student,
                            ...updatedData,
                        }
                        : student
                )
            );

            setName("");
            setEmail("");
            setEditingId(null);

            alert("Student updated successfully!");
        } catch (error) {
            console.error("Update error:", error);

            if (error.response) {
                console.error(
                    "Status:",
                    error.response.status
                );

                console.error(
                    "Response:",
                    error.response.data
                );

                alert(
                    `Update failed! Status: ${error.response.status}`
                );
            } else {
                alert(error.message);
            }
        }
    };

    // Cancel Editing
    const cancelEdit = () => {
        setEditingId(null);
        setName("");
        setEmail("");
    };

    return (
        <div>
            {/* Students Heading */}
            <div className="text-center font-bold italic mt-4 h-fit">
                <p>STUDENTS DATA</p>

                <Button onClick={getstudents}>
                    Get Students
                </Button>
            </div>

            <br />
            <br />

            {/* Student Form */}
            <div className="flex flex-col items-center">
                <input
                    className="ml-4 mb-2 border border-gray-300 rounded-md p-2 bg-white"
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="ml-4 mb-2 border border-gray-300 rounded-md p-2 bg-white"
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {/* Add or Save Changes */}
                {editingId === null ? (
                    <Button onClick={addstudents}>
                        Add Student
                    </Button>
                ) : (
                    <div className="flex gap-2">
                        <Button onClick={updatestudents}>
                            Save Changes
                        </Button>

                        <Button onClick={cancelEdit}>
                            Cancel
                        </Button>
                    </div>
                )}
            </div>

            {/* Student List */}
            <ul className="bg-orange-200 rounded-lg m-4 p-4 w-fit">
                {students.map((student) => (
                    <li
                        key={student.id}
                        className="mb-2"
                    >
                        {student.name} - {student.email}

                        <Button onClick={() => handleEdit(student)}> Update </Button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Students;