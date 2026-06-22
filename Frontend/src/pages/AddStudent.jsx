import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const navigate = useNavigate();

  const [studentdata, setStudentData] = useState({
    name: "",
    rollno: "",
    collegeName: "",
    age: "",
    subjects: [],
  });

  const handleChange = (e) => {
    setStudentData((prev) => {
      return {
        ...prev,
        [e.target.name]: e.target.value,
      };
    });
  };

  const handleSubject = (e) => {
    const subjects = e.target.value.split(",");

    setStudentData((prev) => {
      return {
        ...prev,
        subjects: subjects,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(studentdata);

    try {
      const studentAlldata = await fetch(
        "http://localhost:5000/student/addstudent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(studentdata),
        },
      );
      console.log("fom is not sumbitted");

      const res = await studentAlldata.json();
      setStudentData({
        name: "",
        rollno: "",
        collegeName: "",
        age: "",
        subjects: [],
      });
    } catch (error) {
      console.log("Error adding student:", error);
    }
    navigate("/");
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={studentdata.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Roll No:</label>
          <input
            type="text"
            name="rollno"
            value={studentdata.rollno}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>College Name:</label>
          <input
            type="text"
            name="collegeName"
            value={studentdata.collegeName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={studentdata.age}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Subjects:</label>
          <input
            type="text"
            value={studentdata.subjects.join(",")}
            onChange={handleSubject}
            placeholder="DSA, DBMS, Python"
          />
        </div>

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
};

export default AddStudent;
