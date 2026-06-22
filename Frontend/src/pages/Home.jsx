import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { NavLink } from "react-router-dom";
import DeleteButton from "../components/DeleteButton";

const Home = () => {
  const [students, setStudents] = useState([]);
  async function studentdata() {
    const res = await fetch("http://localhost:5000/student");
    const data = await res.json();
    setStudents(data);
  }
  useEffect(() => {
    studentdata();
  }, []);

  const handleUpdateButton = () => {};
  return (
    <div className="outerdiv">
      <div>
        <Navbar />
      </div>
      This is my Home page
      <div className="maindiv">
        <div className="students">
          {students.map((student) => {
            return (
              <div key={student.rollNo} className="student">
                <h3>{student.name}</h3>
                <p>Roll No: {student.rollno}</p>
                <p>Age: {student.age}</p>
                <p>College: {student.collegeName}</p>
                <p>
                  Subjects:
                  {student.subjects.join(", ")}
                </p>
                <NavLink to={`/student/${student._id}`}>update info</NavLink>
                <DeleteButton id={student._id}>Delete</DeleteButton>
              </div>
            );
          })}
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Home;
