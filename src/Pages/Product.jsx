import React, { useEffect, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom'
import axios from 'axios'

function Products() {
  const [data,setData] = useState([]);
  const [activetab , setActivtab] = useState('All');
  const [searchitem, setSearchitem] = useState("")

  const category = ['All' , 'Men', 'Women', 'Kids'];

 

  async function handleGetCategory(){
    try{
      const res = await axios.get("http://localhost/project/read_product.php");
      // console.log("DATABASE DATA:", res.data[0]);
      setData(res.data);
    }catch(err){
      console.log(err)
    }
  }  
  useEffect(()=>{
    handleGetCategory();
    // ( async () => { 
    //   await
    // })
  },[])
  return (
    <div className="product-model">
  <div className="container">
    <ol className="breadcrumb">
      <li><Link to="/">Home</Link></li>
      <li className="active">Products</li>
    </ol>
    
    <nav className='category-navbar'> 
      <ul className='nav-list'>
        {category.map((item) => (
          <li key={item}
            className={`nav-item ${activetab === item ? 'active' : ''}`}
            onClick={() => setActivtab(item)}
            >
              {item}
            </li>
        ))}
      </ul>
    </nav>
    <div class="product-header">
     <h2 class="product-title">{activetab} Products</h2>
      <div class="search-box">
       <FaSearch className="icon" />
        <input type="text" placeholder="Search product" 
          value={searchitem}
          onChange={(e) => setSearchitem(e.target.value)}/>
    </div>

</div>
    <div className="product-model-sec">
      {data
      .filter((item) => {
      if (activetab === "All") return true;
      return item.category_name === activetab; // match category
    }).filter((item) =>{
      return item.Name.toLowerCase().includes(searchitem.toLocaleLowerCase());
    }).map((item)=>(
        <>
      {/* <Link to="/Single" state={{product:item}}/> */}
      <div className="product-grid love-grid">
        <Link to="/Single" state={{product:item}} >
          <div className="more-product">
            <span> </span>
          </div>
          <div className="product-img b-link-stripe b-animate-go  thickbox">
            <img src={`http://localhost/project/upload/document_image/${item.Image}`} className="img-responsive" alt="" />
            <div className="b-wrapper">
              <h4 className="b-animate b-from-left  b-delay03">
                <button className="btns">
                  <span
                    className="glyphicon glyphicon-zoom-in"
                    aria-hidden="true"
                  />
                  Quick View
                </button>
              </h4>
            </div>
          </div>
        </Link>
        <div className="product-info simpleCart_shelfItem">
          <div className="product-info-cust prt_name">
            <h4>{item.Name}</h4>
            <span className="item_price">₹{item.Price}</span>
          </div>
        </div>
      </div>
        </>
      ))}
    </div>
  </div>
</div>

  )
}

export default Products