import { useState, useEffect } from "react";
import axios from "axios";
import { formatDistanceToNow } from "date-fns";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { ClipLoader } from "react-spinners";
import { TypeAnimation } from "react-type-animation"; // Correct import

import WorkIconUrl from "../../Assets/work.svg";
import "./Timeline.css";

const GITHUB_TOKEN = process.env.REACT_APP_GITHUB_TOKEN;

// Helper component to generate the event message
const EventMessage = ({ event }) => {
  // ... (this part is already correct)
  const eventMap = {
    WatchEvent: "starred",
    ForkEvent: "forked",
    PublicEvent: "made public",
    CreateEvent: "created repository",
    PullRequestEvent: "opened a pull request in",
    PushEvent: "pushed a commit to",
  };
  const actionText = eventMap[event.type] || event.type;
  if (event.type === "ForkEvent") {
    return (
      <>
        forked{" "}
        <a href={event.payload.forkee.html_url} className="actorlink">
          {event.payload.forkee.full_name}
        </a>{" "}
        from{" "}
        <a href={`https://github.com/${event.repo.name}`} className="actorRepo">
          {event.repo.name}
        </a>
      </>
    );
  }
  return (
    <>
      {actionText}{" "}
      <a href={`https://github.com/${event.repo.name}`} className="actorRepo">
        {event.repo.name}
      </a>
    </>
  );
};

function TimelineComponent() {
  const [activity, setActivity] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // ... (this part is already correct)
    const fetchData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
          throw new Error("User not found in local storage.");
        }
        const res = await axios.get(
          `https://api.github.com/users/${user.login}/received_events?page=1`,
          { headers: { Authorization: `Token ${GITHUB_TOKEN}` } }
        );
        setActivity(res.data);
      } catch (e) {
        console.error("Failed to fetch timeline data:", e);
        setError("Could not load activity feed.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="loader-container">
        <ClipLoader color={"#728af4"} size={50} />
      </div>
    );
  }

  if (error) {
    return <div className="error-container">{error}</div>;
  }

  return (
    <div>
      <div className="col-12">
        <h3 className="second-heading" style={{ marginTop: "20px" }}>
          Contribution Activity
        </h3>
        <div className="typical">
          {/* This is the corrected part */}
          <TypeAnimation
            sequence={[
              "Commits",
              2000,
              "Issues",
              2000,
              "Pull Requests",
              2000,
            ]}
            wrapper="b"
            speed={50}
            repeat={Infinity}
          />
        </div>
      </div>
      <div className="col-12">
        <VerticalTimeline>
          {activity.map((element) => (
            <VerticalTimelineElement
              key={element.id}
              iconStyle={{ background: "#728af4" }}
              icon={<img src={WorkIconUrl} alt="Work Icon" />}
              contentArrowStyle={{ borderRight: "7px solid #728af4" }}
              contentStyle={{ background: "#728af4", color: "#fff" }}
            >
              <div className="row secondary">
                <div className="col-3">
                  <img
                    src={element.actor.avatar_url}
                    className="actorImage"
                    alt={`${element.actor.display_login} avatar`}
                  />
                </div>
                <div className="col-9">
                  <div className="content">
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={`https://github.com/${element.actor.display_login}`}
                      className="actorName"
                    >
                      {element.actor.display_login}
                    </a>
                    <span className="event">
                      <EventMessage event={element} />
                    </span>
                  </div>
                </div>
              </div>
              <p id="description">
                {formatDistanceToNow(new Date(element.created_at), {
                  addSuffix: true,
                })}
              </p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default TimelineComponent;