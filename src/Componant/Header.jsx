import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Header() {
  const location = useLocation();
   console.log(location.pathname );
  //  const userEmail = localStorage.getItem("users");
   const [showDropdown, setShowDropdown] = useState(false);
   const [user, setUser] = useState(() =>
    {const savedUser = localStorage.getItem("users");
      return (savedUser && savedUser !== "undefined") ? JSON.parse(savedUser) : null;
    }
   );

   React.useEffect(() =>{
    const savedUser = localStorage.getItem("users");
    if (savedUser && savedUser !== "undefined") {
      setUser(JSON.parse(savedUser));
    } else {
      setUser(null);
    }
   },[location])
  return (
<>
  <div className="top_bg">
    <div className="container text-danger">
      <div className="header_top-sec">
        <div className="top_right">
          <ul>
            <li>
              <Link to="#">help</Link>
            </li>
            |
            <li>
              <Link to="/Login">Track Order</Link>
            </li>
          </ul>
        </div>
        <div className="top_left">
          <ul>
            {/* <li className="top_link">
              Email:<a to="mailto:info@example.com"></a>
            </li> */}
            
            <li 
                  className={`dropdown-container ${location.pathname === "/Login" ? "active" : ""}`}
                  onMouseEnter={() => setShowDropdown(true)}
                  onMouseLeave={() => setShowDropdown(false)}
                  style={{ position: 'relative' }}
                > 
                  {!user ? (
                      <Link to="/Login">Login</Link>
                    ) : (
                      <>
                        {user.image ? (
                          <img
                           src={`http://localhost/project/upload/user/${user.image}`}
                           alt="user"
                           className="user-profile"
                            />
                        ) : (
                          <span
                            className="glyphicon glyphicon-user user-icon"
                            aria-hidden="true"
                            style={{ marginRight: "5px" }}
                          ></span>
                        )}
                      </>
                  )}

                  {/* The Dropdown Menu */}
                  {showDropdown && (
                    <ul className="custom-account-dropdown">
                      
                        <li>
                        <Link to="/Profile" onClick={() => setShowDropdown(false)}>
                          <span className="glyphicon glyphicon-info-sign"></span> View Profile
                        </Link>
                      </li>
                      <li>
                        <Link to="/UpdateProfile" onClick={() => setShowDropdown(false)}>
                          <span className="glyphicon glyphicon-edit"></span> Update Profile
                        </Link>
                      </li>
                      <li className="dropdown-divider"></li>
                      <li>
                        <Link to="/Login" onClick={() => {localStorage.removeItem("users"); setUser(null); setShowDropdown(false);} } className="text-danger">
                          <span className="glyphicon glyphicon-log-out"></span> Logout
                        </Link> 
                      </li>
                    </ul>
                  )}
                </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <div className="header-top">
    <div className="header-bottom">
      <div className="container">
        <div className="logo">
          <Link to="/index.html">
            <h1>Wedding Store</h1>
          </Link>
        </div>
        {/**/}
        <div className="top-nav">
          <ul className="memenu skyblue">
            <li className={`${location.pathname == "/" ? "active" : ""}`}>
              <Link to="/">Home</Link>
            </li>
            <li className={`${location.pathname == "/Products" ? "active" : ""}`}>
              <Link to="/Products">Product</Link>
            </li>
            {(user &&
            <>
            <li className={`${location.pathname == "/Order_detail" ? "active" : ""}`}>
              <Link to="/Order_detail">Order details</Link>
            </li>
            <li className={`${location.pathname == "/Feedback" ? "active" : ""}`}>
              <Link to="/Feedback">Feedback</Link>
            </li>
            </>)}
            <li className={`${location.pathname == "/Contact" ? "active" : ""}`}>
              <Link to="/Contact">Contact</Link>
            </li>
          </ul>
        </div>
        {/**/}
        <div className={`${location.pathname == "/Checkout" ? "active" : ""}`}>
          <Link to="/Checkout">
            <h3>
              {" "}
              {/* <div className="total">
                <span className="simpleCart_total" /> (
                <span
                  id="simpleCart_quantity"
                  className="simpleCart_quantity"
                />
                )
              </div> */}
                <div className='space'>
              <span
                className="glyphicon glyphicon-shopping-cart"
                aria-hidden="true"
              />
                </div>
            </h3>
          </Link>
          <p>
            <Link to="javascript:;" className="simpleCart_empty">
              Carts
            </Link>
          </p>
          {/* <div className="clearfix"> </div> */}
        </div>
        {/* <div className="clearfix"> </div> */}
        
      </div>
      {/* <div className="clearfix"> </div> */}
    </div>
  </div>
</>



  )
}

export default Header