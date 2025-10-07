import { useState, useEffect } from "react";
import axios from "axios";
import Particles from "react-particles";
import { loadFull } from "tsparticles";
import { ClipLoader } from "react-spinners";

import Profile from "./Profile/Profile";
import Pie from "./Charts/Pie";
import Column from "./Charts/Column";
import Area from "./Charts/Area";
import Repo from "./Repo/Repo";
import TimeLine from "../Timeline/Timeline";

import { colors } from "../../Assets/colors";
import { particles } from "../../Assets/particlesjs-config";
import "./User.scss";

const GITHUB_TOKEN = process.env.REACT_APP_GITHUB_TOKEN;
const authHeader = { headers: { Authorization: `Token ${GITHUB_TOKEN}` } };

const User = ({ userName: userProp }) => {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [topRepos, setTopRepos] = useState([]);
  const [areaData, setAreaData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [starData, setStarData] = useState([]);

  const [viewType, setViewType] = useState("stats");
  const [sortBy, setSortBy] = useState("forks");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const particlesInit = async (main) => await loadFull(main);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      setError("No user data found. Please search for a user first.");
      setIsLoading(false);
      return;
    }
    setUser(storedUser);

    const fetchData = async () => {
      try {
        const repoRes = await axios.get(
          `https://api.github.com/users/${storedUser.login}/repos?per_page=100`,
          authHeader
        );
        const allRepos = repoRes.data;
        setRepos(allRepos); // Set the main repo list immediately

        const sortedByStars = [...allRepos].sort(
          (a, b) => b.stargazers_count - a.stargazers_count
        );
        const top5Starred = sortedByStars.slice(0, 5).map((repo) => ({
          label: repo.name,
          y: repo.stargazers_count,
        }));

        const langPromises = allRepos.map((repo) =>
          axios.get(repo.languages_url, authHeader)
        );
        const contribPromises = allRepos.map((repo) =>
          axios.get(`${repo.url}/stats/commit_activity`, authHeader)
        );

        const [langResponses, contribResponses] = await Promise.all([
          Promise.allSettled(langPromises),
          Promise.allSettled(contribPromises),
        ]);

        const langMap = new Map();
        langResponses
          .filter((res) => res.status === "fulfilled")
          .forEach((res) => {
            for (const lang of Object.keys(res.value.data)) {
              langMap.set(lang, (langMap.get(lang) || 0) + 1);
            }
          });
        const sortedLangs = [...langMap.entries()].sort((a, b) => b[1] - a[1]);
        const top5Langs = sortedLangs.slice(0, 5).map(([label, y]) => ({
          label,
          y,
          color: colors[label],
        }));

        const weeklyCommits = new Array(52).fill(0);
        contribResponses
          .filter(
            (res) => res.status === "fulfilled" && res.value.status === 200
          )
          .forEach((res) => {
            res.value.data.forEach((week, i) => {
              weeklyCommits[i] += week.total;
            });
          });
        const maxCommits = Math.max(...weeklyCommits) + 20;
        const weeklyData = weeklyCommits.map((total, i) => ({
          x: i + 1,
          y: maxCommits > 0 ? (total / maxCommits) * 100 : 0,
        }));

        setStarData(top5Starred);
        setPieData(top5Langs);
        setAreaData(weeklyData);
      } catch (err) {
        console.error("Failed to fetch user data:", err);
        setError("Could not fetch user data from GitHub.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const sorted = [...repos].sort((a, b) => b[sortBy] - a[sortBy]);
    setTopRepos(sorted.slice(0, 10));
  }, [sortBy, repos]);

  if (isLoading) {
    return (
      <div className="loaderWrap">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={particles}
          className="particles1"
        />
        <div className="sunspotLoader1">
          <ClipLoader color={"#728AF4"} size={100} />
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="error-container">{error}</div>;
  }

  return (
    <>
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particles}
        className="particles1"
      />
      <div className="outer-container">
        <div className="userProfile row">
          <Profile userName={user} />
          <div className="row">
            <div className="selector col-11 offset-1 col-sm-5 offset-sm-7 col-md-4 offset-md-8">
              <div className="row">
                <div
                  className="col-6 division1"
                  style={{
                    background: viewType === "stats" ? "#728AF4" : "",
                    color: viewType === "stats" ? "black" : "white",
                  }}
                  onClick={() => setViewType("stats")}
                >
                  Statistics
                </div>
                <div
                  className="col-6 division2"
                  style={{
                    background: viewType === "timeline" ? "#728AF4" : "",
                    color: viewType === "timeline" ? "black" : "white",
                  }}
                  onClick={() => setViewType("timeline")}
                >
                  Timeline
                </div>
              </div>
            </div>
          </div>

          {viewType === "stats" && (
            <>
              <div className="col-12 parent">
                {areaData.length > 0 && <Area data={areaData} />}
              </div>
              <div className="col-12 parent">
                {pieData.length > 0 && <Pie pieData={pieData} />}
              </div>
              <div className="col-12 parent">
                {starData.length > 0 && <Column starData={starData} />}
              </div>
              <div className="topRepositories">
                <div className="select row">
                  <div className="header">
                    <div>
                      Top Repositories{" "}
                      <span className="by">by&nbsp;&nbsp;</span>
                    </div>
                    <select
                      onChange={(e) => setSortBy(e.target.value)}
                      value={sortBy}
                      className="form"
                    >
                      <option value="forks">Forks</option>
                      <option value="stargazers_count">Stars</option>
                      <option value="size">Size</option>
                    </select>
                  </div>
                  <div className="row wrapper">
                    {topRepos.map((repo) => (
                      <div className="col-12 col-sm-6 col-md-4" key={repo.id}>
                        <Repo repo={repo} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {viewType === "timeline" && <TimeLine />}
        </div>
      </div>
    </>
  );
};

export default User;
