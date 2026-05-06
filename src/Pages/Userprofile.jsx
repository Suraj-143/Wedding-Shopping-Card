import React, { useState } from 'react';
import { Link } from 'react-router-dom';


function Profile ()  {
  const [isEditing, setIsEditing] = useState(false);

  const users = JSON.parse(localStorage.getItem("users"))
  const userarray = Array.isArray(users) ? users[0] : users

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h2>My Profile</h2>
          <Link
            to="/UpdateProfile"
            className="edit-btn" 
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </Link>
        </div>

        <div className="avatar-section">
          <div className="avatar-circle">
            {/* {userarray.name.charAt(0)} */}
            {userarray?.FirstName?.[0] || "U"}
          </div>
          <h3>{userarray.FirstName} {userarray.LastName}</h3>
          <p className="member-status">Gold Member   {userarray.memberSince}</p>
        </div>

        <hr className="profile-divider" />

        <div className="info-grid">
          <div className="info-group">
            <label>Full Name</label>
            {isEditing ? <input type="text" defaultValue={userarray.FirstName} /> : <p>{userarray.FirstName} {userarray.LastName}</p>}
          </div>

          <div className="info-group">
            <label>Email Address</label>
            {isEditing ? <input type="email" defaultValue={userarray.Email} /> : <p>{userarray.Email}</p>}
          </div>

          <div className="info-group">
            <label>Phone Number</label>
            {isEditing ? <input type="text" defaultValue={userarray.Contact} /> : <p>{userarray.Contact}</p>}
          </div>

          <div className="info-group">
            <label>Default Address</label>
            {isEditing ? <textarea defaultValue={userarray.Address} /> : <p>{userarray.address}</p>}
          </div>
        </div>

        {isEditing && (
          <button className="save-btn" onClick={() => setIsEditing(false)}>
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;