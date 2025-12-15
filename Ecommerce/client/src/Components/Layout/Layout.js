// import React from 'react'
// import Header from './Header'
// import Footer from './Footer';
// import {Helmet} from 'react-helmet'

// import {Toaster} from 'react-hot-toast'
// const Layout = ({children,title,description,keywords,author}) => {
//   return (
//     <div>
//       <Header />
//       <Helmet>
//         <meta charSet="UTF-8" />
//         <title>{title}</title>
//         <meta name="description" content={description} />
//         <meta name="keywords" content={keywords} />
//         <meta name="keywords" content={author} />
//       </Helmet>

//       <main style={{ minHeight: "70vh" }}>{children}</main>
//      <Toaster/>
//       <Footer />
//     </div>
//   );
// }

// Layout.defaultProps = {
//   title: "Ecommerce app - shop now",
//   description: "mern stack project",
//   keywords: "mern,react,node,mongodb",
//   author:"TarakTech",
// }

// export default Layout

import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Helmet } from "react-helmet";
import { Toaster } from "react-hot-toast";

const Layout = ({ children, title, description, keywords, author }) => {
  const styles = {
    // 1. Outer Wrapper: This is the overall page container.
    // We set a light gray background to break the monotony of a pure white page,
    // making the Header and Footer (which are dark) stand out nicely.
    pageWrapper: {
      backgroundColor: "#f9f9f9", // Very light gray for the overall page background
      display: "flex",
      flexDirection: "column",
      minHeight: "100vh", // Ensure the whole page takes up at least 100% of the viewport height
    },
    // 2. Main Content Area: This is where your page content goes.
    // It should contrast with the dark header/footer for readability.
    mainContent: {
      flexGrow: 1, // Allows the main content area to fill all available vertical space
      padding: "20px 0", // Add some vertical padding around the content
      minHeight: "70vh", // Keeps the content area tall enough before the footer attaches
      backgroundColor: "#ffffff", // Pure white for the content background for maximum readability
    },
  };

  return (
    <div style={styles.pageWrapper}>
      <Helmet>
        <meta charSet="UTF-8" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta name="author" content={author} />{" "}
        {/* Changed the meta tag name from "keywords" to "author" */}
      </Helmet>

      {/* Header (Assumes dark background) */}
      <Header />

      {/* Main Content Area */}
      <main style={styles.mainContent}>{children}</main>

      {/* Toaster for notifications */}
      <Toaster />

      {/* Footer (Assumes dark background) */}
      <Footer />
    </div>
  );
};

Layout.defaultProps = {
  title: "Ecommerce App | Shop Now",
  description: "A modern MERN stack e-commerce project",
  keywords: "mern, react, node, mongodb, ecommerce",
  author: "TarakTech",
};

export default Layout;