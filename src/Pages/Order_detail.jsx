import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Order_detail() {
  const [orders , setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("users"))
  const users = Array.isArray(user) ?  user[0] : user;

  async function handleorders(){
    try{
      
      const res =  await axios.get("http://localhost/project/read_order.php", 
        {params: {user_id : users.Id}}
      );
      setOrders(res.data );
    }catch(err){
      console.log(err);
    }
  }

  useEffect(() => {
    handleorders();
  }, []);

  async function handleDelete(Delid){
    const formData = new FormData();
    formData.append("Id", Delid);
    try{
      const res = await axios.post("http://localhost/project/delete_orders.php",formData)
      if(res.data.status){

        setOrders(prev => prev.filter((item) => item.Id !== Delid))
      }
    }catch(err){
      console.log(err)
    }
  }
  return (

     <div className="order-page">
        <ol className="breadcrumb">
      <li>
        <Link to="/">Home</Link>
      </li>
      <li className="active">Create Account</li>
    </ol>
      <h1 className="order-title">Order Detail</h1>

      <div className="order-card">
        <div className="table-responsive">
          <table className="order-table">
            <thead>
              <tr>
                <th>Order Date</th>
                <th>Order Amount</th>
                <th>Payment Method</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
             {orders.map((item , on) => 
              {console.log(item)
              return (
             <tr key={on}>
                <td>{item.order_date}</td>
                <td>₹{item.order_amount}</td>
                <td>{item.payment_method}</td>
                <td>
                  <button className="cancel-btn"
                    onClick={() => handleDelete(item.Id)}>Cancel</button>
                </td>
              </tr>
             )})} 

              {/* Empty State Example */}
              {/* <tr>
                <td colSpan="4">
                  <div className="empty-order">No Orders Found</div>
                </td>
              </tr> */}

            </tbody>
          </table>
        </div>
      </div>
    </div>
   
  )
}

export default Order_detail