// // import React from "react";
// // import Layout from "../Components/Layout/Layout";

// // const Policies = () => {
// //   return (
// //     <Layout title="Privacy Policy">
// //       <div style={{ padding: "40px 20px", maxWidth: "900px", margin: "auto" }}>
// //         <h1
// //           style={{
// //             fontSize: "32px",
// //             fontWeight: "bold",
// //             marginBottom: "20px",
// //             textAlign: "center",
// //           }}
// //         >
// //           Privacy Policy
// //         </h1>

// //         <p
// //           style={{ fontSize: "17px", lineHeight: "1.7", marginBottom: "20px" }}
// //         >
// //           At <strong>[Your Store Name]</strong>, we are committed to protecting
// //           your personal information and ensuring a safe and secure shopping
// //           experience. This Privacy Policy explains how we collect, use, and
// //           safeguard your data when you interact with our website.
// //         </p>

// //         <h2 style={{ fontSize: "24px", fontWeight: "600", marginTop: "25px" }}>
// //           Information We Collect
// //         </h2>
// //         <ul style={{ fontSize: "17px", lineHeight: "1.7", marginTop: "10px" }}>
// //           <li>Name, email address, phone number, and shipping details</li>
// //           <li>
// //             Payment information (processed securely through trusted payment
// //             gateways)
// //           </li>
// //           <li>Device and browsing details for improving user experience</li>
// //           <li>Order history and customer support communication</li>
// //         </ul>

// //         <h2 style={{ fontSize: "24px", fontWeight: "600", marginTop: "25px" }}>
// //           How We Use Your Information
// //         </h2>
// //         <ul style={{ fontSize: "17px", lineHeight: "1.7", marginTop: "10px" }}>
// //           <li>To process and deliver your orders</li>
// //           <li>
// //             To communicate promotions, offers, and updates (only with your
// //             consent)
// //           </li>
// //           <li>To improve website performance and user experience</li>
// //           <li>To provide customer support and resolve issues</li>
// //           <li>To protect against unauthorized activity and prevent fraud</li>
// //         </ul>

// //         <h2 style={{ fontSize: "24px", fontWeight: "600", marginTop: "25px" }}>
// //           Data Protection & Security
// //         </h2>
// //         <p style={{ fontSize: "17px", lineHeight: "1.7" }}>
// //           Your security is our top priority. All payment transactions are
// //           encrypted and handled through secure payment gateways. We never store
// //           your credit card or debit card information on our servers.
// //         </p>

// //         <h2 style={{ fontSize: "24px", fontWeight: "600", marginTop: "25px" }}>
// //           Sharing of Personal Information
// //         </h2>
// //         <p style={{ fontSize: "17px", lineHeight: "1.7" }}>
// //           We do not sell or trade your personal information. We may share data
// //           only with trusted service providers (e.g., delivery partners, payment
// //           gateways) solely for order fulfillment and customer service purposes.
// //         </p>

// //         <h2 style={{ fontSize: "24px", fontWeight: "600", marginTop: "25px" }}>
// //           Cookies & Tracking
// //         </h2>
// //         <p style={{ fontSize: "17px", lineHeight: "1.7" }}>
// //           We use cookies to enhance your shopping experience by remembering
// //           preferences and personalizing content. You can choose to disable
// //           cookies through your browser settings, but some features may not
// //           function properly.
// //         </p>

// //         <h2 style={{ fontSize: "24px", fontWeight: "600", marginTop: "25px" }}>
// //           Your Rights
// //         </h2>
// //         <ul style={{ fontSize: "17px", lineHeight: "1.7", marginTop: "10px" }}>
// //           <li>Right to access, update, or delete your personal data</li>
// //           <li>Right to unsubscribe from promotional messages anytime</li>
// //           <li>Right to request details on how your information is used</li>
// //         </ul>

