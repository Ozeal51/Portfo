import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Stack from 'react-bootstrap/Stack'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { FaXTwitter } from 'react-icons/fa6'

const CONTACT = {
  email: 'agbohosea51@yahoo.com',
  github: 'https://github.com/Ozeal51',
  linkedin: 'https://www.linkedin.com/in/hosea-agbo-306911a2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  twitter: 'https://x.com/Dr_ozeal',
}

export default function Contact() {
  const reduceMotion = useReducedMotion()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const mailtoHref = useMemo(() => {
    // This portfolio uses a mailto: link so it works without a backend.
    const subject = `Portfolio contact from ${name || 'someone'}`
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }, [email, message, name])

  return (
    <section id="contact" className="ha-section ha-section-alt">
      <Container className="py-5">
        <Row className="mb-4">
          <Col lg={8}>
            <motion.h2
              className="h3 fw-semibold mb-2"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              Contact
            </motion.h2>
            <motion.p
              className="text-body-secondary mb-0"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05 }}
            >
              Want to build something together? Send a message and I’ll respond as soon as possible.
            </motion.p>
          </Col>
        </Row>

        <Row className="g-4">
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              <Card className="ha-card">
                <Card.Body>
                  <Form
                    onSubmit={(e) => {
                      e.preventDefault()
                      // Opens the visitor's default email client with the form content prefilled.
                      window.location.href = mailtoHref
                    }}
                  >
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group controlId="contact-name">
                          <Form.Label>Your Name</Form.Label>
                          <Form.Control
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            autoComplete="name"
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group controlId="contact-email">
                          <Form.Label>Your Email</Form.Label>
                          <Form.Control
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            type="email"
                            autoComplete="email"
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group controlId="contact-message">
                          <Form.Label>Your Message</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={5}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell me about your project..."
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col xs={12} className="d-flex gap-2 flex-wrap">
                        <Button type="submit" variant="primary">
                          Send Message
                        </Button>
                        <Button href={`mailto:${CONTACT.email}`} variant="outline-secondary">
                          <FiMail aria-hidden="true" className="me-2" />
                          Email
                        </Button>
                      </Col>
                    </Row>
                  </Form>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          <Col lg={5}>
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05 }}
              className="h-100"
            >
              <Card className="ha-card h-100">
                <Card.Body>
                  <Card.Title className="h5 fw-semibold mb-3">Find me online</Card.Title>

                  <Stack gap={2}>
                    <a className="ha-contact-link" href={`mailto:${CONTACT.email}`}>
                      <FiMail aria-hidden="true" />
                      <span>{CONTACT.email}</span>
                    </a>
                    <a className="ha-contact-link" href={CONTACT.github} target="_blank" rel="noreferrer">
                      <FiGithub aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <a className="ha-contact-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                      <FiLinkedin aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                    <a className="ha-contact-link" href={CONTACT.twitter} target="_blank" rel="noreferrer">
                      <FaXTwitter aria-hidden="true" />
                      <span>Twitter / X</span>
                    </a>
                  </Stack>
          
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
