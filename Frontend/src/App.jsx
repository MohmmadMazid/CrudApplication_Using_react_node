// import "./App.css";
import "./index.css";
import AddStudent from "./pages/AddStudent";
import Home from "./pages/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UpdateStudent from "./pages/UpdateStudent";

function App() {
  return (
    <>
      <Router>
        <div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/addstudent" element={<AddStudent />} />
            <Route path="/student/:id" element={<UpdateStudent />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
