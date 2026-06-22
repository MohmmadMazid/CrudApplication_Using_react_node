// import React from "react";

import { useNavigate } from "react-router-dom";

const DeleteButton = ({ id, children }) => {
  const navigate = useNavigate();
  console.log(id);
  const handleDeleteStudent = async () => {
    const res = await fetch(`http://localhost:5000/student/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    console.log(data);
    navigate("/");
  };
  return <button onClick={handleDeleteStudent}>{children}</button>;
};

export default DeleteButton;
