import React, { useState } from 'react'
import '../assets/css/single.css'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'


function Single() {
  const navigate = useNavigate();
  const location = useLocation()
  // console.log(location.state)
  const product = location.state.product;

  const minprice = 0;
  const maxprice = 500;

  const [selectprice , setPrice] = useState(product.Price);
  const [selectquantity , setQuantity] = useState(product.Quantity);

  if (!product) {
      return <h2>No Product Data Found</h2>;
    }

  async function addToCart(e){
     e.preventDefault();
     const storedData = localStorage.getItem("users");

  if (!storedData || storedData === "undefined") {
    alert("Please login to add products to your cart.");
    navigate("/Login");
    return;
  }
    const userArray = JSON.parse(storedData);
    const user = userArray[0];  
    const finalUserId = user?.Id;
    // console.log("Found User ID:", finalUserId);
    // console.log(finalUserId)
    // const product = location.state.product;
 try{
    const res = await axios.post("http://localhost/project/create_cart.php",{
      user_id: finalUserId,
      product_id: product.Id,
      price: selectprice,
      quantity: selectquantity,
      name: product.Name
    });
    if(res.data.status){
      alert("Product Added To Cart");
        navigate("/Checkout");
    }
  }catch(err){
    console.log(err)
  }
    const productWithNewPrice = { ...product, Price: selectprice };
    localStorage.setItem("checkoutProduct", JSON.stringify(productWithNewPrice));
    localStorage.setItem("checkoutProduct", JSON.stringify(product));
}
  return (
<div className="single-sec">
  <div className="container">
    <ol className="breadcrumb">
      <li><Link to="/">Home</Link></li>
      <li className="active">Single Product</li>
    </ol>
    <div className="rows product-main-row"> 
      <div className="col-md-3"> 
        <div className="image-viewer">
          <img 
            src={`http://localhost/project/upload/document_image/${product.Image}`} 
            alt={product?.Name} 
            className="img-responsive main-img" 
          />
        </div>
      </div>
      
      {/* RIGHT SIDE: Details Column */}
      <div className="col-md-4">
        <div className="single-right">
          <h3 className="product-titles">{product.Name}</h3>
          {/* <div className="id-badge">ID:{product.Id}</div> */}
          
          {/* <div className="rating-box">
             <span className="stars">⭐⭐⭐⭐⭐</span>
          </div> */}

          <div className="price-card">
              <div className="mrp-text">MRP: <del>Rs {product.MRP || "55,000"}</del></div>

               <div className="quantity-price">
                Quantity:
                <input 
                type='Number'
                value={selectquantity}
                defaultValue={0}
                onChange={(e) => setQuantity(e.target.value)}/>
              </div>

              <div className="selling-price">
                Rs {selectprice}
                <input 
                type='range'
                min = {minprice}
                max={maxprice}
                value={selectprice}
                onChange={(e) => setPrice(e.target.value)}/>
              </div>
              <div className='btn'>

              {/* <Link to="/Checkout" onClick={addToCart} className='add-cart-btn'>
                ADD TO CARD
              </Link> */}

              <button onClick={addToCart} className='add-cart-btn'>
                ADD TO CARD
              </button>
              </div>
          </div>


          <div className="description-box">
            <h6>Product Details</h6>
            <p className="prod-desc">{product?.Small_description || "No description available"}</p>
            <p className="prod-desc">{product?.Large_description || "No description available"}</p>
          </div>
        </div>
      </div>
    </div> 
  </div>
</div>

  )
}

export default Single