// //         <h2 style={{ fontSize: "24px", fontWeight: "600", marginTop: "25px" }}>
// //           Changes to This Policy
// //         </h2>
// //         <p style={{ fontSize: "17px", lineHeight: "1.7" }}>
// //           We may update this Privacy Policy when necessary. Any changes will be
// //           posted on this page with the updated date.
// //         </p>

// //         <p style={{ fontSize: "17px", lineHeight: "1.7", marginTop: "30px" }}>
// //           If you have any questions or requests regarding our Privacy Policy,
// //           please contact us at: <br />
// //           <strong>[support@yourstore.com]</strong>
// //         </p>

// //         <p
// //           style={{
// //             fontSize: "20px",
// //             fontWeight: "600",
// //             marginTop: "30px",
// //             textAlign: "center",
// //           }}
// //         >
// //           Thank you for shopping with <strong>[Your Store Name]</strong> 🛍
// //         </p>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default Policies;
// import React from "react";
// import Layout from "../Components/Layout/Layout";

// const Policies = () => {
//   return (
//     <Layout title="Privacy Policy - [Your Store Name]">
//       <style>{`
//         /* Policy Section Styling */
//         .policy-section {
//             padding: 50px 0;
//             background-color: #f8f9fa; /* Light grey background for the whole section */
//         }
//         .policy-container {
//             max-width: 900px;
//             margin: auto;
//             background: white;
//             padding: 40px;
//             border-radius: 12px;
//             box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
//         }
        
//         /* Header and Title */
//         .policy-header {
//             text-align: center;
//             padding-bottom: 20px;
//             margin-bottom: 30px;
//             border-bottom: 3px solid #007bff; /* Primary color separator */
//         }
//         .policy-header h1 {
//             font-size: 2.5rem;
//             font-weight: 700;
//             color: #212529;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//         }
//         .policy-header i {
//             font-size: 2.5rem;
//             color: #007bff;
//             margin-right: 15px;
//         }

//         /* Headings and Paragraphs */
//         .policy-container h2 {
//             font-size: 1.7rem;
//             font-weight: 600;
//             color: #007bff; /* Primary accent color for subheadings */
//             margin-top: 35px;
//             margin-bottom: 15px;
//         }
//         .policy-container p, .policy-container ul {
//             font-size: 1.05rem;
//             line-height: 1.8;
//             color: #495057;
//         }
        
//         /* Lists */
//         .policy-container ul {
//             padding-left: 20px;
//             list-style: none; /* Remove default marker */
//         }
//         .policy-container ul li {
//             position: relative;
//             padding-left: 25px;
//             margin-bottom: 8px;
//         }
//         .policy-container ul li::before {
//             content: "•"; /* Custom marker */
//             color: #007bff;
//             font-weight: bold;
//             display: inline-block;
//             width: 1em;
//             margin-left: -1em;
//         }

//         /* Highlighted Security Sections */
//         .security-highlight {
//             background-color: #e9f5ff; /* Very light blue background */
//             padding: 20px;
//             border-radius: 8px;
//             border-left: 5px solid #28a745; /* Green bar for security focus */
//             margin-top: 20px;
//         }
//         .security-highlight strong {
//             color: #28a745;
//         }
//       `}</style>

//       <section className="policy-section">
//         <div className="container policy-container">
//           <header className="policy-header">
//             <h1>
//               <i className="bi bi-shield-lock-fill"></i> Privacy Policy
//             </h1>
//           </header>

//           <p className="lead">
//             At **HAPPY MART**, we are fundamentally committed to
//             protecting your personal information and ensuring a **safe and
//             secure shopping experience**. This Privacy Policy transparently
//             explains how we handle your data when you interact with our website.
//           </p>

//           <h2>Information We Collect</h2>
//           <ul>
//             <li>
//               Name, email address, phone number, and shipping details required
//               for fulfillment.
//             </li>
//             <li>
//               Payment information (processed securely through certified,
//               **trusted payment gateways**).
//             </li>
//             <li>
//               Device identifiers and browsing details for improving site
//               performance and user experience.
//             </li>
//             <li>
//               Order history and records of customer support communication.
//             </li>
//           </ul>

