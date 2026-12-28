const links = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

function NavLink({ label, href }: (typeof links)[number]) {
  const active = href === "#home";

  return (
    <a
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative py-2 font-bold text-[var(--text-primary)] hover:opacity-80 ${
        active
          ? "after:absolute after:inset-x-0 after:bottom-0 after:h-[0.2em] after:bg-[var(--accent)]"
          : ""
      }`}
    >
      {label}
    </a>
  );
}

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        className="flex h-[var(--navbar-height)] items-center px-[var(--page-padding)]"
        aria-label="Main navigation"
      >
        <a href="#home" aria-label="FaultyMe home" className="shrink-0">
          <span className="block bg-[var(--accent)] px-[0.2em] py-[0.18em] font-anton text-[length:var(--nav-logo-size)] leading-none text-[var(--accent-text)]">
            FAULTYME
          </span>
        </a>

        <div className="hidden items-center md:flex">
          <span
            className="mx-[1.7vw] h-[var(--nav-button-height)] w-[3px] bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap text-[length:var(--nav-label-size)] font-bold tracking-[0.2em]">
            KUNAL
          </span>
        </div>

        <div className="ml-auto mr-[6.5vw] hidden gap-[var(--nav-link-gap)] text-[length:var(--nav-link-size)] md:flex">
          {links.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </div>

        <a
          href="#contact"
          className="ml-auto hidden h-[var(--nav-button-height)] items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-[1.3em] text-[length:var(--nav-link-size)] font-bold text-white hover:bg-[var(--accent-hover)] md:inline-flex md:ml-0"
        >
          Get in Touch <span aria-hidden="true">→</span>
        </a>

        <details className="relative ml-auto md:hidden">
          <summary className="cursor-pointer list-none text-2xl" aria-label="Menu">
            ☰
          </summary>
          <div className="absolute right-0 mt-3 flex w-40 flex-col items-start gap-2 rounded-lg bg-[var(--surface)] p-4">
            {links.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </div>
        </details>
      </nav>
    </header>
  );
}
