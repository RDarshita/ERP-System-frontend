import React from "react";
import "./Profile.css";

const Profile = () => {
  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Header */}
        <div className="profile-header">
          <h2>Profile Management</h2>
        </div>

        {/* Sections */}
        <div className="profile-sections">
          {/* Personal Info */}
          <div className="profile-section">
            <h3>Personal Information</h3>

            <div className="profile-row">
              <span>Role</span>
              <span>Admin</span>
            </div>
            <div className="profile-row">
              <span>Department</span>
              <span>ERP Management</span>
            </div>
            <div className="profile-row">
              <span>Location</span>
              <span>Ahmedabad</span>
            </div>
          </div>

          {/* Account */}
          <div className="profile-section">
            <h3>Account</h3>

            <div className="profile-row">
              <span>Status</span>
              <span className="status-active">Active</span>
            </div>
            <div className="profile-row">
              <span>Joined</span>
              <span>Jan 2026</span>
            </div>
          </div>

          {/* Security */}
          <div className="profile-section">
            <h3>Security</h3>

            <button className="btn secondary">Change Password</button>
            <button className="btn danger">Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;