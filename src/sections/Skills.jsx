import { motion, useReducedMotion } from 'framer-motion'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Stack from 'react-bootstrap/Stack'
import Badge from 'react-bootstrap/Badge'
import { label } from 'framer-motion/client'

function SkillBar({ label, level }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="ha-skill">
      <div className="d-flex justify-content-between align-items-baseline mb-2">
        <span className="fw-medium">{label}</span>
        <span className="text-body-secondary small">{level}%</span>
      </div>
      <div className="progress ha-progress" role="progressbar" aria-label={label} aria-valuenow={level} aria-valuemin={0} aria-valuemax={100}>
        <motion.div
          className="progress-bar"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

const skillGroups = [
  {
    title: 'Frontend',
    items: [
      { label: 'HTML', level: 98 },
      { label: 'CSS', level: 99 },
      { label: 'JavaScript', level: 99 },
      { label: 'React', level: 99 },
      { label: 'TypeScript', level: 98 },
    ],
  },
  {
    title: 'Backend',
    items: [
      { label: 'Node.js', level: 85 },
      { label: 'Express', level: 82 },
      { label: 'MongoDB', level: 98 },
      { label: 'Docker' , level: 90 },
    ],
  },
  {
    title: 'Tools & Technologies',
    items: [
      { label: 'Git & GitHub', level: 96 },
      { label: 'REST APIs', level: 88 },
      { label: 'Redux', level: 86 },
      { label: 'Vercel', level: 90 },
      { label: 'Docker ', level: 90 },
    ],
  },
  {
    title: 'AI Skills',
    items: [
      { label: 'AI-powered app integration', level: 80 },
      { label: 'Prompt engineering', level: 84 },
      { label: 'AI automation tools', level: 76 },
    ],
  },
]

export default function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="skills" className="ha-section ha-section-alt">
      <Container className="py-5">
        <Row className="align-items-end g-3 mb-4">
          <Col md={8}>
            <motion.h2
              className="h3 fw-semibold mb-2"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
            >
              Skills
            </motion.h2>
            <motion.p
              className="text-body-secondary mb-0"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.05 }}
            >
              A practical toolkit for building production-ready web apps and AI-enhanced features.
            </motion.p>
          </Col>
          <Col md={4}>
            <Stack direction="horizontal" gap={2} className="justify-content-md-end flex-wrap">
              <Badge bg="secondary" className="ha-badge">
                UI
              </Badge>
              <Badge bg="secondary" className="ha-badge">
                APIs
              </Badge>
              <Badge bg="secondary" className="ha-badge">
                Automation
              </Badge>
            </Stack>
          </Col>
        </Row>

        <Row className="g-4">
          {skillGroups.map((group, idx) => (
            <Col key={group.title} md={6} lg={6}>
              <motion.div
                initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : idx * 0.04 }}
              >
                <Card className="ha-card h-100">
                  <Card.Body>
                    <Card.Title className="h5 fw-semibold">{group.title}</Card.Title>
                    <div className="mt-3 d-grid gap-3">
                      {group.items.map((skill) => (
                        <SkillBar key={skill.label} label={skill.label} level={skill.level} />
                      ))}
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