//           <h2>How We Use Your Information</h2>
//           <ul>
//             <li>
//               To process, confirm, and efficiently deliver your product orders.
//             </li>
//             <li>
//               To communicate essential updates, including order status and
//               service changes.
//             </li>
//             <li>
//               To personalize your shopping experience and suggest relevant
//               products.
//             </li>
//             <li>
//               To provide timely customer support and resolve any transactional
//               issues.
//             </li>
//             <li>
//               To comply with legal obligations and protect our service integrity
//               against fraud.
//             </li>
//           </ul>

//           <div className="security-highlight">
//             <h2>Data Protection & Security</h2>
//             <p>
//               Your security is our absolute top priority. All payment
//               transactions are **encrypted** using industry-standard protocols
//               and handled exclusively by **secure payment gateways**. We
//               strictly guarantee that we **never store** your sensitive
//               financial information (credit card or debit card numbers) on our
//               servers. We employ robust technical and organizational measures to
//               safeguard your personal data.
//             </p>
//           </div>

//           <h2>Sharing of Personal Information</h2>
//           <p>
//             We adhere to a strict policy: we **do not sell or trade** your
//             personal information to third parties for marketing purposes. Data
//             sharing is limited to trusted operational partners (e.g., shipping
//             carriers, payment processors) and is done **solely for the purpose
//             of order fulfillment** and improving customer service.
//           </p>

//           <h2>Cookies & Tracking Technology</h2>
//           <p>
//             We use essential cookies to maintain session state and tracking
//             technologies to enhance your shopping experience by remembering
//             preferences and personalizing content. You maintain control and can
//             manage or disable cookies through your browser settings, though
//             doing so may affect the functionality of some features.
//           </p>

//           <h2>Your Rights</h2>
//           <ul>
//             <li>
//               Right to access, review, update, or request deletion of your
//               personal data.
//             </li>
//             <li>
//               Right to easily withdraw consent or unsubscribe from promotional
//               emails at any time.
//             </li>
//             <li>
//               Right to request details on how your specific information is
//               processed.
//             </li>
//           </ul>

//           <h2 className="text-center">Policy Updates</h2>
//           <p className="text-center">
//             We may update this Privacy Policy periodically to reflect changes in
//             legal requirements or business practices. Any significant changes
//             will be prominently posted on this page with the updated revision
//             date.
//           </p>

//           <p className="mt-4 text-center">
//             If you have any questions or privacy requests, please contact us
//             directly at: <br />
//             <strong>
//               <a href="mailto:support@yourstore.com" className="text-primary">
//                 [support@yourstore.com]
//               </a>
//             </strong>
//           </p>

//           <p className="mt-4 text-center fs-5 fw-bold text-secondary">
//             Thank you for trusting **[Your Store Name]**. Your privacy matters.
//             🔒
//           </p>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default Policies;

import React from "react";
import Layout from "../Components/Layout/Layout";

