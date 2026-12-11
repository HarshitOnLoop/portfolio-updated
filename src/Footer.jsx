import "./Footer.css";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="divider" aria-hidden="true" />
      <div className="site-footer-content">
        <p>© {currentYear} Harshit Sharma</p>
        <a href="/#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
