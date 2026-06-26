import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button'
import Stack from 'react-bootstrap/Stack'
import Badge from 'react-bootstrap/Badge'
import heroImg from '../assets/portfolio.jpeg'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.6, delay },
  })

  return (
    <section id="top" className="ha-hero">
      <Container className="py-5 py-lg-6">
        <Row className="align-items-center g-4 g-lg-5">
          <Col lg={7}>
            <motion.div {...fadeUp(0)}>
              <Stack direction="horizontal" gap={2} className="flex-wrap">
                <Badge bg="secondary" className="ha-badge">
                  Full-Stack
                </Badge>
                <Badge bg="secondary" className="ha-badge">
                  AI Integration
                </Badge>
                <Badge bg="secondary" className="ha-badge">
                  Scalable Systems
                </Badge>
              </Stack>
            </motion.div>

            <motion.h1 className="display-5 fw-semibold mt-3 mb-2" {...fadeUp(0.05)}>
              Hosea Agbo
            </motion.h1>
            <motion.p className="lead text-body-secondary mb-3" {...fadeUp(0.1)}>
              Full Stack Web Developer & AI Enthusiast
            </motion.p>

            <motion.p className="ha-hero-summary mb-4" {...fadeUp(0.15)}>
              I build modern, scalable web applications and integrate AI solutions that automate
              workflows, improve user experiences, and ship measurable business value.
            </motion.p>

            <motion.div {...fadeUp(0.2)}>
              <Stack direction="horizontal" gap={2} className="flex-wrap">
                <Button href="#projects" variant="primary">
                  View Projects
                </Button>
                <Button href="#contact" variant="outline-primary">
                  Contact Me
                </Button>
                <Button
                  href="https://drive.google.com/file/d/1MYeJRuSdbUaqXaZOeHxKffQ6FzKOC8XK/view?usp=drivesdk"
                  variant="outline-secondary"
                  download
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV
                </Button>
              </Stack>
            </motion.div>
          </Col>

          <Col lg={5}>
            <motion.div
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.7 }}
              className="ha-hero-card"
            >
              <img
                src={heroImg}
                className="img-fluid ha-hero-image"
                alt="Hosea Agbo"
                loading="eager"
                decoding="async"
              />
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

