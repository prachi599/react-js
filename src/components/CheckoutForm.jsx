  import React from 'react';
import './CheckoutForm.css'; 
import { FaPerson } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaAddressBook } from "react-icons/fa6";
import { FaCity } from "react-icons/fa6";

const CheckoutForm = () => {
  return (
    <div className="checkout-container">
      <h1>Checkout Form</h1>
      <form className="checkout-form">
        <div className="form-section billing">
          <h3>Billing Address</h3>

          <label> <FaPerson /> Full Name</label>
          <input type="text" placeholder="Full Name" />

          <label><MdEmail /> Email</label>
          <input type="email" placeholder="email@example.com" />

          <label> <FaAddressBook />Address</label>
          <input type="text" placeholder="1234 Main St" />

          <label> <FaCity />City</label>
          <input type="text" placeholder="City" />

          <div className="row">
            <div className="column">
              <label>State</label>
              <input type="text" placeholder="State" />
            </div>
            <div className="column">
              <label>Zip</label>
              <input type="text" placeholder="Zip" />
            </div>
          </div>
        </div>

        <div className="form-section payment">
          <h3>Payment</h3>
          <label>Accepted Cards</label>
          <div className="card-icons">
            <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" />
            <img src="https://img.icons8.com/color/48/mastercard-logo.png" alt="MasterCard" />
            <img src="https://img.icons8.com/color/48/amex.png" alt="AmEx" />
            <img src="https://img.icons8.com/color/48/discover.png" alt="Discover" />
          </div>

          <label>Name on Card</label>
          <input type="text" placeholder="Name on Card" />

          <label>Credit card number</label>
          <input type="text" placeholder="1111-2222-3333-4444" />

          <label>Exp Month</label>
          <input type="text" placeholder="September" />

          <div className="row">
            <div className="column">
              <label>Exp Year</label>
              <input type="text" placeholder="2063" />
            </div>
            <div className="column">
              <label>CVV</label>
              <input type="text" placeholder="123" />
            </div>
          </div>
        </div>

        <label className="checkbox">
          <input type="checkbox" /> Shipping address same as billing
        </label>

        <button type="submit" className="btn">Continue to Checkout</button>
      </form>
    </div>
  );
};

export default CheckoutForm;
