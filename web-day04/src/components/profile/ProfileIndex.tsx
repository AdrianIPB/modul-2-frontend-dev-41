import React from "react";
import { Link } from "react-router";

export default function ProfileIndex() {
  return (
    <section id="profile" className="profile-section">
      <div className="profile-container">
        {/* Header Layout */}
        <div className="profile-header">
          <h2 className="section-heading">PROFILE</h2>
          <p className="section-subtitle">About Me:</p>
        </div>

        {/*profile grid layout - gunakan grid | about me, grid photo*/}

        <section id="profile-grid" className="profile-grid-section">
          {/* Box 1 */}
          <div className="grid01">
            <h4>Name :</h4>
            <p>Adrian Muhammad Abimanyu</p>
          </div>
          {/* Box 2 */}
          <div className="grid02">
            <h4>Career :</h4>
            <p>
              Web Development
            </p>
          </div>
        </section>

        <div id="return-profile-button" className="counter">
          <Link to="/">Return</Link>{" "}
        </div>
      </div>
    </section>
  );
}