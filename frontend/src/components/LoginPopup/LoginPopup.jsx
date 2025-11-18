import React, { useContext, useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../Context/StoreContext";
import axios from "axios";
import { toast } from "react-toastify";

// InputField Component
const InputField = ({ name, type, placeholder, value, onChange }) => (
  <input
    name={name}
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    required
  />
);

const LoginPopup = ({ setShowLogin }) => {
  const { setToken, url, loadCartData } = useContext(StoreContext);
  const [formState, setFormState] = useState("Sign Up");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  // Handle input field change
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  // Validate email format
  const validateEmail = (email) =>
    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/.test(email);

  // Validate password length
  const validatePassword = (password) => password.length >= 6;

  // Form validation logic
  const validateForm = () => {
    if (formState === "Sign Up") {
      return (
        formData.name &&
        validateEmail(formData.email) &&
        validatePassword(formData.password)
      );
    }
    return validateEmail(formData.email) && formData.password;
  };

  // Handle form submission (login or sign up)
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fill in all fields correctly.");
      return;
    }

    setIsLoading(true);
    const endpoint =
      formState === "Login" ? "/api/user/login" : "/api/user/register";
    const newUrl = `${url}${endpoint}`;

    try {
      const response = await axios.post(newUrl, formData);
      if (response.data.success) {
        if (formState === "Login") {
          // Store userId after login
          localStorage.setItem("userId", response.data.user._id);
          // Save the token in localStorage and update the context
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          loadCartData({ token: response.data.token });
        }

        // Only close the popup after successful login
        if (formState === "Login") {
          setShowLogin(false); // Close the popup after login
        }

        // If it's a sign-up, switch to the "Login" form
        if (formState === "Sign Up") {
          setFormState("Login"); // Switch to Login form after successful sign up
          setFormData({ email: "", password: "" }); // Reset form fields
        }
      } else {
        toast.error(response.data.message || "An error occurred");
        console.log(response.data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "An error occurred");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Switch between "Login" and "Sign Up"
  const toggleFormState = () => {
    setFormState((prev) => {
      const newState = prev === "Login" ? "Sign Up" : "Login";
      setFormData({ name: "", email: "", password: "" }); // Reset form fields on switch
      return newState;
    });
  };

  return (
    <div className="login-popup">
      <form onSubmit={handleFormSubmit} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{formState}</h2>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt="Close login popup"
            aria-label="Close login popup"
          />
        </div>

        <div className="login-popup-inputs">
          {/* Name input (only visible during "Sign Up") */}
          {formState === "Sign Up" && (
            <InputField
              name="name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={handleInputChange}
            />
          )}
          {/* Common email input */}
          <InputField
            name="email"
            type="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleInputChange}
          />
          {/* Common password input */}
          <InputField
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
          />
        </div>

        <button type="submit" disabled={!validateForm() || isLoading}>
          {isLoading
            ? "Processing..."
            : formState === "Login"
            ? "Login"
            : "Create account"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>

        <p>
          {formState === "Login" ? (
            <>
              Create a new account?{" "}
              <span onClick={toggleFormState}>Click here</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={toggleFormState}>Login here</span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default LoginPopup;
