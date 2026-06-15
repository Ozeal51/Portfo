import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import Button from 'react-bootstrap/Button'
import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../theme/ThemeProvider.jsx'

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#journey', label: 'Journey' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
]

export default function SiteNavbar() {
  const { theme, toggleTheme } = useTheme()
  

  return (
    <Navbar
      expand="lg"
      sticky="top"
      className="ha-navbar border-bottom"
      aria-label="Primary navigation"
    >
      <Container>
        <Navbar.Brand href="#top" className="fw-semibold">
          Hosea Agbo
        </Navbar.Brand>

        <div className="d-flex align-items-center gap-2 order-lg-1">
          <Button
            type="button"
            variant="outline-secondary"
            className="ha-theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </Button>
          <Navbar.Toggle aria-controls="primary-nav" />
        </div>

        <Navbar.Collapse id="primary-nav">
          <Nav className="ms-auto">
            {navItems.map((item) => (
              <Nav.Link key={item.href} href={item.href}>
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

