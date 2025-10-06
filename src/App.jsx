import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";  

import Navbar from "./Components/Navbar";
import Navbarseller from "./Components/Seller/Navbarseller";
import NavbarAdmin from "./Components/Admin/Adminnav";
import Buyernavbar from "./Components/Buyer/Buyernavbar";


import Footer from "./Components/Footer";


import Home from "./Components/Home";
import Aboutus from "./Components/Aboutus";
import Contactus from "./Components/Contactus";
import Signup from "./Components/Signup";
import Login from "./Components/Login";
import ResetPassword from "./Components/Buyer/ResetPassword"; //  Import ResetPassword


import Adminhom from "./Components/Admin/Adminhom";
import Manageuser from "./Components/Admin/Manageuser";
import Manageproduct from "./Components/Admin/Manageproduct";
import Orderadmin from "./Components/Admin/Orderadmin";
import Feedbackad from "./Components/Admin/Feedbackad";
import Paymentadmin from "./Components/Admin/Paymentadmin";
import Reportsadmin from "./Components/Admin/Reportsadmin";
import ProfileAdmin from "./Components/Admin/Profileadmin";


import SellerHome from "./Components/Seller/SellerHome";
import SellerProducts from "./Components/Seller/SellerProducts";
import SellerOrders from "./Components/Seller/SellerOrders";
import SellerPayments from "./Components/Seller/SellerPayments";
import SellerReturns from "./Components/Seller/SellerReturns";
import SellerReports from "./Components/Seller/SellerReports";
import SellerRatings from "./Components/Seller/SellerRatings";
import SellerProfile from "./Components/Seller/SellerProfile";
import SellerNotifications from "./Components/Seller/SellerNotifications";


import Buyerhome from "./Components/Buyer/Buyerhome";
import Buyercategories from "./Components/Buyer/Buyercategories";
import Buyerorders from "./Components/Buyer/Buyerorders";
import Buyerwishlist from "./Components/Buyer/Buyerwishlist";
import Buyercart from "./Components/Buyer/Buyercart";
import Buyerprofile from "./Components/Buyer/Buyerprofile";
import Buynow from "./Components/Buyer/Buynow"; 

const App = () => {
  
  const renderLayout = (type, PageComponent) => {
    let NavbarComponent;
    if (type === "admin") NavbarComponent = <NavbarAdmin />;
    else if (type === "seller") NavbarComponent = <Navbarseller />;
    else if (type === "buyer") NavbarComponent = <Buyernavbar />;
    else NavbarComponent = <Navbar />;

    return (
      <>
        {NavbarComponent}
        <PageComponent />
        <Footer />
      </>
    );
  };

  return (
   
    <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
      <Routes>
       
        <Route path="/" element={renderLayout("public", Home)} />
        <Route path="/about" element={renderLayout("public", Aboutus)} />
        <Route path="/contact" element={renderLayout("public", Contactus)} />
        <Route path="/signup" element={renderLayout("public", Signup)} />
        <Route path="/login" element={renderLayout("public", Login)} />
        <Route path="/buyer/reset-password" element={renderLayout("public", ResetPassword)} /> {/* ✅ ResetPassword route */}

        
        <Route path="/admin/home" element={renderLayout("admin", Adminhom)} />
        <Route path="/admin/users" element={renderLayout("admin", Manageuser)} />
        <Route path="/admin/products" element={renderLayout("admin", Manageproduct)} />
        <Route path="/admin/orders" element={renderLayout("admin", Orderadmin)} />
        <Route path="/admin/feedback" element={renderLayout("admin", Feedbackad)} />
        <Route path="/admin/payments" element={renderLayout("admin", Paymentadmin)} />
        <Route path="/admin/reports" element={renderLayout("admin", Reportsadmin)} />
        <Route path="/admin/profile" element={renderLayout("admin", ProfileAdmin)} />
        <Route path="/admin" element={<Navigate to="/admin/home" replace />} />


        <Route path="/seller/home" element={renderLayout("seller", SellerHome)} />
        <Route path="/seller/products" element={renderLayout("seller", SellerProducts)} />
        <Route path="/seller/orders" element={renderLayout("seller", SellerOrders)} />
        <Route path="/seller/payments" element={renderLayout("seller", SellerPayments)} />
        <Route path="/seller/returns" element={renderLayout("seller", SellerReturns)} />
        <Route path="/seller/reports" element={renderLayout("seller", SellerReports)} />
        <Route path="/seller/feedback" element={renderLayout("seller", SellerRatings)} />
        <Route path="/seller/profile" element={renderLayout("seller", SellerProfile)} />
        <Route path="/seller/notifications" element={renderLayout("seller", SellerNotifications)} />
        <Route path="/seller" element={<Navigate to="/seller/home" replace />} />

       
        <Route path="/buyer/home" element={renderLayout("buyer", Buyerhome)} />
        <Route path="/buyer/categories" element={renderLayout("buyer", Buyercategories)} />
        <Route path="/buyer/orders" element={renderLayout("buyer", Buyerorders)} />
        <Route path="/buyer/wishlist" element={renderLayout("buyer", Buyerwishlist)} />
        <Route path="/buyer/cart" element={renderLayout("buyer", Buyercart)} />
        <Route path="/buyer/buynow" element={renderLayout("buyer", Buynow)} /> 
        <Route path="/buyer/profile" element={renderLayout("buyer", Buyerprofile)} />
        <Route path="/buyer" element={<Navigate to="/buyer/home" replace />} />
      </Routes>
    </GoogleOAuthProvider>
  );
};

export default App;
