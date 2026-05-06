import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios';

function Checkout() {
   const [data , setData] = useState([]);
  

   async function handleGetCategory(){
    const user = JSON.parse(localStorage.getItem("users"))
         const users = Array.isArray(user) ? user[0] : user;

         console.log("heloo",users)
    if (!users || !users.Id) {
            console.log("No valid user ID found");
            return;
        }
         
    try{
      const res = await axios.get("http://localhost/project/read_cart.php",{
        params: {user_id: users.Id}
        
      });
      console.log("Sending user_id:", users.Id);
      console.log(res.data);
      setData(Array.isArray(res.data) ? res.data : []);
    }catch(err){
      console.log(err)
    }
  }
 
  useEffect(() => {
    handleGetCategory();
  }, []);
 
  const totalMRP = data.reduce((acc, curr) => acc + curr.price * curr.quantity, 0);
  return (


<div className="cart-page-container">
      <div className="container">
        <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li className="active">Cart</li>
            </ol>

        <div className="cart-layout">
          {/* LEFT SIDE: Items List */}
          <div className="cart-items-section">
            <h2 className="section-title">My Shopping Bag ({data.length} Items)</h2>
            
            {data.length > 0 ? (
              data.map((item) => (

                <div className="cart-card" key={item.Id}>
                  <div className="cart-card-img">
                    <img src={`http://localhost/project/upload/document_image/${item.Image}`} alt={item.name} />
                  </div>
                  <div className="cart-card-details">
                    <div className="card-header">
                      <h3>{item.name}</h3>
                    </div>
                    <p className="stock-status">In Stock: {item.quantity}</p>
                    <div className="card-footer">
                      <span className="price">₹{item.price}</span>
                      {/* <button className="buy-btn">BUY NOW</button> */}
                       {/* <Link className="place-order-btn" to="/Billing" state={data.reduce((acc,curr) => {
                         acc += curr.price * curr.quantity; 
                         return acc
                        } ,0)}>
                          PLACE ORDER
                        </Link> */}
                        <button className='place-order-btn'>Cancel</button>
                    </div>
                  </div>
                </div>
              ))) : 
                (<div className="empty-cart">Your bag is empty. <Link to="/">Shop Now</Link></div>)}
          </div>
          <div className="cart-summary-section">
          <div className="summary-box">
            <h3>Price Details</h3>
            <div className="summary-row">
              <span>Total MRP</span>
              <span>₹{totalMRP}</span>
            </div>
            <div className="summary-row">
              <span>Convenience Fee</span>
              <span className="text-free">FREE</span>
            </div>
            <hr />
            <div className="summary-row total-row">
              <span>Total Amount</span>
              <span>₹{totalMRP}</span>
            </div>
            <Link className="place-order-btn" to="/Billing" state={data.reduce((acc,curr) => {
                        acc += curr.price * curr.quantity; 
                        return acc;
                        } ,0)}>
              PLACE ORDER
            </Link>
          </div>
          </div>

            {/* <div className="coupon-box">
              <p>Apply Coupons</p>
              <button className="coupon-btn">APPLY</button>
            </div> */}
          </div>
        </div>
      </div>
    
  )
}

export default Checkout