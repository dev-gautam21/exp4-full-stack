function Footer() {
  return (
    <footer 
      className="text-center p-4 mt-auto" 
      style={{ 
        borderTop: "1px solid var(--card-border)", 
        backgroundColor: "var(--bg-nav)",
        color: "var(--text-muted)"
      }}
    >
      <small>© 2026 Gautam Sharma • React & AI Portfolio</small>
    </footer>
  );
}

export default Footer;