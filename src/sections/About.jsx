import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import ListGroup from 'react-bootstrap/ListGroup'

export default function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="about" className="ha-section">
      <Container className="py-5">
        <Row className="align-items-start g-4">
          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              <h2 className="h3 fw-semibold mb-3">About Me</h2>
              <p className="text-body-secondary mb-3">
                I’m Hosea, a senior software engineer with expertise in full-stack development, cloud infrastructure, and DevOps. Experienced in Building scalable applications, automating deployment,
                  and delivering relaibale software solutions using modern technologies such as TypeScript, React, Node.js, AWS, Docker,and kubernetes. I’m passionate about solving complex problems and building high-quality software.
                features that make software smarter and workflows faster.
              </p>
              <p className="mb-0">
                My philosophy is simple: build with clarity, measure what matters, and iterate
                quickly. I approach problems with curiosity, structured thinking, and a commitment
                to shipping impactful solutions.
              </p>
            </motion.div>
          </Col>

          <Col lg={6}>
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05 }}
            >
              <Card className="ha-card">
                <Card.Body>
                  <Card.Title className="h5 fw-semibold mb-3">What I Do</Card.Title>
                  <ListGroup variant="flush">
                    <ListGroup.Item className="px-0">
                      Frontend development with modern, responsive UI (MERN STACK)
                    </ListGroup.Item>
                    <ListGroup.Item className="px-0">
                      Backend development for scalable services and databases (Docker, Kubernetes,)
                    </ListGroup.Item>
                    <ListGroup.Item className="px-0">
                      API integration and secure data-driven workflows
                    </ListGroup.Item>
                    <ListGroup.Item className="px-0">
                      AI-powered applications and automation tooling
                    </ListGroup.Item>
                  </ListGroup>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

