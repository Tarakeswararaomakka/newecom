// import React from "react";
// import Layout from "../Components/Layout/Layout";

// const About = () => {
//   return (
//     <Layout title="About us - Ecommerce App ">
//       <div
//         className="about-container"
//         style={{ padding: "40px 20px", maxWidth: "900px", margin: "auto" }}
//       >
//         <h1
//           style={{
//             fontSize: "32px",
//             fontWeight: "bold",
//             marginBottom: "20px",
//             textAlign: "center",
//           }}
//         >
//           About Us
//         </h1>
//         <p
//           style={{ fontSize: "17px", lineHeight: "1.7", marginBottom: "20px" }}
//         >
//           Welcome to <strong>[Your Store Name]</strong>, your trusted
//           destination for quality, affordability, and convenience. We are more
//           than just an e-commerce platform — we are a team passionate about
//           delivering seamless online shopping experiences and bringing the best
//           products to your doorstep.
//         </p>

//         <p
//           style={{ fontSize: "17px", lineHeight: "1.7", marginBottom: "20px" }}
//         >
//           Our journey began with a vision to make online shopping easy, secure,
//           and enjoyable for everyone. Whether it’s trendy fashion, electronics,
//           home essentials, or lifestyle products, we constantly update our
//           catalog to offer the latest and most reliable items at competitive
//           prices.
//         </p>

//         <p
//           style={{ fontSize: "17px", lineHeight: "1.7", marginBottom: "20px" }}
//         >
//           At <strong>[Your Store Name]</strong>, customer satisfaction is our
//           top priority. From secure payments to fast delivery and dedicated
//           customer support, we strive to deliver an exceptional experience every
//           time you shop with us.
//         </p>

//         <h2 style={{ fontSize: "26px", fontWeight: "600", marginTop: "30px" }}>
//           Why Choose Us?
//         </h2>
//         <ul style={{ fontSize: "17px", lineHeight: "1.7", marginTop: "10px" }}>
//           <li>Premium quality products from trusted brands</li>
//           <li>Affordable pricing and regular offers</li>
//           <li>Fast and safe delivery across India</li>
//           <li>Secure payment options</li>
//           <li>Dedicated 24/7 customer support</li>
//         </ul>

//         <p style={{ fontSize: "17px", lineHeight: "1.7", marginTop: "30px" }}>
//           Thank you for trusting <strong>[Your Store Name]</strong>. We look
//           forward to being part of your shopping journey and making every
//           purchase memorable.
//         </p>

//         <p
//           style={{
//             fontSize: "20px",
//             fontWeight: "600",
//             marginTop: "30px",
//             textAlign: "center",
//           }}
//         >
//           Happy Shopping! 🛒
//         </p>
//       </div>
//     </Layout>
//   );
// };

// export default About;
import React from "react";
import Layout from "../Components/Layout/Layout";

// Carousel Images (Same width images recommended)
const carouselImages = [
  "https://img.freepik.com/free-photo/black-friday-sales-sign-neon-light_23-2151833076.jpg?semt=ais_hybrid&w=740&q=80",
  "https://media.istockphoto.com/id/852208914/photo/family-shopping-and-running-towards-the-camera-at-the-mall.jpg?s=612x612&w=0&k=20&c=aEb_PuPa-_sAnr6kwH-7eAaD8GqEA-R1hvb4fMu4G0w=",
  "https://img.freepik.com/premium-photo/online-fashion-shopping-with-computer_23-2150400628.jpg?semt=ais_hybrid&w=740&q=80",
];

const About = () => {
  return (
    <Layout title="About Us - Your Store">
      <style>{`
        .about-hero {
          background: linear-gradient(120deg, #004aad 0%, #007bff 100%);
          padding: 85px 20px;
          color: white;
          text-align: center;
        }

        .about-hero h1 {
          font-weight: 800;
          font-size: 3rem;
        }

        .about-section {
          padding: 70px 0;
          background: #f5f7fb;
        }

        .about-box {
          background: white;
          border-radius: 14px;
          padding: 35px;
          box-shadow: 0 6px 25px rgba(0,0,0,0.1);
        }

        .about-text {
          color: #333;
          line-height: 1.75;
          font-size: 1.05rem;
        }

        .about-text h2 {
          font-weight: 700;
          margin-bottom: 20px;
          color: #004aad;
        }

        .carousel-container {
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          height: 350px;
        }

        .carousel-slide {
          width: 100%;
          height: 100%;
          position: absolute;
          transition: opacity .8s ease-in-out;
          object-fit: cover;
          border-radius: 14px;
        }
      `}</style>

      {/* HERO */}
      <div className="about-hero">
        <h1>About Our Store</h1>
        <p className="mt-2">
          Innovation, Quality, and Trust Delivered to Your Home.
        </p>
      </div>

      {/* CONTENT SECTION */}
      <div className="about-section">
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div className="row about-box align-items-center">
            {/* LEFT SIDE — 200 WORD ABOUT TEXT */}
            <div className="col-lg-6 mb-4 mb-lg-0 about-text">
              <h2>Who We Are</h2>
              <p>
                Our store was built with one purpose—making online shopping
                simple, reliable, and genuinely enjoyable. We focus on curating
                products that deliver real value, combining quality
                craftsmanship with modern design. Every item in our collection
                is carefully selected to meet high standards of durability,
                functionality, and style.
              </p>
              <p>
                We believe that great service is just as important as great
                products. From secure checkout to fast delivery, we aim to
                create a seamless shopping experience that respects your time
                and expectations. Our support team is always ready to assist,
                ensuring that every customer feels confident and cared for. With
                innovation guiding our decisions, we continue to grow as a
                trusted destination for smart, meaningful purchases.
              </p>
            </div>

            {/* RIGHT SIDE — AUTO SLIDING CAROUSEL */}
            <div className="col-lg-6">
              <Carousel />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

/* AUTO SLIDING FADE CAROUSEL (one image at a time) */
const Carousel = () => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % carouselImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel-container shadow-lg">
      {carouselImages.map((img, i) => (
        <img
          key={i}
          src={img}
          alt="Carousel slide"
          className="carousel-slide"
          style={{ opacity: index === i ? 1 : 0 }}
        />
      ))}
    </div>
  );
};

export default About;
