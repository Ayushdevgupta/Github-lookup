import StarIcon from "@mui/icons-material/Star"; // Updated MUI import
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord"; // Updated MUI import
import fork from "../../../Assets/fork.svg";
import { colors } from "../../../Assets/colors";
import "./Repo.scss";

const Repo = ({ repo }) => {
  // Add a check to prevent errors if repo data is missing
  if (!repo) {
    return null;
  }

  // GitHub API provides size in kilobytes (KB)
  const repoSize = `${repo.size.toLocaleString()} KB`;

  return (
    <div className="card">
      <div className="repoName">{repo.name}</div>
      <div className="content row">
        {repo.language && (
          <div className="language col-12">
            <FiberManualRecordIcon
              style={{ color: colors[repo.language], fontSize: "1rem" }}
            />
            &nbsp;
            {repo.language}
          </div>
        )}
        <div className="forks col-4">
          <div className="internal">
            <div>
              <img src={fork} alt="Forks icon" />
            </div>
            <div>&nbsp;&nbsp;{repo.forks.toLocaleString()}</div>
          </div>
        </div>
        <div className="stars col-4">
          <div className="internal">
            <div>
              <StarIcon />
            </div>
            <div>&nbsp;&nbsp;{repo.stargazers_count.toLocaleString()}</div>
          </div>
        </div>
        <div className="size col-4">{repoSize}</div>
      </div>
    </div>
  );
};

export default Repo;