import React, { useState } from "react";
import axios from "axios";

function AddStudent({ refreshStudents }) {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [course, setCourse] = useState("");

const handleSubmit = (e) => {
e.preventDefault();

const student = { name, email, course };

axios.post("http://localhost:8080/students", student)
.then(() => {
setName("");
setEmail("");
setCourse("");
refreshStudents();
});
};

return (
<div>
<h2>Add Student</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Name"
value={name}
onChange={(e) => setName(e.target.value)}
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>

<input
type="text"
placeholder="Course"
value={course}
onChange={(e) => setCourse(e.target.value)}
/>

<button type="submit">Add Student</button>

</form>
</div>
);
}

export default AddStudent;