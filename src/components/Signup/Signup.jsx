import { useState } from "react";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Signup Successful!");
    setFormData({ name: "", phone: "", email: "", password: "" });
  };

  return (
    <div className="signup-bg">
      <div className="signup-overlay">
        <form className="signup-box" onSubmit={handleSubmit}>
          <h2><u>Signup</u></h2>

          <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <input name="phone" placeholder="Mobile Number" value={formData.phone} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
