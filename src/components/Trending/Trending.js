import { useState, useEffect } from "react";
import axios from "axios";
import Particles from "react-particles";
import { loadFull } from "tsparticles";
import { useInView } from "react-intersection-observer"; // Added this import
import { ClipLoader } from "react-spinners";

// MUI v5 Imports
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import StarIcon from "@mui/icons-material/Star";

// Local Asset Imports
import "./Trending.scss";
import fork1 from "../../Assets/fork1.svg";
import { particles } from "../../Assets/particlesjs-config";
import { colors } from "../../Assets/colors";
import { languages } from "../../Assets/languages.js";

const GITHUB_TOKEN = process.env.REACT_APP_GITHUB_TOKEN;

// Sub-component for displaying a single repository card with animation
const RepoCard = ({ repo }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const animationClass = inView ? 'fade-in-visible' : 'fade-in-hidden';

  return (
    <div
      ref={ref}
      className={`col-10 offset-1 col-sm-8 offset-sm-2 col-md-6 offset-md-3 repositories ${animationClass}`}
    >
      <div>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="repositoryName"
        >
          {repo.name}
        </a>
      </div>
      <div className="repoInfo">
        {repo.language && (
          <div
            className="badge languageBadge"
            style={{ backgroundColor: colors[repo.language], color: "black" }}
          >
            {repo.language}
          </div>
        )}
        <div className="badge starBadge">
          <StarIcon style={{ fontSize: "20px" }} />
          &nbsp;&nbsp;{repo.stargazers_count.toLocaleString()}
        </div>
        <div className="badge forkBadge">
          <img src={fork1} alt="Fork icon" />
          &nbsp;&nbsp;{repo.forks_count.toLocaleString()}
        </div>
      </div>
      <div className="desc">{repo.description}</div>
    </div>
  );
};

// Main Trending Component
const Trending = () => {
  const [language, setLanguage] = useState("javascript");
  const [allRepos, setAllRepos] = useState([]);
  const [visibleRepos, setVisibleRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(10);

  const particlesInit = async (main) => await loadFull(main);

  useEffect(() => {
    // This data fetching logic is already perfect
    const getTopRepositories = async () => {
      if (!language) return;
      setIsLoading(true);
      try {
        const res = await axios.get(
          `https://api.github.com/search/repositories?q=language:${language}&sort=stars&order=desc`,
          { headers: { Authorization: `Token ${GITHUB_TOKEN}` } }
        );
        setAllRepos(res.data.items);
        setVisibleRepos(res.data.items.slice(0, 10));
        setVisibleCount(10);
      } catch (e) {
        console.error("Failed to fetch repositories:", e);
      } finally {
        setIsLoading(false);
      }
    };
    getTopRepositories();
  }, [language]);

  const handleLanguageChange = (event, newValue) => {
    setLanguage(newValue);
  };

  const loadMore = () => {
    const newCount = visibleCount + 10;
    setVisibleCount(newCount);
    setVisibleRepos(allRepos.slice(0, newCount));
  };

  if (isLoading) {
    return (
      <div className="sunspotLoader">
        <ClipLoader color={"#728AF4"} size={100} />
      </div>
    );
  }
  
  // This is the updated JSX layout
  return (
    <div className="trending-page-container">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particles}
        className="particles3"
      />
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-8 offset-md-2 col-lg-6 offset-lg-3">
            <Autocomplete
              className="autocomplete"
              options={languages}
              value={language}
              onChange={handleLanguageChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Search Language..."
                  variant="standard"
                  className="textfield1"
                />
              )}
            />
          </div>
        </div>

        <div className="row repoWrapper">
          {visibleRepos.map((repo, i) => (
            <RepoCard repo={repo} key={repo.id} />
          ))}
        </div>
        
        {visibleCount < allRepos.length && (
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

export default Trending;