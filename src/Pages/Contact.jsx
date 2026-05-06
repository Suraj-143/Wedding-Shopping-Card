import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Contact() {
  const [Form , setForm] = useState({
    Name: '',
    Email: '',
    Contact: '',
    Subject: '',
    Massage: ''
  });

  async function handlesubmit(e){
    e.preventDefault();
    const formData = new FormData();
  formData.append('Name', Form.Name || '');
  formData.append('Email', Form.Email || '');
  formData.append('Contact', Form.Contact || '');
  formData.append('Subject', Form.Subject || '');
  formData.append('Massage', Form.Massage || '');
    try{
      const ref = await axios.post("http://localhost/project/create_inquiry.php",formData);
      if (ref.data.status === true) {
            setForm({ Name: '', Email: '', Contact: '', Subject: '', Massage: '' });
        } else {
            alert("Error: " + ref.data.message);
        }
    }catch(err){
      console.log(err)
    }
    alert("Inquiry Send Successfully")
  }
  return (
    <div className="contact-page">
      <div className="container">
        
          <ol className="breadcrumb">
            <li><Link to="/">Home</Link></li>
            <li className="active">Contact</li>
          </ol>
        

        <div className="contact-container">
          {/* Form Section */}
          <div className="contact-form-section">
            <h2 className="contact-title">Get in Touch</h2>
            <p className="contact-subtitle">We'd love to hear from you. Send us a message!</p>
            
            <form onSubmit={handlesubmit}>
              <div className="input-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  value={Form.Name}
                  onChange={(e) => setForm({...Form, Name: e.target.value})}
                  required 
                />
              </div>

              <div style={{display: 'flex', gap: '20px'}}>
                <div className="input-group" style={{flex: 1}}>
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    placeholder="email@example.com" 
                    value={Form.Email}
                    onChange={(e) => setForm({...Form, Email: e.target.value})}
                    required 
                  />
                </div>
                <div className="input-group" style={{flex: 1}}>
                  <label>Phone Number</label>
                  <input 
                    type="text" 
                    placeholder="Contact number" 
                    value={Form.Contact}
                    onChange={(e) => setForm({...Form, Contact: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Subject</label>
                <input 
                  type="text" 
                  placeholder="How can we help?" 
                  value={Form.Subject}
                  onChange={(e) => setForm({...Form, Subject: e.target.value})}
                  required 
                />
              </div>

              <div className="input-group">
                <label>Message</label>
                <textarea 
                  rows="4"
                  placeholder="Type your message here..." 
                  value={Form.Massage}
                  onChange={(e) => setForm({...Form, Massage: e.target.value})}
                  required 
                />
              </div>

              <button type="submit" className="submit-btn">Send Massage</button>
            </form>
          </div>
          {/* <div className="contact-info-section">
            <div className="info-item">
              <h4>Our Location</h4>
              <p>123 Wedding Street, Fashion District<br/>Mumbai, Maharashtra 400001</p>
            </div>
            <div className="info-item">
              <h4>Phone Number</h4>
              <p>+91 98765 43210</p>
            </div>
            <div className="info-item">
              <h4>Email Support</h4>
              <p>support@weddingstore.com</p>
            </div>
            <div className="info-item">
              <h4>Working Hours</h4>
              <p>Mon - Sat: 10:00 AM - 8:00 PM<br/>Sunday: Closed</p>
            </div>
          </div> */}
        </div>
      </div>
    </div>

  )
}

export default Contact