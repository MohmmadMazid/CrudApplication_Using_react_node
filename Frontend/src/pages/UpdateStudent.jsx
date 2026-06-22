import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateStudent = () => {
  const [studentdata, setStudentdata] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  const findStudentInfo = async () => {
    try {
      console.log("Fetching student:", id);

      const res = await fetch(`http://localhost:5000/student/${id}`);

      const data = await res.json();

      setStudentdata(data);

      console.log(data);
    } catch (error) {
      console.log("Error fetching student:", error);
    }
  };

  useEffect(() => {
    findStudentInfo();
  }, [id]);

  const handleUpdate = (e) => {
    setStudentdata((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  };

  const handleUpdateSubject = (e) => {
    const updatedSubjects = e.target.value.split(",");
    setStudentdata((prev) => {
      return { ...prev, subjects: updatedSubjects };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("handleSubmit");
    const updatedata = await fetch(`http://localhost:5000/student/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(studentdata),
    });
    // const res = await updatedata.json();
    // console.log(res);
    setStudentdata({
      name: "",
      rollno: "",
      collegeName: "",
      age: "",
      subjects: [],
    });
    navigate("/");
  };
  return (
    <div>
      <h1>User information</h1>

      <div>
        <h1>{studentdata.name}</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="rollno">Student Name</label>
            <input
              type="text"
              name="rollno"
              id="rollno"
              value={studentdata.name}
              onChange={handleUpdate}
            />
          </div>
          <div>
            <label htmlFor="rollno">Student Rollno</label>
            <input
              type="text"
              name="rollno"
              id="rollno"
              value={studentdata.rollno}
              onChange={handleUpdate}
            />
          </div>
          <div>
            <label htmlFor="collegeName">Student College</label>
            <input
              type="text"
              name="collegeName"
              id="collegeName"
              value={studentdata.collegeName}
              onChange={handleUpdate}
            />
          </div>
          <div>
            <label htmlFor="age">Student Age</label>
            <input
              type="number"
              name="age"
              id="age"
              value={studentdata.age}
              onChange={handleUpdate}
            />
          </div>
          <div>
            <label htmlFor="subjects">Student Subjects</label>
            <input
              type="text"
              name="subjects"
              id="subjects"
              value={studentdata.subjects?.join(", ")}
              onChange={handleUpdateSubject}
            />
          </div>
          <div>
            <button type="submit">submit</button>
          </div>
        </form>

        {/* <p>Roll No: {studentdata.rollno}</p>

        <p>College: {studentdata.collegeName}</p>

        <p>Age: {studentdata.age}</p>

        <p>Subjects: {studentdata.subjects?.join(", ")}</p> */}
      </div>
    </div>
  );
};

export default UpdateStudent;
