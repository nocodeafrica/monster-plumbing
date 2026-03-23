
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#1a3c6b] text-white">
      <div className="container mx-auto p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold font-serif mb-4">CT PLUMBERS</h3>
            <p className="text-sm opacity-70">
              Fast, Affordable, and Reliable Plumbing Services in Cape Town.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Phone: 0861 666 783</li>
              <li>Emergency: 082 415 9870</li>
              <li>Email: info@monsterplumbing.co.za</li>
              <li>
                Address: Unit 5, Gamib Park, 41 Stella Rd, Montague Gardens,
                Cape Town, 7441
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-[#f59e0b]">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#f59e0b]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#f59e0b]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#f59e0b]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-[#f59e0b]">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 mt-8 pt-4 text-center text-sm opacity-50">
          <p>&copy; {new Date().getFullYear()} Monster Plumbing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

