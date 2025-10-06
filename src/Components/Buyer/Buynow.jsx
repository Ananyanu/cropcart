import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Box,
  Typography,
  TextField,
  Avatar,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import axios from "axios";

function Buynow() {
  const [product, setProduct] = useState(null);
  const [delivery, setDelivery] = useState({
    fullName: "",
    phone: "",
    address: "",
    pincode: "",
    city: "",
    state: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [errors, setErrors] = useState({});


  useEffect(() => {
    const savedProduct = JSON.parse(localStorage.getItem("buynow"));
    if (savedProduct) setProduct(savedProduct);
  }, []);

 
  const handleChangeDelivery = (e) => {
    const { name, value } = e.target;
    setDelivery((prev) => ({ ...prev, [name]: value }));
  };

 
  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value) || 1;
    if (product) setProduct((prev) => ({ ...prev, quantity }));
  };

 
  const validate = () => {
    const newErrors = {};
    if (!delivery.fullName) newErrors.fullName = "Name is required.";
    if (!/^\d{10}$/.test(delivery.phone))
      newErrors.phone = "Phone must be 10 digits.";
    if (!delivery.address) newErrors.address = "Address is required.";
    if (!/^\d{6}$/.test(delivery.pincode))
      newErrors.pincode = "Pincode must be 6 digits.";
    if (!delivery.city) newErrors.city = "City is required.";
    if (!delivery.state) newErrors.state = "State is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRazorpayPayment = async () => {
    const res = await loadRazorpayScript();
    if (!res) {
      alert("Razorpay SDK failed to load. Check your internet connection.");
      return;
    }

    const totalAmount = product.price * (product.quantity || 1);

    
    const orderResponse = await axios.post("http://localhost:4500/api/payments/create", {
      amount: totalAmount,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    const { order } = orderResponse.data;

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: "INR",
      name: "CropCart",
      description: "Payment for your order",
      order_id: order.id,
      handler: async (response) => {
        const verifyRes = await axios.post("http://localhost:4500/api/payments/verify", {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });

        if (verifyRes.data.success) {
          alert("✅ Payment successful and verified!");
        } else {
          alert("❌ Payment verification failed!");
        }
      },
      prefill: {
        name: delivery.fullName,
        email: "user@example.com",
        contact: delivery.phone,
      },
      theme: {
        color: "#008000",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

 
  const handleConfirmOrder = () => {
    if (!validate()) return;

    if (paymentMethod === "cod") {
      alert(`🛒 Order placed successfully! Pay on delivery.`);
    } else {
      handleRazorpayPayment();
    }
  };

  if (!product) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h5" align="center">
          No product selected for Buy Now.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
          <b>Buy Now</b>
        </Typography>

        <Box sx={{ display: "flex", gap: 4, flexDirection: { xs: "column", md: "row" } }}>
        
          <Box sx={{ flex: 1 }}>
            <Avatar
              variant="square"
              src={product.image}
              alt={product.name}
              sx={{ width: "100%", height: 200, mb: 2 }}
            />
            <Typography variant="h6">{product.name}</Typography>
            <Typography variant="subtitle1">Price: ₹{product.price}</Typography>
            <TextField
              type="number"
              label="Quantity"
              value={product.quantity || 1}
              onChange={handleQuantityChange}
              sx={{ mt: 2, width: "100px" }}
              InputProps={{ inputProps: { min: 1 } }}
            />
            <Typography variant="subtitle1" sx={{ mt: 2 }}>
              Total: ₹{product.price * (product.quantity || 1)}
            </Typography>
          </Box>

          
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography variant="h6">Delivery Details</Typography>
            <TextField
              label="Full Name"
              name="fullName"
              value={delivery.fullName}
              onChange={handleChangeDelivery}
              fullWidth
              error={!!errors.fullName}
              helperText={errors.fullName}
            />
            <TextField
              label="Phone Number"
              name="phone"
              value={delivery.phone}
              onChange={handleChangeDelivery}
              fullWidth
              error={!!errors.phone}
              helperText={errors.phone}
            />
            <TextField
              label="Address"
              name="address"
              value={delivery.address}
              onChange={handleChangeDelivery}
              fullWidth
              error={!!errors.address}
              helperText={errors.address}
            />
            <TextField
              label="Pincode"
              name="pincode"
              value={delivery.pincode}
              onChange={handleChangeDelivery}
              fullWidth
              error={!!errors.pincode}
              helperText={errors.pincode}
            />
            <TextField
              label="City"
              name="city"
              value={delivery.city}
              onChange={handleChangeDelivery}
              fullWidth
              error={!!errors.city}
              helperText={errors.city}
            />
            <TextField
              label="State"
              name="state"
              value={delivery.state}
              onChange={handleChangeDelivery}
              fullWidth
              error={!!errors.state}
              helperText={errors.state}
            />

           
            <FormControl sx={{ mt: 2 }}>
              <FormLabel>Payment Method</FormLabel>
              <RadioGroup
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <FormControlLabel
                  value="razorpay"
                  control={<Radio />}
                  label="Pay Online (Razorpay)"
                />
                <FormControlLabel
                  value="cod"
                  control={<Radio />}
                  label="Cash on Delivery"
                />
              </RadioGroup>
            </FormControl>
          </Box>
        </Box>

        
        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 4 }}
          onClick={handleConfirmOrder}
        >
          Confirm Order
        </Button>
      </Paper>
    </Container>
  );
}

export default Buynow;


