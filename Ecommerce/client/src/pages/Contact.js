

// import React from "react";
// import Layout from "../Components/Layout/Layout";


// const Contact = () => {
//   return (
//     <Layout title={"contact-us"}>
//       <section className="contact-section">
//         <div className="contact-container">
//           {/* Left: Image */}
//           <div className="contact-image">
//             <div className="image-placeholder">
//               <img
//                 src="./Images/cont.jpg"
//                 alt="Customer Support - Tarak Tech Store"
//                 className="contact-img-real"
//               />
//               <span>Contact Image</span>
//             </div>
//           </div>

//           {/* Right: Content */}
//           <div className="contact-content">
//             <h1>We’re Here to Help You!</h1>
//             <p>
//               Have questions about your order, products, or services? Our
//               support team is always ready to assist you. Reach out and we’ll
//               respond as soon as possible.
//             </p>

//             <div className="contact-details">
//               <p>
//                 <i className="fas fa-envelope"></i>
//                 support@taraktechstore.com
//               </p>
//               <p>
//                 <i className="fas fa-phone"></i>
//                 +91 98765 43210
//               </p>
//               <p>
//                 <i className="fas fa-map-marker-alt"></i>
//                 Hyderabad, Telangana, India
//               </p>
//             </div>

//             <a href="mailto:support@taraktechstore.com" className="contact-btn">
//               <i className="fas fa-envelope"></i> Contact Support
//             </a>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default Contact;

import React from "react";
import Layout from "../Components/Layout/Layout";

const Contact = () => {
  // Dummy Google Maps embed URL for a tech/office location (Replace with your actual location)
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.9145558157774!2d78.3840742!3d17.4116853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc958d929944df3%3A0x6331a986c7524951!2sHitech%20City!5e0!3m2!1sen!2sin!4v1682855500000!5m2!1sen!2sin";

  // Placeholder image for the main contact visual
  const contactImageUrl =
    "https://static.vecteezy.com/system/resources/thumbnails/005/732/516/small/e-commerce-online-shopping-digital-marketing-internet-business-technology-concept-on-virtual-screen-free-photo.jpg";

  const contactDetails = [
    {
      icon: "bi-envelope-fill",
      title: "Email Support",
      value: "support@taraktechstore.com",
      link: "mailto:support@taraktechstore.com",
      description: "Our primary support channel for all inquiries.",
    },
    {
      icon: "bi-phone-fill",
      title: "Phone/WhatsApp",
      value: "+91 98765 43210",
      link: "tel:+919876543210",
      description: "Call or text us during business hours (9 AM - 6 PM IST).",
    },
    {
      icon: "bi-geo-alt-fill",
      title: "Corporate Office",
      value: "Hyderabad, Telangana, India",
      link: "#map-section",
      description: "Our main office location (visits by appointment only).",
    },
  ];

  return (
    <Layout title={"Contact Us - Tarak Tech Store"}>
      <style>{`
                /* General Section Styling */
                .contact-page-section {
                    padding: 60px 0;
                    background-color: #f7f9fc;
                }
                .contact-title {
                    color: #343a40;
                    font-weight: 700;
                    margin-bottom: 30px;
                }
                
                /* Main Hero/Image Section */
                .contact-hero-image {
                    background-image: url(${contactImageUrl});
                    background-size: cover;
                    background-position: center;
                    height: 350px;
                    border-radius: 12px;
                    overflow: hidden;
                    position: relative;
                }
                .contact-hero-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.5);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    color: white;
                    padding: 20px;
                }
                .contact-hero-overlay h1 {
                    font-size: 2.5rem;
                    font-weight: 800;
                    margin-bottom: 10px;
                }
                
                /* Detail Cards */
                .detail-card {
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                    border: 1px solid #e9ecef;
                    border-left: 5px solid var(--card-color);
                    border-radius: 8px;
                    padding: 20px;
                    height: 100%;
                }
                .detail-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
                }
                .detail-card i {
                    font-size: 2rem;
                    color: var(--card-color);
                    margin-right: 15px;
                }
                .detail-link {
                    font-weight: 600;
                    color: #007bff;
                    text-decoration: none;
                }
                .detail-link:hover {
                    color: var(--card-color);
                    text-decoration: underline;
                }

                /* Map Section */
                .map-container {
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                    height: 400px;
                }
                .map-container iframe {
                    width: 100%;
                    height: 100%;
                    border: 0;
                }

            `}</style>

      <div className="contact-page-section">
        <div className="container" style={{ maxWidth: "1200px" }}>
          {/* 1. Hero Image and Title */}
          <div className="contact-hero-image mb-5">
            <div className="contact-hero-overlay">
              <div>
                <h1>We’re Here to Help You!</h1>
                <p className="lead">
                  Have questions about your order, products, or services? Our
                  support team is always ready to assist you.
                </p>
              </div>
            </div>
          </div>

          {/* 2. Contact Detail Cards */}
          <h2 className="contact-title text-center mb-4">
            Reach Out to Our Team
          </h2>
          <div className="row g-4 mb-5">
            {contactDetails.map((detail, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div
                  className="detail-card bg-white"
                  style={{
                    "--card-color":
                      index === 0
                        ? "#007bff"
                        : index === 1
                        ? "#28a745"
                        : "#ffc107",
                  }}
                >
                  <div className="d-flex align-items-center mb-3">
                    <i className={`bi ${detail.icon}`}></i>
                    <div>
                      <h5 className="mb-0 fw-bold">{detail.title}</h5>
                      <small className="text-muted">{detail.description}</small>
                    </div>
                  </div>
                  <a href={detail.link} className="detail-link">
                    {detail.value}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* 3. Get in Touch Section */}
          <div className="row g-5 align-items-center mb-5">
            <div className="col-lg-6">
              <h3 className="fw-bold mb-3 text-primary">
                Need Direct Assistance?
              </h3>
              <p className="text-muted">
                If your query is complex or requires immediate attention, please
                don't hesitate to use our primary channels. We aim to respond to
                all emails within 24 hours during business days.
              </p>
              <a
                href="mailto:support@taraktechstore.com"
                className="btn btn-lg btn-primary shadow-sm mt-3 px-4 py-2"
              >
                <i className="bi bi-chat-dots-fill me-2"></i> Send an Email Now
              </a>
            </div>
            <div className="col-lg-6">
              <div className="p-4 bg-light rounded-3">
                <h4 className="fw-bold mb-3">Operating Hours</h4>
                <ul className="list-unstyled">
                  <li>
                    <i className="bi bi-clock-fill me-2 text-success"></i>{" "}
                    Monday - Friday: 9:00 AM - 6:00 PM
                  </li>
                  <li>
                    <i className="bi bi-clock-fill me-2 text-danger"></i>{" "}
                    Saturday - Sunday: Closed
                  </li>
                  <li>
                    <i className="bi bi-globe me-2 text-info"></i> Timezone: IST
                    (Indian Standard Time)
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4. Location Map */}
          <h2 className="contact-title text-center mb-4 mt-5" id="map-section">
            Our Location
          </h2>
          <div className="map-container">
            <iframe
              src={mapEmbedUrl}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location Map"
            ></iframe>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;