import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "./App.css";

// Import your refactored components
import Home from "./components/Home/Home";
import User from "./components/User/User";
import Navbar from "./components/Navbar/Navbar";
import Active from "./components/Active/Active";
import Trending from "./components/Trending/Trending";
import Timeline from "./components/Timeline/Timeline";

function App() {
  const [userName, setUserName] = useState(null);

  return (
    <div className="App">
      <Navbar />
      <Routes>
        {/* Route syntax is updated for v6 */}
        <Route
          path="/"
          element={<Home setUserNameInApp={setUserName} />} // Prop name is clearer
        />
        <Route path="/user" element={<User userName={userName} />} />
        <Route path="/profile" element={<User userName={userName} />} />
        <Route path="/topUsers" element={<Active />} />
        <Route path="/topRepos" element={<Trending />} />
        <Route path="/timeline" element={<Timeline />} />
      </Routes>
      {/* The hidden link hack is no longer needed and has been removed */}
    </div>
  );
}

export default App;
