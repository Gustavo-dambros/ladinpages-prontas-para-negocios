import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";
import { nav, site } from "../content.js";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label={`${site.name}, início`}>
        <Logo size={20} />
        <span>{site.name}</span>
      </a>
      <nav className="nav" aria-label="Principal">
        {nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="btn btn-small" href="#contato">
        Agendar
      </a>
    </header>
  );
}
