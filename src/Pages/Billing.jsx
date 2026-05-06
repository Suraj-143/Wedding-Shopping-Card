import React, { useEffect, useState } from 'react'
import '../assets/css/billing.css'
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

function Billing() {

    const user =  JSON.parse(localStorage.getItem("users"));
    const users = Array.isArray(user) ? user[0] : user;

    console.log("ram = ",users.Id) 
    const navigate = useNavigate();
    const [billingForm,setBillingForm] = useState({});
    const [shippingForm,setShippingForm] = useState({});
    const [carts,setForm] = useState({});
    const [paymentMode , setPayment] = useState();

    const location = useLocation();
    const total = location.state;
    // console.log(total)

    const [state , setState] = useState([]);
    const [city , setCity] = useState([]);
    const [area , setArea] = useState([]);

    const [sameAsBilling, setSameAsBilling] = useState(false);
    useEffect(() => {
        if (sameAsBilling) {
             setShippingForm(billingForm);
            }
        }, [billingForm, sameAsBilling]);


    async function handlesate(){
        try{
            const res = await axios.get("http://localhost/project/read_state.php");
            setState(res.data);
        }catch(err){
            console.log(err);
        }
    }
    useEffect(()=> {
        handlesate();
    }, [])

    async function handlecity(){
        try{
            const res = await axios.get("http://localhost/project/read_city.php");
            setCity(res.data);
        }catch(err){
            console.log(err);
        }
    }
    useEffect(()=> {
        handlecity();
    }, [])

    async function handlearea(){
        try{
            const res = await axios.get("http://localhost/project/read_area.php");
            setArea(res.data);
        }catch(err){
            console.log(err);
        }
    }
    useEffect(()=> {
        handlearea();
    }, [])

    // async function handlecard(){
    //     try{
    //         const res = await axios.get("http://localhost/project/read_cart.php");
    //         setForm(res.data);
    //     }catch(err){
    //         console.log(err);
    //     }
    // }
    // useEffect(()=> {
    //     handlecard();
    // }, [])
    const handleSubmitShipping = async (e) => {
        e.preventDefault();
        if(!sameAsBilling){
            if(!shippingForm.contact || !shippingForm.address || !shippingForm.state_id || !shippingForm.city_id || !shippingForm.area_id ){
                alert("Please fill all shipping details or check 'Same as billing'");
                return;
            }
        }
        try {
            if (paymentMode == "Online") {
                const response = await axios.post(
                    "http://localhost/project/create_order.php",
                    {
                        amount: total,
                    }
                );
                const { order_id, amount} = response.data;

                // 2️⃣ Open Razorpay checkout
                const options = {
                    key: "rzp_test_PvM4GxK9MYlCUc",
                    amount: amount * 100,
                    currency: "INR",
                    order_id: order_id,
                    name: "My Shop",

                    handler: async function (response) {
                        console.log(response)

                        // 3️⃣ Verify payment
                        const verifyRes = await axios.post(
                            "http://localhost/project/verify_payment.php",
                            {
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                                user_id: Number(users.Id),
                                amount: total,
                                pay_mode: "online"
                            }
                        );
                        console.log("Verify API response:", verifyRes.data);
                        if (verifyRes.data.status) {

                            // 4️⃣ Create shipping + order
                            const res = await axios.post(
                                "http://localhost/project/create_shipping.php",
                                {
                                    shipping: shippingForm,
                                    billing: billingForm,
                                    carts: carts,
                                    user_id: users.Id,
                                    payment_method: "online",
                                    order_amount: total
                                }
                            );
                            
                            alert("Payemt Completed")
                            if (res.data.status) {
                                navigate("/Order_detail");
                            }
                           
                        }
                    }
                };

                const rzp = new window.Razorpay(options);
                rzp.open();

            }else{

                const res = await axios.post("http://localhost/project/create_shipping.php", { shipping: shippingForm, billing: billingForm, carts: carts, user_id: users.Id, payment_method: "cod", order_amount: total });
                console.log(res)
                if (res.data.status) {
                    navigate("/Order_detail");
                }
            }
        } catch (error) {
            console.log(error)
        }

    };
  return (
    <>
    <div className='billing'>
        <div className="update-profile-page " >
            <div className="update-profile-card">
                <h2 className="update-title">Billing Form</h2>
                    <form className="feedback-form"  >
                        <label>Mobile</label>
                            <input 
                                name="contact" 
                                placeholder="Enter Your Number" 
                                required
                                value={billingForm.contact}
                                onChange={(e) => setBillingForm({...billingForm, contact: e.target.value})}
                            />
                            <br></br> <br></br>
                            <label>Pincode</label>
                            <input
                                name="pincode"
                                placeholder='Enter Pincode'
                                required
                                value={billingForm.pincode}
                                onChange={(e) => setBillingForm({...billingForm, pincode: e.target.value})}
                            />
                            <br></br><br></br>
                        
                            <label>Address</label>
                            <textarea
                                name="address"
                                type='text'
                                placeholder='Address' required
                                value={billingForm.address}
                                onChange={(e) => setBillingForm({...billingForm, address: e.target.value})}
                            />
                            <br></br><br></br>

                            <label>State</label>
                            {/* <input 
                                name="Name" 
                                type="text" 
                                placeholder="State" 
                                value={billingForm.Name || ""}
                                readOnly/>
                            <br></br><br/> */}

                            <select className="col-xl-12" 
                                name="Name" 
                                style={{height:"40px",width:"100%"}}
                                value={billingForm.state_id || ""} 
                                onChange={(e) => setBillingForm({...billingForm, state_id: e.target.value})}>

                                <option value="">Select State</option>
                                    {state.map((st) => (
                                    <option key={st.id} value={st.Id}>
                                        {st.Name}
                                    </option>
                                     ))}
                            </select>

                            <br></br><br></br>
                            <label>City</label>
                            {/* <input 
                                name="Name" 
                                type="text" 
                                placeholder="City" 
                                readOnly
                            />
                            <br/><br/> */}

                            <select className="col-xl-12"  
                                name="city" 
                                style={{height:"40px",width:"100%"}}
                                value={billingForm.city_id || ""}
                                onChange={(e) => setBillingForm({...billingForm, city_id: e.target.value})}
                                > 
                                <option value="">Select City</option> 
                                    {city.map((sts) => (
                                    <option key={sts.id} value={sts.Id}>
                                        {sts.Name}
                                    </option>
                                     ))}
                            </select>

                            <br></br><br></br>
                            <label>Area</label>
                            {/* <input 
                                name="area" 
                                type="text" 
                                placeholder="Area" 
                               />
                            <br/><br/> */}

                            <select className="col-xl-12"  
                                name="area"  
                                style={{height:"40px",width:"100%"}}
                                value={billingForm.area_id}
                                onChange={(e) => setBillingForm({...billingForm, area_id: e.target.value})}
                                > 
                                <option value="">Select Area</option> 
                                    {area.map((st) => (
                                     <option key={st.id} value={st.Id}>
                                        {st.Name}
                                    </option>
                                     ))}
                            </select>

                            <br></br><br></br>
                            <label>Remarks</label>
                            <textarea 
                                name="remarks" 
                                type="text" 
                                placeholder="Remarks"
                                value={billingForm.remarks}
                                onChange={(e) => setBillingForm({...billingForm, remarks: e.target.value})}/>

                            <label>
                            <input 
                                className='box'
                                type="checkbox"
                                checked={sameAsBilling}
                                onChange={(e) => {const checked = e.target.checked;
                                setSameAsBilling(checked);

                           if (checked) {
                                setShippingForm(billingForm); // copy data
                            } else {
                                setShippingForm({}); // clear if unchecked
                                }
                                    }}
                                        /> Same as billing
                        </label>
                    </form>
            </div>
        </div>
        
    <div className="update-profile-page" style={{paddingBottom:"8%"}}>
        <div className="update-profile-card">
            <h2 className="update-title">Shipping Form</h2>
                <form className="feedback-form">
                    <label>Mobile</label>
                        <input 
                            name="contact" 
                            placeholder="Enter Your Number" 
                            required
                            value={shippingForm.contact}
                            onChange={(e) => setShippingForm({...shippingForm, contact: e.target.value})}
                        />
                        <br></br> <br></br>
                        <label>Pincode</label>
                        <input
                            name="pincode"
                            placeholder='Enter Pincode'
                            required
                            value={shippingForm.pincode}
                            onChange={(e) => setShippingForm({...shippingForm, pincode: e.target.value})}/>
                        <br></br><br></br>
                        
                        <label>Address</label>
                        <textarea
                            name="address"
                            type='text'
                            placeholder='Address' 
                            required
                            value={shippingForm.address}
                            onChange={(e) => setShippingForm({...shippingForm, address: e.target.value})}/>
                        <br></br><br></br>

                        <label>State</label>
                        {/* <input 
                            name="state" 
                            type="text" 
                            placeholder="State" 
                            />
                            <br></br><br/> */}

                        <select className="col-xl-12" 
                            name="state"  
                            style={{height:"40px",width:"100%"}}
                            value={shippingForm.state_id}
                            onChange={(e) => setShippingForm({...shippingForm, state_id: e.target.value})}
                        >
                             <option value="">Select State</option>
                                {state.map((st) => (
                                 <option key={st.id} value={st.Id}>
                                    {st.Name}
                                </option>
                                     ))}
                        </select>

                        <br></br><br></br>
                        <label>City</label>
                        {/* <input 
                            name="city" 
                            type="text" 
                            placeholder="City" 
                            />
                            <br/><br/> */}
                        <select className="col-xl-12"  
                            name="city" 
                            style={{height:"40px",width:"100%"}}
                            value={shippingForm.city_id}
                            onChange={(e) => setShippingForm({...shippingForm, city_id: e.target.value})}
                        > 
                            <option value="">Select City</option> 
                                {city.map((sts) => (
                                 <option key={sts.id} value={sts.Id}>
                                    {sts.Name}
                                </option>
                                     ))}
                        </select>

                        <br></br><br></br>
                        <label>Area</label>
                        {/* <input 
                            name="area" 
                            type="text" 
                            placeholder="Area" 
                            />
                            <br/><br/> */}
                        <select className="col-xl-12"  
                            name="area"  
                            style={{height:"40px",width:"100%"}}
                            value={shippingForm.area_id}
                            onChange={(e) => setShippingForm({...shippingForm, area_id: e.target.value})}
                        > 
                            <option value="">Select Area</option> 
                                {area.map((st) => (
                                 <option key={st.id} value={st.Id}>
                                    {st.Name}
                                </option>
                                     ))}
                        </select>

                        <br></br><br></br>
                        <label>Remarks</label>
                        <textarea 
                            name="remarks" 
                            type="text" 
                            placeholder="Remarks"
                            value={shippingForm.remarks}
                            onChange={(e) => setShippingForm({...shippingForm, remarks: e.target.value})} 
                        />
                        <br/><br/>

                            <div className="sky_form1">
                            <ul>
                                <li >
                                    <label className="radio">
                                    <input 
                                        type="radio" 
                                        name="paymentMethod" value="cash" 
                                        onChange={() => setPayment("Cash")}
                                    />
                                        Cash on Delivery
                                  </label>
                                </li>
                                 
                                <li>
                                    <label className="radio"> 
                                    <input 
                                        type="radio" 
                                        name="paymentMethod" 
                                        value= "Online"
                                        onChange={() => setPayment("Online")}
                                    />
                                        Online Payment
                                    </label>
                                </li>
                            </ul>
                        </div><br></br>
                        <div className="btn-row">
                             <button type="submit" className="feedback-submit-btn" onClick={handleSubmitShipping}>
                                Procced
                                </button>
                        </div>
                </form>
        </div>
    </div>
    </div>
</>
  )
}

export default Billing