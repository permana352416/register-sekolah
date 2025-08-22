import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404 - Halaman Tidak Ditemukan</h1>
      <p style={styles.text}>
        Sepertinya halaman yang kamu cari tidak tersedia.
      </p>
      <Link to="/" style={styles.link}>
        ⬅️ Kembali ke Beranda
      </Link>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "4rem",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  text: {
    marginBottom: "2rem",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default NotFound;
