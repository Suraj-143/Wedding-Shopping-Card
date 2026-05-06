import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Feedback() {
   const [Form , setForm] = useState({
   });

  async function handlesubmit(e){
    e.preventDefault();
    try{
      const ref = await axios.post("http://localhost/project/create_feedback.php",{...Form, User_id: JSON.parse(localStorage.getItem("users")).Id});
     setForm({
        Rating: "",
        Comment: ""
      });
      localStorage.setItem("users",JSON.stringify(ref.data.user_details[0]));
    }catch(err){
      console.log(err)
    }
    alert("Feedback Successfully");
  }
  return (
      <div className="feedback-page">
      <div className="container">
         <ol className="breadcrumb">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li className="active">Feedback</li>
          </ol>

        <div className="feedback-card">
          <h2 className="feedback-title">Share Your Experience</h2>
          
          <form className="feedback-form" onSubmit={handlesubmit}>
            <div className="input-group" style={{marginBottom: '20px'}}>
              <label>Rating (1-5)</label>
              <input 
                name="Rating" 
                type="number" 
                min="1" 
                max="5"
                placeholder="How would you rate us?" 
                value={Form.Rating}
                onChange={(e) => setForm({...Form, Rating: e.target.value})} 
                required
              />
            </div>

            <div className="input-group" style={{marginBottom: '20px'}}>
              <label>Your Message</label>
              <textarea 
                name="Comment" 
                placeholder="Tell us what you loved or how we can improve..." 
                value={Form.Comment}
                onChange={(e) => setForm({...Form, Comment: e.target.value})}
                required
              />
            </div>

            <div className="submit-btn-row">
              <button type="submit" className="feedback-submit-btn">
                Submit Feedback
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

  )
}

export default Feedback