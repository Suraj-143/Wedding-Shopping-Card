import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Account() {
   const [Form , setForm] = useState({
   });

  async function handlesubmit(e){
    e.preventDefault();
    try{
      const ref = await axios.post("http://localhost/project/create_users.php",Form);
     setForm({
        FirstName: "",
        LastName: "",
        Contact: "",
        Email: "",
        Password: ""
      });
      localStorage.setItem("users",JSON.stringify(ref.data.user_details[0]));
    }catch(err){
      console.log(err)
    }
    alert("Registration Successfully");
  }
  return (
//     <div className="container">
//   <ol className="breadcrumb">
//     <li>
//       <Link to="/">Home</Link>
//     </li>
//     <li className="active">Account</li>
//   </ol>
//   <div className="registration">
//     <div className="registration_left">
//       <h2>
//         new user? <span> create an account </span>
//       </h2>
//       <div className="registration_form">
//         <form>
//           <div>
//             <label>
//               <input
//                 placeholder="first name:"
//                 type="text"
//                 name="FirstName"
//                 tabIndex={1}
//                 required
//                 autoFocus
//                 value={Form.FirstName}
//                 onChange={(e) => setForm({...Form, FirstName: e.target.value})}
//               />
//             </label>
//           </div>
//           <div>
//             <label>
//               <input
//                 placeholder="last name:"
//                 type="text"
//                 name="LastName"
//                 tabIndex={2}
//                 required
//                 autoFocus
//                 value={Form.LastName}
//                 onChange={(e) => setForm({...Form, LastName: e.target.value})}
//               />
//             </label>
//           </div>
//           <div>
//             <label>
//               <input
//                 placeholder="email address:"
//                 type="email"
//                 name="email"
//                 tabIndex={3}
//                 required=""
//                 value={Form.Email}
//                 onChange={(e) => setForm({...Form, Email: e.target.value})}
//               />
//             </label>
//           </div>
//           <div>
//             <label>
//               <input
//                 placeholder="Mobile:"
//                 type="text"
//                 tabIndex={3}
//                 required=""
//                 value={Form.Contact}
//                 onChange={(e) => setForm({...Form, Contact: e.target.value})}
//               />
//             </label>
//           </div>
//           <div className="sky_form1">
//             <ul>
//               <li>
//                 <label className="radio left">
//                   <input type="radio" name="radio" defaultChecked="" />
//                   <i />
//                   Male
//                 </label>
//               </li>
//               <li>
//                 <label className="radio">
//                   <input type="radio" name="radio" />
//                   <i />
//                   Female
//                 </label>
//               </li>
//             </ul>
//           </div>
//           <div>
//             <label>
//               <input
//                 placeholder="password"
//                 type="password"
//                 tabIndex={4}
//                 required=""
//                 value={Form.Password}
//                 onChange={(e) => setForm({...Form, Password: e.target.value})}
//               />
//             </label>
//           </div>
//           <div>
//             <label>
//               <input
//                 placeholder="retype password"
//                 type="password"
//                 tabIndex={4}
//                 required=""
//               />
//             </label>
//           </div>
//           <div className="sky-form">
//             <label className="checkbox">
//               <input type="checkbox" name="checkbox" />
//               <i />i agree to mobilya.com &nbsp;
//               <a className="terms" href="#">
//                 {" "}
//                 terms of service
//               </a>{" "}
//             </label>
//           </div>
//           <div>
//             <input
//               type="submit"
//               defaultValue="create an account"
//               id="register-submit"
//               onClick={handlesubmit}
//             />
//           </div>
//         </form>
//         {/* /Form */}
//       </div>
//     <Link to="/UpdatePassword">Forgote Password</Link>
//     </div>
//   </div>
// </div>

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
            <h2>New User?</h2>
            <p>Create an account to manage your wedding wishlist and orders.</p>
          </div>

          <form onSubmit={handlesubmit} className="registration-form">
            <div className="row">
              <div className="input">
                <label>First Name</label>
                <input
                  type="text"
                  placeholder="Enter Your FirstName"
                  value={Form.FirstName}
                  onChange={(e) => setForm({ ...Form, FirstName: e.target.value })}
                  required
                />
              </div>
              <div className="input">
                <label>Last Name</label>
                <input
                  type="text"
                  placeholder="Enter Your LastName"
                  value={Form.LastName}
                  onChange={(e) => setForm({ ...Form, LastName: e.target.value })}
                  required
                />
              </div>

            <div className="input">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="email@example.com"
                value={Form.Email}
                onChange={(e) => setForm({ ...Form, Email: e.target.value })}
                required
                />
            </div>

            <div className="input">
              <label>Mobile Number</label>
              <input
                type="text"
                placeholder="Enter Your Contact"
                value={Form.Contact}
                onChange={(e) => setForm({ ...Form, Contact: e.target.value })}
                required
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

            <div className="row">
              <div className="input">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter Your Password"
                  value={Form.Password}
                  onChange={(e) => setForm({ ...Form, Password: e.target.value })}
                  required
                />
              </div>
              <div className="input">
                <label>Retype Password</label>
                <input type="password" placeholder="Re-Type Password" required />
              </div>
            </div>

            <div className="terms-checkbox">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                I agree to the <Link to="/terms">Terms of Service</Link>
              </label>
            </div>

            <button type="submit" className="register-btn">Create Account</button>
            
            <div className="login-link">
              Already have an account? <Link to="/Login">Login here</Link>
            </div>
          </form>
        </div>
      </div>
    </div>

  )
}

export default Account