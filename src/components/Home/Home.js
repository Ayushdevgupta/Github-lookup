import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Particles from "react-particles";
import { loadFull } from "tsparticles";
import { particles } from "../../Assets/particlesjs-config";
import octocat from "../../Assets/octocat.png";
import "./Home.scss";

const GITHUB_TOKEN = process.env.REACT_APP_GITHUB_TOKEN;

const Home = ({ setUserNameInApp }) => {
  const [userName, setUserName] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  const handleInputChange = (e) => {
    setUserName(e.target.value);
    if (error) setError(null);
  };

  const handleSearch = async (e) => {
    if (e.key === "Enter" && userName.trim() !== "") {
      try {
        setError(null);
        const res = await axios.get(
          `https://api.github.com/users/${userName}`,
          { headers: { Authorization: `Token ${GITHUB_TOKEN}` } }
        );
        localStorage.setItem("user", JSON.stringify(res.data));
        setUserNameInApp(res.data);
        navigate("/profile");
      } catch (err) {
        console.error("Error fetching user:", err);
        setError("User not found. Please try again.");
      }
    }
  };

  // This is the updated JSX structure
  return (
    <div className="home-container">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particles}
        className="particles"
      />

      <div className="content-wrapper">
        <h1 className="heading">Github LookUp</h1>
        <img src={octocat} className="octocat" alt="GitHub Octocat" />
        <input
          placeholder="Your Github Id"
          type="text"
          className="textfield"
          value={userName}
          onChange={handleInputChange}
          onKeyDown={handleSearch}
        />
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};

export default Home;
