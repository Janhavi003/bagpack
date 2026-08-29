import Link from 'next/link';
import Brand from '@/components/Brand';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Pack once. Reuse forever.</p>
        </div>
        <div>
          <strong>Product</strong>
          <nav aria-label="Product links">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/dashboard/lists/new">Packing Lists</Link>
            <Link href="/dashboard/templates">Templates</Link>
          </nav>
        </div>
        <div>
          <strong>Company</strong>
          <nav aria-label="Company links">
            <a href="#product">About</a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </nav>
        </div>
        <div>
          <strong>Legal</strong>
          <nav aria-label="Legal links">
            <span className="footer-placeholder">Privacy</span>
            <span className="footer-placeholder">Terms</span>
          </nav>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Bagpack. All rights reserved.</span>
      </div>
    </footer>
  );
}
