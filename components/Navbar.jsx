import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "../utils/authContext";
import React from "react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <Link href="/" style={styles.brand}>
          Buzz Store 🎧
        </Link>
      </div>

      <div style={styles.right}>
        <Link href="/cart" style={styles.link}>
          🛒 Cart
        </Link>

        {!user && (
          <>
            <Link href="/signup" style={styles.link}>
              Signup
            </Link>
            <Link href="/login" style={styles.link}>
              Login
            </Link>
          </>
        )}

        {user && (
          <>
            <span style={{ ...styles.link, fontWeight: "600" }}>
              👋 {user.username}
            </span>
            <span style={{ ...styles.link, color: "red" }} onClick={logout}>
              Logout
            </span>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 35px",
    background: "#ffffff",
    borderBottom: "1px solid #e0e0e0",
    alignItems: "center",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },
  left: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  brand: {
    textDecoration: "none",
    color: "black",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  link: {
    cursor: "pointer",
    textDecoration: "none",
    color: "black",
    fontSize: "15px",
    transition: "0.2s",
  },
};
