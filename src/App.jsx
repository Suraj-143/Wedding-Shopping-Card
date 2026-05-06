import { Route, Routes } from 'react-router-dom'
import './assets/css/bootstrap.css'
import './assets/css/flexslider.css'
import './assets/css/form.css'
import './assets/css/jquery-ui.css'
import './assets/css/memenu.css'
import './assets/css/style.css'
import './assets/css/Profile.css'
import Header from './Componant/Header'
import Footer from './Componant/Footer'
import Home from './Pages/Home'
import Products from './Pages/Product'
import Feedback from './Pages/Feedback'
import Contact from './Pages/Contact'
import Account from './Pages/Account'
import Login from './Pages/Login'
import Checkout from './Pages/Checkout'
import Billing from './Pages/Billing'
import Single from './Pages/Single'
import UpdatePassword from './Pages/UpdatePassword'
import Updateprofile from './Pages/Updateprofile'
import Order_detail from './Pages/Order_detail'
import Profile from './Pages/Userprofile'
function App() {


  return (
    <>
      <div className="header-top">
      <Header/>
      </div>
        <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Products' element={<Products/>}/>
        <Route path='/Feedback' element={<Feedback/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/Account' element={<Account/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Checkout' element={<Checkout/>}/> 
        <Route path='/Billing' element={<Billing/>}/>
        <Route path='/Single' element={<Single/>}/>
        <Route path='/UpdatePassword' element={<UpdatePassword/>}/>
        <Route path='/UpdateProfile' element={<Updateprofile/>}/>
        <Route path='/Order_detail' element={<Order_detail/>}/>
        <Route path='/Profile' element={<Profile/>}/>
       </Routes>
      <Footer/>
    </>
  )
}

export default App
