import { useState } from "react";
import { Link, Route, Routes } from "react-router";
import Home from "./Home";
import About from "./About";
import Navbar from "./Navbar";
import Login from "./Login";
import PageNotFound from "./PageNotFound";
import College from "./College";
import Student from "./Student";
import Department from "./Department";
import Details from "./Details";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <div>
        <h1>React Router tutorial</h1>
        <br />
        <Link to={"/"}>Home</Link>
        <br />
        <Link to={"about"}>About</Link>
        
      </div> */}

      {/* <Navbar></Navbar> */}

      <Routes>
        {/* Layouting */}/
        <Route element={<Navbar></Navbar>}>
          <Route path="/" element={<Home></Home>} />
          <Route path="/about" element={<About></About>} />
          <Route path="/login" element={<Login></Login>} />
        </Route>
        {/* NestedcRouting */}
        <Route path="/college" element={<College></College>}>
          <Route path="student" element={<Student></Student>} />
          <Route path="department" element={<Department></Department>} />
          <Route path="details" element={<Details></Details>} />
        </Route>
        <Route path="/*" element={<PageNotFound></PageNotFound>} />
        {/* <Route path="/*" element={<Home></Home>}></Route> */}
      </Routes>
    </>
  );
}

export default App;
