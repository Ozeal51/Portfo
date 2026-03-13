import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Stack from 'react-bootstrap/Stack'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { FaXTwitter } from 'react-icons/fa6'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="ha-footer border-top">
      <Container className="py-4">
        <Row className="align-items-center g-3">
          <Col md={6}>
            <div className="small text-body-secondary">
              © {new Date().getFullYear()} Hosea Agbo. All rights reserved.
            </div>
          </Col>
          <Col md={3}>
            <Stack direction="horizontal" gap={3} className="justify-content-md-center">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="ha-footer-link">
                  {l.label}
                </a>
              ))}
            </Stack>
          </Col>
          <Col md={3} className="d-flex justify-content-md-end">
            <Stack direction="horizontal" gap={3}>
              <a
                href="https://github.com/Ozeal51"
                target="_blank"
                rel="noreferrer"
                className="ha-social"
                aria-label="GitHub"
              >
                <FiGithub aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/hosea-agbo-306911a2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noreferrer"
                className="ha-social"
                aria-label="LinkedIn"
              >
                <FiLinkedin aria-hidden="true" />
              </a>
              <a
                href="https://x.com/Dr_ozeal"
                target="_blank"
                rel="noreferrer"
                className="ha-social"
                aria-label="Twitter / X"
              >
                <FaXTwitter aria-hidden="true" />
              </a>
            </Stack>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