const Policies = () => {
  return (
    <Layout title="Privacy Policy - HAPPY MART">
      <style>{`
        /* Hero Section */
        .policy-hero {
          background: linear-gradient(135deg, #004aad 0%, #007bff 100%);
          padding: 80px 20px;
          text-align: center;
          color: white;
          position: relative;
        }

        .policy-hero h1 {
          font-size: 3rem;
          font-weight: 800;
          animation: fadeDown .8s ease-out;
        }

        .policy-hero p {
          opacity: 0.9;
          font-size: 1.2rem;
        }

        /* Card Container */
        .policy-wrapper {
          max-width: 900px;
          margin: -60px auto 50px auto;
          padding: 0 20px;
        }

        .policy-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          padding: 40px;
          border-radius: 16px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.1);
          animation: fadeUp 0.9s ease;
        }

        /* Section Titles */
        .policy-card h2 {
          font-size: 1.7rem;
          margin-top: 35px;
          margin-bottom: 10px;
          color: #004aad;
          font-weight: 700;
        }

        /* Icon Section Header */
        .policy-header-icon {
          font-size: 3rem;
          color: #007bff;
          animation: bounceIcon 1.5s infinite ease-in-out;
        }

        /* Text */
        .policy-card p, 
        .policy-card ul {
          font-size: 1.05rem;
          color: #444;
          line-height: 1.8;
        }

        /* Custom Bullet List */
        .policy-card ul {
          list-style: none;
          padding-left: 0;
          margin-bottom: 0;
        }

        .policy-card ul li {
          position: relative;
          padding-left: 25px;
          margin-bottom: 10px;
        }

        .policy-card ul li::before {
          content: "▹";
          position: absolute;
          left: 0;
          color: #007bff;
          font-size: 1.2rem;
        }

        /* Highlight Block */
        .highlight-box {
          background: linear-gradient(135deg, #e8f3ff, #ffffff);
          padding: 20px;
          border-left: 6px solid #28a745;
          border-radius: 12px;
          margin-top: 20px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.05);
        }

        /* Animations */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes bounceIcon {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="policy-hero">
        <i className="bi bi-shield-lock-fill policy-header-icon"></i>
        <h1 className="mt-3">Privacy Policy</h1>
        <p>Your data. Your trust. Our responsibility.</p>
      </section>

      {/* MAIN CONTENT */}
      <div className="policy-wrapper">
        <div className="policy-card">
          <p className="lead">
            At <strong>HAPPY MART</strong>, your privacy is not just a
            requirement—it is our promise. We safeguard your personal
            information with cutting-edge security measures and ensure a
            transparent shopping experience built on trust.
          </p>

          <h2>Information We Collect</h2>
          <ul>
            <li>
              Basic details such as name, email, phone, and delivery address.
            </li>
            <li>Payment information processed securely by trusted gateways.</li>
            <li>
              Device data, browsing behaviour, and analytics for improving
              performance.
            </li>
            <li>Order history and customer service interactions.</li>
          </ul>

          <h2>How Your Data Is Used</h2>
          <ul>
            <li>To process and deliver your orders efficiently.</li>
            <li>To send order updates, alerts, and essential notifications.</li>
            <li>To personalize your shopping experience.</li>
            <li>To resolve issues and enhance customer satisfaction.</li>
            <li>
              To comply with legal regulations and prevent fraudulent activity.
            </li>
          </ul>

          {/* SECURITY BOX */}
          <div className="highlight-box">
            <h2>Data Protection & Security</h2>
            <p>
              Your information is protected using advanced{" "}
              <strong>SSL encryption</strong>. All financial transactions are
              handled by certified payment partners— meaning we{" "}
              <strong>never store</strong> your card details. Our systems are
              continuously monitored to ensure maximum safety.
            </p>
          </div>

          <h2>Third-Party Sharing</h2>
          <p>
            We do <strong>not sell or distribute</strong> your information for
            advertising. Data is shared only with trusted partners (shipping,
            payment processors) strictly for order fulfillment.
          </p>

          <h2>Cookies & Tracking</h2>
          <p>
            Cookies help us remember your preferences and improve navigation.
            You may disable cookies anytime, but some features may not work
            correctly.
          </p>

          <h2>Your Rights</h2>
          <ul>
            <li>
              Request access, correction, or deletion of your personal data.
            </li>
            <li>Unsubscribe from marketing emails instantly.</li>
            <li>Ask how your data is used and stored.</li>
          </ul>

          <h2 className="text-center">Updates to This Policy</h2>
          <p className="text-center">
            We update this policy periodically. Any major changes will be
            clearly announced here.
          </p>

          <p className="text-center mt-4 fw-bold text-primary">
            For privacy-related questions:
            <br />
            <a href="mailto:support@yourstore.com">support@yourstore.com</a>
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Policies;
