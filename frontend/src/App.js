import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {

const [students, setStudents] = useState([]);

const fetchStudents = () => {
axios.get("http://localhost:8080/students")
.then((response) => {
setStudents(response.data);
});
};

useEffect(() => {
fetchStudents();
}, []);

return (
<div>

<h1>Student Management System</h1>

<AddStudent refreshStudents={fetchStudents} />

<StudentList students={students} refreshStudents={fetchStudents} />

</div>
);
}

export default App;