import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function UpdateProfile() {
     const [Form , setForm] = useState({
        FirstName: "",
        LastName: "",
        Email: "",
        Contact: "",
        Gender: "",
        Id: ""
   });

   useEffect(()=>{
     const savedUser = JSON.parse(localStorage.getItem("users"));
    if (savedUser) {
      setForm({
        FirstName: savedUser.FirstName || "",
        LastName: savedUser.LastName || "",
        Email: savedUser.Email || "",
        Contact: savedUser.Contact || "",
        Gender: savedUser.Gender || "",
        Id: savedUser.Id 
      });
    }
    },[])

   const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...Form, [name]: value });
    };

  async function handlesubmit(e){
    e.preventDefault();
   try {
            const ref = await axios.post("http://localhost/project/update_users.php", Form);
            if (ref.data.status) {
                localStorage.setItem("users", JSON.stringify(ref.data.user_details[0]));
               
            } else {
                alert("Update failed: " + ref.data.message);
            }
        } catch (err) {
            console.error("Error updating profile:", err);
        }
         alert("Profile Updated Successfully!");   
}
    
  return (
   <div className="registration-page">
      <div className="container">
        <ol className="breadcrumb">
      <li>
        <Link to="/">Home</Link>
      </li>
      <li className="active">Create Account</li>
    </ol>
        <div className="registration-card">
          <div className="registration-header">
            <h2>Update Profile</h2>
          </div>
          <form onSubmit={handlesubmit} className="registration-form">
            <div className="row">
              <div className="input">
                <label>First Name</label>
                <input
                  type="text"
                  name='FirstName'
                  placeholder="Enter Your FirstName"
                  required
                  value={Form.FirstName}
                  onChange={handleChange}
                />
              </div>
              <div className="input">
                <label>Last Name</label>
                <input
                  type="text"
                  name='LastName'
                  placeholder="Enter Your LastName"
                  required
                  value={Form.LastName}
                  onChange={handleChange}
                />
              </div>

            <div className="input">
              <label>Email Address</label>
              <input
                type="email"
                name='Email'
                placeholder="email@example.com"
                required
                value={Form.Email}
                onChange={handleChange}
                />
            </div>

            <div className="input">
              <label>Mobile Number</label>
              <input
                type="text"
                name='Contact'
                placeholder="Enter Your Contact"
                required
                value={Form.Contact}
                  onChange={handleChange}
                />
            </div>
                </div>

            <div className="gender-selection">
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="gender" 
                  value="Male" 
                  checked={Form.Gender === "Male"}
                  onChange={(e) => setForm({...Form, Gender: e.target.value})}
                /> <span>Male</span>
              </label>
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="gender" 
                  value="Female"
                  checked={Form.Gender === "Female"}
                  onChange={(e) => setForm({...Form, Gender: e.target.value})}
                /> <span>Female</span>
              </label>
            </div>
            <br/><br/>

            <button type="submit" className="register-btn">Save Changes</button>            
          </form>
        </div>
      </div>
    </div>
  )
}

export default UpdateProfile