import { useState, useEffect } from "react";
import Navbar from "./Projects/Experiment_01/Navbar";
import Dashboard from "./Projects/Experiment_01/Dashboard";
import UserContext from "./Projects/Experiment_01/UserContext";
export default function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("");
  const [enrolledCount, setEnrolledCount] = useState(0);


  useEffect(() => {

    console.log(
      `Enrollment updated. Total courses: ${enrolledCount}`
    );

  }, [enrolledCount]);

  const user = {
    name,
    email,
    program,
  };

  return (
    <div>

      <h1>SkillNest</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Program"
        value={program}
        onChange={(e) => setProgram(e.target.value)}
      />

      <br /><br />
      {/* 
      <Navbar />

      <Dashboard user={user} /> */}

      <UserContext.Provider
        value={{
          user,
          enrolledCount,
          setEnrolledCount,
        }}
      >

        <Navbar />

        <Dashboard />

      </UserContext.Provider>

    </div>
  );
}