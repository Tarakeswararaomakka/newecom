
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const TAGLINES = [
  "Smart shopping for modern users",
  "Fast & secure payments",
  "Quality products guaranteed",
  "Designed for everyday needs",
  "Trusted by growing customers",
];

const GIF_LINK =
  "https://relinksys.com/assets/images/ecommerce.gif";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <style>
        {`
        @keyframes colorShift {
          0% { color: #ffd93d; }
          25% { color: #ff6b9d; }
          50% { color: #6bcb77; }
          75% { color: #4d96ff; }
          100% { color: #ffd93d; }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .brand span {
          animation: colorShift 4s infinite;
          font-weight: 700;
          display: inline-block;
          text-shadow: 0 0 20px rgba(255, 217, 61, 0.3);
        }
        
        .brand span:nth-child(2) {
          animation-delay: 0.5s;
        }
        
        .gif-container {
          animation: float 3s ease-in-out infinite;
        }
        
        .tagline-list li {
          transition: all 0.3s ease;
          position: relative;
          padding-left: 8px;
        }
        
        .tagline-list li::before {
          content: '';
          position: absolute;
          left: -18px;
          top: 50%;
          transform: translateY(-50%);
          width: 6px;
          height: 6px;
          background: linear-gradient(135deg, #ffd93d, #6bcb77);
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        
        .tagline-list li:hover {
          transform: translateX(8px);
          color: #ffd93d;
        }
        
        .tagline-list li:hover::before {
          transform: translateY(-50%) scale(1.5);
          box-shadow: 0 0 10px #ffd93d;
        }
        
        .footer-link {
          position: relative;
          overflow: hidden;
        }
        
        .footer-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #ffd93d, #6bcb77, #4d96ff);
          transition: width 0.3s ease;
        }
        
        .footer-link:hover::after {
          width: 100%;
        }
        
        .social-icon {
          transition: all 0.3s ease;
          cursor: pointer;
          padding: 10px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        
        .social-icon:hover {
          background: linear-gradient(135deg, #ffd93d, #6bcb77);
          transform: translateY(-3px) rotate(5deg);
          box-shadow: 0 5px 15px rgba(255, 217, 61, 0.4);
        }
        
        .footer-gradient {
          background: linear-gradient(135deg, #2b1564, #1a0d3d, #2b1564);
          background-size: 200% 200%;
          animation: gradientShift 10s ease infinite;
        }
        
        @media (max-width: 768px) {
          .footer-layout {
            flex-direction: column;
            text-align: center;
            gap: 35px;
          }
          
          .tagline-list {
            padding-left: 0 !important;
            list-style: none !important;
          }
          
          .tagline-list li::before {
            display: none;
          }
          
          .tagline-list li {
            padding-left: 0 !important;
          }
          
          .brand {
            font-size: 32px !important;
          }
          
          .gif-container {
            width: 120px !important;
          }
          
          .footer-links {
            flex-wrap: wrap;
          }
        }
        
        @media (max-width: 480px) {
          .brand {
            font-size: 28px !important;
          }
          
          .footer-links {
            flex-direction: column;
            gap: 12px !important;
          }
        }
      `}
      </style>

      <div className="footer-gradient" style={styles.footerInner}>
        <div className="footer-layout" style={styles.layout}>
          {/* LEFT : IMAGE */}
          <div style={styles.left}>
            <div className="gif-container" style={styles.gifContainer}>
              <img
                src={GIF_LINK}
                width={300}
                height={100}
                
                alt="Happy Mart animation"
                style={styles.gif}
                loading="lazy"
              />
            </div>
          </div>

          {/* MIDDLE : BRAND + LINKS */}
          <div style={styles.middle}>
            <h2 className="brand" style={styles.brand}>
              <span>Happy</span> <span>Mart</span>
            </h2>
            <div className="footer-links" style={styles.links}>
              <Link to="/about" className="footer-link" style={styles.link}>
                About
              </Link>
              <Link to="/contact" className="footer-link" style={styles.link}>
                Contact
              </Link>
              <Link to="/policies" className="footer-link" style={styles.link}>
                Policy
              </Link>
            </div>
            <div style={styles.icons}>
              <div className="social-icon">
                <FaFacebookF />
              </div>
              <div className="social-icon">
                <FaInstagram />
              </div>
              <div className="social-icon">
                <FaTwitter />
              </div>
            </div>
          </div>

          {/* RIGHT : TAGLINES */}
          <div style={styles.right}>
            <ul className="tagline-list" style={styles.list}>
              {TAGLINES.map((text, i) => (
                <li key={i} style={styles.listItem}>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p style={styles.copy}>© 2025 Happy Mart. All rights reserved by TARAK.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#2b1564",
    overflow: "hidden",
  },
  footerInner: {
    padding: "50px 20px 30px",
    color: "#fff",
  },
  layout: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "40px",
  },
  left: {
    width: "150px",
  },
  gifContainer: {
    width: "100%",
  },
  gif: {
    width: "100%",
    objectFit: "contain",
    background: "transparent",
    filter: "drop-shadow(0 0 20px rgba(255, 217, 61, 0.2))",
  },
  middle: {
    textAlign: "center",
    flex: "1",
  },
  brand: {
    fontSize: "36px",
    marginBottom: "15px",
    letterSpacing: "1px",
  },
  links: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    marginBottom: "20px",
  },
  link: {
    color: "#ddd",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "15px",
    padding: "5px 0",
  },
  icons: {
    display: "flex",
    gap: "16px",
    justifyContent: "center",
    fontSize: "18px",
  },
  right: {
    maxWidth: "280px",
  },
  list: {
    listStyle: "disc",
    paddingLeft: "18px",
    fontSize: "14px",
    lineHeight: "2",
    color: "#e0e0e0",
  },
  listItem: {
    cursor: "default",
    marginBottom: "8px",
  },
  copy: {
    textAlign: "center",
    marginTop: "40px",
    fontSize: "13px",
    color: "#aaa",
    letterSpacing: "0.5px",
  },
};

export default Footer;