import { Link } from "react-router-dom";
import { getContent } from "@/lib/content";

const Footer = () => {
  const content = getContent();
  
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold text-primary">
              PLAN B
            </span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/customer-login" className="hover:text-primary transition-colors">
              Customer Portal
            </Link>
            <Link to="/admin-login" className="hover:text-primary transition-colors">
              Admin
            </Link>
          </div>
          
          <p className="text-sm text-muted-foreground">
            {content.footerCopyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
