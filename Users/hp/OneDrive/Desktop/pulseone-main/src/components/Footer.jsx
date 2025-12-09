import "./footer.css"
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Whatsapp from "./Whatsapp";
import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <Whatsapp />
      <div className="footer-bg"></div>
      <div className="footer-container">
        <div className="footer-grid">
          {/* Logo */}
          <div>
            <div className="footer-brand">
              <div className="logo"><img alt="PulseOne Logo" src="logo.svg" /><span className="logo-text">PulseOne</span></div>
            </div>
            <p className="footer-description">
              Transforming healthcare access through innovative technology and seamless connectivity.
            </p>
          </div>

          <div className="msmkdkf">
            {/* Company */}
            <div>
              <h4 className="footer-section-title">Company</h4>
              <ul className="footer-links">
                <li><Link to="/about">About Us</Link></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
                <li><Link to="/blog">Blog</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="footer-section-title">Legal</h4>
              <ul className="footer-links">
                <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">HIPAA Compliance</a></li>
                <li><a href="#">Security</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="footer-section-title">Support</h4>
              <ul className="footer-links">
                <li><a href="#">Help Center</a></li>
                <li><Link to="/contact">Contact Us</Link></li>

              </ul>
            </div>
          </div>
        </div>
        <div className="divinfo">
          <div className="contact-item">
            <img src="/mail.png" alt="mail" className="iconsize" />
            <a href="mailto:wecare@pulseone.in" className="email">
              <span className="contactlabel">Email:</span> wecare@pulseone.in
            </a>
          </div>

          <div className="contact-item">
            <img src="/telephone.png" alt="phone" className="iconsize" />
            <p>
              <span className="contactlabel">Phone:</span> +918130855300
            </p>
          </div>

          <div className="contact-item">
            <img src="/pin.png" alt="address" className="iconsize" />
            <p>
              <span className="contactlabel">Address:</span><br />
              A-167, First Floor, Sector 63 Rd,<br />
              A Block, Sector 63,<br />
              Noida, Uttar Pradesh 201309
            </p>
          </div>

          {/* ✅ Social Media Links */}
          <div className="socialmedia-icons">
            <a href="https://www.facebook.com/pulseonehealth" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg
                className="iconsize"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 50 50"
                width="20"
                height="20"
                fill="#000000"
              >
                <path d="M40,0H10C4.486,0,0,4.486,0,10v30c0,5.514,4.486,10,10,10h30c5.514,0,10-4.486,10-10V10C50,4.486,45.514,0,40,0z M39,17h-3 
      c-2.145,0-3,0.504-3,2v3h6l-1,6h-5v20h-7V28h-3v-6h3v-3c0-4.677,1.581-8,7-8c2.902,0,6,1,6,1V17z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/company/zeencare/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg
                className="iconsize"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                style={{
                  backgroundColor: "#000000",
                  borderRadius: "4px", // make it slightly rounded; use 50% for circle
                  padding: "",
                }}
              >
                <path
                  fill="#FFFFFF"
                  d="M21,21H17V14.25C17,13.19 15.81,12.31 14.75,12.31C13.69,12.31 13,13.19 13,14.25V21H9V9H13V11
         C13.66,9.93 15.36,9.24 16.5,9.24C19,9.24 21,11.28 21,13.75V21M7,21H3V9H7V21
         M5,3A2,2 0 0,1 7,5A2,2 0 0,1 5,7A2,2 0 0,1 3,5A2,2 0 0,1 5,3Z"
                />
              </svg>
              </a>
            <a href="https://www.instagram.com/pulseonehealth/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 169.063 169.063"
                width="20"
                height="20"
                className="iconsize"
                fill="#000000"
              >
                <g>
                  <path d="M122.406,0H46.654C20.929,0,0,20.93,0,46.655v75.752c0,25.726,20.929,46.655,46.654,46.655h75.752
        c25.727,0,46.656-20.93,46.656-46.655V46.655C169.063,20.93,148.133,0,122.406,0z M154.063,122.407
        c0,17.455-14.201,31.655-31.656,31.655H46.654C29.2,154.063,15,139.862,15,122.407V46.655C15,29.201,29.2,15,46.654,15h75.752
        c17.455,0,31.656,14.201,31.656,31.655V122.407z" />
                  <path d="M84.531,40.97c-24.021,0-43.563,19.542-43.563,43.563c0,24.02,19.542,43.561,43.563,43.561s43.563-19.541,43.563-43.561
        C128.094,60.512,108.552,40.97,84.531,40.97z M84.531,113.093c-15.749,0-28.563-12.812-28.563-28.561
        c0-15.75,12.813-28.563,28.563-28.563s28.563,12.813,28.563,28.563C113.094,100.281,100.28,113.093,84.531,113.093z" />
                  <path d="M129.921,28.251c-2.89,0-5.729,1.17-7.77,3.22c-2.051,2.04-3.23,4.88-3.23,7.78c0,2.891,1.18,5.73,3.23,7.78
        c2.04,2.04,4.88,3.22,7.77,3.22c2.9,0,5.73-1.18,7.78-3.22c2.05-2.05,3.22-4.89,3.22-7.78c0-2.9-1.17-5.74-3.22-7.78
        C135.661,29.421,132.821,28.251,129.921,28.251z" />
                </g>
              </svg>
            </a>
            {/* <a href="https://twitter.com/pulseonehealth" target="_blank" rel="noopener noreferrer" className="social-icon">
              <img src="/twitter.png" alt="Twitter" className="iconsize" />
            </a>  */}
          </div>
        </div>

        {/* Social Icons & Copyright */}
        <div className="footer-bottom">
          <p className="footer-copyright">&copy; 2025 PulseOne - Product of Zeencare Healthtech Pvt Ltd. All rights reserved.</p> <a href="https://www.mousencheese.design" target="_blank" rel="noopener noreferrer" className="footer-copyright">
            Designed By Mouse & Cheese Design Studio
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
