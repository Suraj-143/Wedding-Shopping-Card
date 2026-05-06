import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
<>
<div className='shop'>
  <div className="shoping">
    <div className="container">
      <div className="shpng-grids">
        <div className="col-12 col-md-4 shpng-grid">
          <h3>Free Shipping</h3>
          <p>On Order Over Rs999</p>
        </div>

        <div className="col-12 col-md-4 shpng-grid">
          <h3>Order Return</h3>
          <p>Return Within 14days</p>
        </div>

        <div className="col-12 col-md-4 shpng-grid">
          <h3>COD</h3>
          <p>Cash On Delivery</p>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="footer">
  <div className="container">
    <div className="ftr-grids">

      <div className="col-12 col-sm-6 col-md-3 ftr-grid">
        <h4>About Us</h4>
        <ul>
          <li><a href="#">Who We Are</a></li>
          <li><Link to="/Contact">Contact Us</Link></li>
          <li><a href="#">Our Sites</a></li>
          <li><a href="#">In The News</a></li>
          <li><a href="#">Team</a></li>
          <li><a href="#">Careers</a></li>
        </ul>
      </div>

      <div className="col-12 col-sm-6 col-md-3 ftr-grid">
        <h4>Customer service</h4>
        <ul>
          <li><a href="#">FAQ</a></li>
          <li><a href="#">Shipping</a></li>
          <li><a href="#">Cancellation</a></li>
          <li><a href="#">Returns</a></li>
          <li><a href="#">Bulk Orders</a></li>
          <li><a href="#">Buying Guides</a></li>
        </ul>
      </div>

      <div className="col-12 col-sm-6 col-md-3 ftr-grid">
        <h4>Your account</h4>
        <ul>
          <li><Link to="/Account">Your Account</Link></li>
          <li><a href="#">Personal Information</a></li>
          <li><a href="#">Addresses</a></li>
          <li><a href="#">Discount</a></li>
          <li><a href="#">Track your order</a></li>
        </ul>
      </div>

      <div className="col-12 col-sm-6 col-md-3 ftr-grid">
        <h4>Categories</h4>
        <ul>
          <li><a href="#">&gt; Wedding</a></li>
          <li><a href="#">&gt; Jewellerys</a></li>
          <li><a href="#">&gt; Shoes</a></li>
          <li><a href="#">&gt; Flowers</a></li>
          <li><a href="#">&gt; Cakes</a></li>
          <li><a href="#">...More</a></li>
        </ul>
      </div>
    </div>
  </div>
<div className="copywrite">
  <div className="container">
    <p>
      Copyright © 2015 Wedding Store. All Rights Reserved 
    </p>
  </div>
</div>

</div>

</>
  )
}

export default Footer