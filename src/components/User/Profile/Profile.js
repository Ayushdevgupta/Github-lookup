import React from "react";
import "./Profile.scss";

const Profile = ({ userName: user }) => {
  // Important: Check if user data exists before trying to render it.
  if (!user) {
    // You can return null or a loading indicator here
    return <div>Loading profile...</div>;
  }

  return (
    <div className="container-fluid">
      <div className="row profile justify-content-center align-items-center">
        <div className="col-12 col-sm-12">
          <img className="avatar" src={user.avatar_url} alt={`${user.login} avatar`} />
        </div>
        <div className="col-12 col-sm-12">
          <div className="name">
            <h2>
              {user.name}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  textDecoration: "none",
                  paddingTop: "10px",
                }}
              >
                <a
                  className="login"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={user.html_url}
                >
                  @{user.login}
                </a>
              </div>
            </h2>
          </div>
        </div>
        <div className="col-12 repos">
          <div className="smCard">
            <div>{user.public_repos.toLocaleString()}</div>
            <div>Repositories</div>
          </div>
          <div className="smCard">
            <div>{user.followers.toLocaleString()}</div>
            <div>Followers</div>
          </div>
          <div className="smCard">
            <div>{user.following.toLocaleString()}</div>
            <div>Following</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;