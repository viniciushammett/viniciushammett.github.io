import { useEffect, useRef, useState } from "react"
import "./Header.css"

const navigation = [
  { href: "/#projects", label: "Work" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      menuButton.current?.focus()
    }

    const mobile = window.matchMedia("(max-width: 720px)")
    function closeOnDesktop() {
      if (mobile.matches) return
      const focusInMenu = header.current
        ?.querySelector("#mobile-navigation")
        ?.contains(document.activeElement)
      setMenuOpen(false)
      if (focusInMenu) {
        header.current?.querySelector<HTMLAnchorElement>(".site-header__nav a")?.focus()
      }
    }

    document.addEventListener("keydown", dismissOnEscape)
    mobile.addEventListener("change", closeOnDesktop)
    return () => {
      document.removeEventListener("keydown", dismissOnEscape)
      mobile.removeEventListener("change", closeOnDesktop)
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header-wrapper" ref={header}>
      <div className="site-header container">
        <a
          className="site-header__logo"
          href="/#top"
          aria-label="Vinicius Teixeira - Home"
        >
          VT<span>.</span>
        </a>

        <nav
          className="site-header__nav"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="site-header__menu-button"
          type="button"
          ref={menuButton}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-navigation"
        className="mobile-menu"
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
