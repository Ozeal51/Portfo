import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import ButtonGroup from 'react-bootstrap/ButtonGroup'
import Badge from 'react-bootstrap/Badge'
import Stack from 'react-bootstrap/Stack'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

const projects = [
  {
    title: 'Full-Stack Web Application',
    description:
      'An end-to-end platform with authentication, dashboards, and a scalable API layer designed for real-world usage.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    tags: ['Full Stack', 'API'],
    // Replace with your real repository and live demo links.
    github: 'https://github.com/Ozeal51/Akpu4All-site.git',
  },
  {
    title: 'AI-Powered Web Tool',
    description:
      'A web tool that integrates AI to summarize content, generate insights, and automate repetitive tasks within a clean UI.',
    technologies: ['React', 'REST APIs', 'Prompt Engineering'],
    tags: ['AI', 'Frontend'],
    github: 'https://github.com/Ozeal51/ZipTube-page.git',
  },
  {
    title: 'Responsive Web Platform',
    description:
      'A modern, mobile-first platform with reusable UI components, accessibility best practices, and fast page performance.',
    technologies: ['React', 'Bootstrap', 'Vercel'],
    tags: ['Frontend', 'Responsive'],
    github: 'https://github.com/Ozeal51/Landing-store.git',
  },
  {
    title: 'API-Driven Application',
    description:
      'A data-rich application powered by external APIs, featuring caching patterns, robust error handling, and clean state management.',
    technologies: ['React', 'Redux', 'REST APIs'],
    tags: ['API', 'Frontend'],
    github: 'https://github.com/ziptechlimited/ziptech-labs.git',
  },
]

const filters = ['All', 'Full Stack', 'AI', 'Frontend', 'Responsive', 'API']

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const reduceMotion = useReducedMotion()

  const filtered = useMemo(() => {
    // Filters are driven by the project "tags" array above.
    if (activeFilter === 'All') return projects
    return projects.filter((p) => p.tags.includes(activeFilter))
  }, [activeFilter])

  return (
    <section id="projects" className="ha-section">
      <Container className="py-5">
        <Row className="align-items-center g-3 mb-4">
          <Col md={7}>
            <motion.h2
              className="h3 fw-semibold mb-2"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              Projects
            </motion.h2>
            <motion.p
              className="text-body-secondary mb-0"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05 }}
            >
              A selection of work demonstrating full-stack delivery and AI-enhanced experiences.
            </motion.p>
          </Col>
          <Col md={5} className="d-flex justify-content-md-end">
            <ButtonGroup className="flex-wrap ha-filter-group" aria-label="Project filters">
              {filters.map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={activeFilter === f ? 'primary' : 'outline-secondary'}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </Button>
              ))}
            </ButtonGroup>
          </Col>
        </Row>

        <Row className="g-4">
          {filtered.map((project, idx) => (
            <Col key={project.title} md={6} lg={6}>
              <motion.div
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : idx * 0.05 }}
              >
                <Card className="ha-card ha-project-card h-100">
                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start gap-3">
                      <Card.Title className="h5 fw-semibold mb-2">{project.title}</Card.Title>
                      <Stack direction="horizontal" gap={1} className="flex-wrap justify-content-end">
                        {project.tags.map((t) => (
                          <Badge key={t} bg="secondary" className="ha-badge">
                            {t}
                          </Badge>
                        ))}
                      </Stack>
                    </div>

                    <Card.Text className="text-body-secondary">{project.description}</Card.Text>

                    <div className="mt-auto">
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="ha-tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="d-flex gap-2">
                        <Button
                          size="sm"
                          variant="outline-primary"
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FiGithub aria-hidden="true" className="me-2" />
                          GitHub
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-secondary"
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FiExternalLink aria-hidden="true" className="me-2" />
                          Preview
                        </Button>
                      </div>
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
