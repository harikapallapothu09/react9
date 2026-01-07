import { useEffect, useState } from "react";


import './style.css'

function GetStudent() {

    const [students, setStudents] = useState([]);
    useEffect(() => {

        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) =>
                res.json()
            )
            .then((data) => setStudents(data))
    }, [])
    return (
        <>
            <div className="data">
                <h3 className="student-list">Student List</h3>
                {students.map((student)=>(
                    <ul key={student.id} className="card">
                        <p className="name">{student.name}</p>
                        <p className="email">{student.email}</p>
                    </ul>
                ))}
            </div>
        </>
    )
}

export default GetStudent;