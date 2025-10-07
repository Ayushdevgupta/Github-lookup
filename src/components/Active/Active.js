import { useState, useEffect } from "react";
import axios from "axios";
import Particles from "react-particles";
import { loadFull } from "tsparticles";
import { particles } from "../../Assets/particlesjs-config";
import "./Active.scss";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { ClipLoader } from "react-spinners";
import { useInView } from "react-intersection-observer";

const GITHUB_TOKEN = process.env.REACT_APP_GITHUB_TOKEN;

// Helper component for the animated card
const UserCard = ({ user }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const animationClass = inView ? "fade-in-visible" : "fade-in-hidden";

  return (
    <div
      ref={ref}
      className={`col-10 offset-1 col-sm-8 offset-sm-2 col-md-6 offset-md-3 topCard ${animationClass}`}
    >
      <div className="row">
        <div className="col-3">
          <img
            src={user.avatar_url}
            className="userImage"
            alt={`${user.login} avatar`}
          />
        </div>
        <div className="col-9 userInformation">
          <div>
            {user.name}{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={user.html_url}
              className="userLogin"
            >
              {user.login}
            </a>
          </div>
          <div>
            <PersonIcon style={{ fontSize: "22px" }} />
            &nbsp;&nbsp;{user.followers.toLocaleString()}
          </div>
          {user.location && (
            <div>
              <LocationOnIcon style={{ fontSize: "22px" }} />
              &nbsp;&nbsp;{user.location}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main Active Component
const Active = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [visibleUsers, setVisibleUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(10);

  const particlesInit = async (main) => await loadFull(main);

  useEffect(() => {
    // This data fetching logic is already perfect
    const fetchTopUsers = async () => {
      try {
        const searchRes = await axios.get(
          "https://api.github.com/search/users?q=followers:>=1000&per_page=30",
          { headers: { Authorization: `Token ${GITHUB_TOKEN}` } }
        );
        const userPromises = searchRes.data.items.map((user) =>
          axios.get(`https://api.github.com/users/${user.login}`, {
            headers: { Authorization: `Token ${GITHUB_TOKEN}` },
          })
        );
        const userResponses = await Promise.all(userPromises);
        const detailedUsers = userResponses.map((res) => res.data);
        detailedUsers.sort((a, b) => b.followers - a.followers);
        setAllUsers(detailedUsers);
        setVisibleUsers(detailedUsers.slice(0, 10));
      } catch (error) {
        console.error("Error fetching GitHub users:", error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTopUsers();
  }, []);

  const loadMore = () => {
    const newCount = visibleCount + 10;
    setVisibleCount(newCount);
    setVisibleUsers(allUsers.slice(0, newCount));
  };

  if (isLoading) {
    return (
      <div className="sunspotLoader">
        <ClipLoader color={"#36D7B7"} loading={true} size={100} />
      </div>
    );
  }

  // THIS IS THE CORRECTED JSX STRUCTURE
  return (
    <div className="active-page-container">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particles}
        className="particles2"
      />
      <div className="container">
        <div className="row userWrapper">
          {visibleUsers.map((user) => (
            <UserCard user={user} key={user.id} />
          ))}
        </div>
        {visibleCount < allUsers.length && (
          <div className="load-more-container">
            <button onClick={loadMore} className="loadbtn">
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Active;
