import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function UpdatePassword() {
  const [passData, setPassData] = useState({
        Password: "",
        newPassword: "",
        confirmPassword: ""
    });
    const handleChange = (e) => {
        setPassData({ ...passData, [e.target.name]: e.target.value });
    };

   async function handlesubmit(e) {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("users"));

    if (!savedUser) {
        alert("User not logged in");
        return;
    }

    if (passData.Password !== savedUser.Password) {
        alert("The current password you entered is incorrect!");
        return;
    }

    if (passData.newPassword !== passData.confirmPassword) {
        alert("New passwords do not match!");
        return;
    }

    try {
        const response = await axios.post("http://localhost/project/update_password.php", {
            Id: savedUser.Id,
            Password: passData.newPassword 
        });

        if (response.data.status) {
            const updatedUser = {
                ...savedUser,
                Password: passData.newPassword
            };

            localStorage.setItem("users", JSON.stringify(updatedUser));

            alert("Password updated successfully!");

            setPassData({
                Password: "",
                newPassword: "",
                confirmPassword: ""
            });

        } else {
            alert("Database Error: " + response.data.message);
        }
    } catch (err) {
        console.error(err);
        alert("Server connection failed.");
    }
}
      
  return (
     <div className="password-management-view">
            <div className="container">
              <div className="container">
                      <ol className="breadcrumb">
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li className="active">Create Account</li>
                  </ol>
                <div className="auth-card-modern">
                    <div className="form-section-header text-center">
                        <h2 className="auth-header-title">Update Password</h2>
                    </div>

                    <form onSubmit={handlesubmit} className="secure-form-layout">
                        <div className="secure-input-group">
                            <label className="field-label-muted">Current Password</label>
                            <input
                                type="password"
                                name="Password"
                                className="custom-form-input"
                                value={passData.Password}
                                onChange={handleChange}
                                placeholder="Enter current password"
                                required
                            />
                        </div>

                        <div className="secure-input-group">
                            <label className="field-label-muted">New Password</label>
                            <input
                                type="password"
                                name="newPassword"
                                className="custom-form-input"
                                value={passData.newPassword}
                                onChange={handleChange}
                                placeholder="Enter new password"
                                required
                            />
                        </div>

                        <div className="secure-input-group">
                            <label className="field-label-muted">Confirm New Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                className="custom-form-input"
                                value={passData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Repeat new password"
                                required
                            />
                        </div>

                        <div className="form-actions mt-4">
                            <button type="submit" className="btn-action-primary">
                                Update Password
                            </button>
                            <Link to="/UpdateProfile" className="btn-link-muted">
                                Back to Profile
                            </Link>
                        </div>
                    </form>
                </div>
                </div>
            </div>
        </div>
  )
}

export default UpdatePassword