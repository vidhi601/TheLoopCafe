
import { useState } from "react";
import { Menu, X } from "lucide-react";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#f8f5ef] border-b border-[#e8dfd2]">

      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">

        
        <a href="#home" className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full border border-[#6b4632] flex items-center justify-center text-[#6b4632] font-serif text-2xl">
            L
          </div>

          <div>
            <h1 className="text-xl font-serif text-[#39251c]">
              The Loop Cafe
            </h1>

            <p className="text-[9px] tracking-[3px] text-[#94745f]">
              COFFEE & CONVERSATIONS
            </p>
          </div>

        </a>

        
        <div className="hidden md:flex items-center gap-10">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-[#594538] hover:text-[#a16d4e] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}

          <a
            href="https://www.instagram.com/theloopcafe_/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-[#4b3024] text-white px-5 py-3 rounded-full text-sm hover:bg-[#79543e] transition-colors duration-300"
          >
            Follow Us
          </a>

        </div>

        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#4b3024]"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      
      {isOpen && (
        <div className="md:hidden bg-[#f8f5ef] px-6 pb-6 flex flex-col gap-5">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-[#594538] border-b border-[#e8dfd2] pb-3"
            >
              {link.name}
            </a>
          ))}

        </div>
      )}

    </nav>
  );
}

export default Navbar;
