import React, { useState } from "react";
import axios from "axios";
import "./contact.css";

const Contact = () => {
  // State to store form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    try {
      const response = await axios.post(
        "https://pulseone.in/contact.php",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Response:", response.data);
      alert("Message sent successfully!");
      // Reset form after successful submission
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Try again!");
    }
  };

  return (
    <div className="contactparent">
      <div className="wp-form-container">
        <div className="wp-form-header">
          <h2>Contact Us</h2>
        </div>
        <form className="wp-form" onSubmit={handleSubmit}>
          <div className="wp-form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="wp-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="wp-form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              placeholder="Write your message"
              required
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>
          <button type="submit" className="wp-form-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
