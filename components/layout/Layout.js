import React from "react";
import Link from "next/link";
import styles from "./Layout.module.css"
function Layout({ children }) {
  return (
    <>
      <header className={styles.header}>
        <Link href="/">
          {" "}    
          <h2>Cars</h2></Link>
          <p>choose and buy your car</p>
        
      </header>
      <div>{children}</div>
      <footer className={styles.footer}>MatiN Next.js courses | BotoCar Project &copy;</footer>
    </>
  );
}

export default Layout;
