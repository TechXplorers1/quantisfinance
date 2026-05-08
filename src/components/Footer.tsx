import { Link } from "react-router-dom";

const footerLinks = {
  Services: [
    { label: "Tax Planning", to: "/services/tax-planning" },
    { label: "Audit & Assurance", to: "/services/audit-assurance" },
    { label: "Bookkeeping", to: "/services/bookkeeping" },
    { label: "Financial Consulting", to: "/services/financial-consulting" },
  ],
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Case Studies", to: "/case-studies" },
    { label: "Insights", to: "/insights" },
    { label: "Contact", to: "/contact" },
  ],
  Resources: [
    { label: "Book Consultation", to: "/book-consultation" },
    { label: "Industries", to: "/industries" },
    { label: "FAQ", to: "/contact" },
    { label: "Privacy Policy", to: "/" },
  ],
};

const Footer = () => (
  <footer className="border-t border-border py-16 bg-card">
    <div className="container px-6">
      <div className="grid md:grid-cols-4 gap-10 mb-12">
        <div>
          <Link to="/" className="font-serif text-xl font-bold mb-4 block">
            <span className="text-gradient">Quantis</span> Finance
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Future-ready financial solutions for modern businesses. Trusted expertise, innovative approach.
          </p>
        </div>
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="font-semibold text-foreground mb-4 text-sm">{heading}</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors link-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col gap-2 items-center md:items-start text-muted-foreground text-xs">
          <p>© 2026 Quantis Finance. All rights reserved.</p>
          <p>Developed by <a href="https://techxplorers.in/" className="text-xs text-muted-foreground hover:text-foreground transition-colors link-underline">Techxplorers PVT Limited</a></p>
        </div>
        <div className="flex gap-6">
          {["Twitter", "LinkedIn", "Instagram"].map((s) => (
            <a key={s} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors link-underline">{s}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
