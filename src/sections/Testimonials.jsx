import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import { FiStar } from 'react-icons/fi'

const testimonials = [
  {
    name: 'Abraham Markus / Collaborator',
    role: 'Product Lead',
    quote:
      'Hosea consistently delivered clean, reliable features and communicated clearly throughout the project. The end result was polished and fast.',
  },
  {
    name: 'Mr David Okeke',
    role: 'Backend Developer',
    quote:
      'Great problem-solving mindset. Hosea quickly identifies edge cases and ships fixes that hold up in production.',
  },
  {
    name: 'Joshua Chika/ Founder',
    role: 'Startup Founder',
    quote:
      'From UI to APIs, everything came together smoothly. The AI integration was thoughtful and added real value to the workflow.',
  },
]

export default function Testimonials() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="testimonials" className="ha-section">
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
              Testimonials
            </motion.h2>
            <motion.p
              className="text-body-secondary mb-0"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05 }}
            >
              Feedback from people I’ve worked with (placeholders you can replace anytime).
            </motion.p>
          </Col>
        </Row>

        <Row className="g-4">
          {testimonials.map((t, idx) => (
            <Col key={t.quote} md={6} lg={4}>
              <motion.div
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : idx * 0.05 }}
                className="h-100"
              >
                <Card className="ha-card h-100">
                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex align-items-center gap-1 text-warning mb-3" aria-label="Rating: 5 out of 5">
                      <FiStar aria-hidden="true" />
                      <FiStar aria-hidden="true" />
                      <FiStar aria-hidden="true" />
                      <FiStar aria-hidden="true" />
                      <FiStar aria-hidden="true" />
                    </div>
                    <Card.Text className="ha-quote flex-grow-1">“{t.quote}”</Card.Text>
                    <div className="mt-3">
                      <div className="fw-semibold">{t.name}</div>
                      <div className="text-body-secondary small">{t.role}</div>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

