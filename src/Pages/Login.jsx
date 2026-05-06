import axios from 'axios';
import React, { useState } from 'react'
import { BiColor } from 'react-icons/bi';
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate();
  const [Form , setForm] = useState({
   });

  //  const [error , setError] = useState("");
  async function handlesubmit(e){
    e.preventDefault();
    try{
      const ref = await axios.post("http://localhost/project/create.login.php",Form);
     setForm({
        Email: "",
        Password: ""
      });
        localStorage.setItem("users",JSON.stringify(ref.data.user_details));
        alert(ref.data.message)
        navigate("/");
    }catch(err){
      console.log(err)
    }
  }
  return (
  <div className="login-page">
      <div className="container">
        <ol className="breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li className="active">Login</li>
            </ol>

        <div className="login-card">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Please enter your details to login</p>
          </div>
          <form onSubmit={handlesubmit}>
            <div className="input-group">
              {/* {error && <p style={{color:"red"}}>{error}</p>} */}
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your email"
                value={Form.Email}
                onChange={(e) => setForm({...Form, Email: e.target.value})}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="Enter Password"
                value={Form.Password}
                onChange={(e) => setForm({...Form, Password: e.target.value})}
                required
              />
            </div>

            <div className="forgot-link">
              <Link to="/UpdatePassword">Forgot Password?</Link>
            </div>

            <button type="submit" className="login-btn">Login</button>

            <div className="divider">
              <span>OR</span>
            </div>

            <Link className="create-account-btn" to="/Account">
              Create an Account
            </Link>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login