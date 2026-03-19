"use client"

import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Github, Shield, Users, Cpu } from 'lucide-react'
import { Button } from '@/components/ui/button'

const projects = [
  {
    id: 1,
    title: 'Quantum-Secure Voice Authentication',
    subtitle: 'Zero-Trust File Access System',
    description: 'Engineered a real-time voice authentication system achieving 99% verification accuracy using ECAPA-TDNN model. Implemented CRYSTALS-Kyber post-quantum encryption ensuring protection against future quantum computing threats with zero data breaches during testing.',
    longDescription: 'Built a behaviour-driven anomaly detection engine analyzing user activity logs with 95% threat detection accuracy. Applied data cleaning and EDA on authentication logs, and used Matplotlib visualizations for anomaly trend analysis. Developed for deployment in IT security, defense, and financial systems requiring zero-trust architecture.',
    tech: ['Python', 'JavaScript', 'AES-256', 'ECAPA-TDNN', 'JWT', 'React.js', 'Node.js', 'CRYSTALS-Kyber', 'Pandas', 'Matplotlib'],
    icon: Shield,
    highlights: [
      '99% voice verification accuracy',
      'Post-quantum encryption',
      '95% threat detection accuracy',
      'Zero data breaches',
    ],
    category: 'security',
    featured: true,
  },
  {
    id: 2,
    title: 'Banking Assistant for Deaf & Mute Users',
    subtitle: 'Multimodal Authentication Platform',
    description: 'Led development of an inclusive banking platform serving deaf and mute users through multimodal authentication (voice, facial recognition, OTP) and real-time sign language interpretation using Mediapipe and LSTM.',
    longDescription: 'Architected a full-stack solution using React, Node.js, and Python with RESTful APIs and JWT-based security, integrating Razorpay payment gateway and implementing role-based access control for secure transaction management. Used Pandas and NumPy for preprocessing interaction data and improving multimodal model input quality.',
    tech: ['ECAPA-TDNN', 'ArcFace', 'OpenCV', 'LSTM', 'Flask', 'Razorpay', 'OpenAI', 'RESTful API', 'NumPy', 'Pandas'],
    icon: Users,
    highlights: [
      'Multimodal authentication',
      'Real-time sign language interpretation',
      'Razorpay integration',
      'JWT-based security',
    ],
    category: 'ai',
    featured: true,
  },
  {
    id: 3,
    title: 'Cattle Disease Detection System',
    subtitle: 'AI-Powered Health Monitoring',
    description: 'Developed an AI-driven cattle health monitoring system using CNN achieving 99% disease classification accuracy, with preventive care recommendations to reduce livestock mortality for agricultural communities.',
    longDescription: 'Presented at ICSDCOIS-2025 international conference. The system provides early detection and preventive interventions, helping farmers protect their livestock through accessible technology. Data science techniques such as dataset cleaning, augmentation checks, and class-distribution visualization improved training consistency.',
    tech: ['CNN', 'React.js', 'Deep Learning', 'Node.js', 'Python', 'TensorFlow', 'NumPy', 'Matplotlib'],
    icon: Cpu,
    highlights: [
      '99% classification accuracy',
      'Preventive care recommendations',
      'Published research',
      'Real-world impact',
    ],
    category: 'ai',
    featured: true,
  },
]

const categories = [
  { id: 'all', name: 'All Projects' },
  { id: 'security', name: 'Security' },
  { id: 'ai', name: 'AI/ML' },
]

export function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedProject, setExpandedProject] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="projects" ref={sectionRef} className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-primary font-mono text-sm"></span>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          <p className="text-muted-foreground text-lg mb-8 max-w-2xl">
            A collection of projects showcasing my expertise in AI/ML, security systems, full-stack development,
            and practical data science workflows such as data cleaning, analysis, and visualization.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group relative rounded-xl bg-card border border-border/50 overflow-hidden
                  hover:border-primary/50 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center 
                        group-hover:bg-primary/20 transition-colors duration-300">
                        <project.icon className="w-8 h-8 text-primary" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                          <span className="text-primary font-mono text-xs uppercase tracking-wider">
                            {project.subtitle}
                          </span>
                          <h3 className="text-xl md:text-2xl font-bold mt-1 group-hover:text-primary transition-colors duration-300">
                            {project.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                            <Github className="w-5 h-5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                            <ExternalLink className="w-5 h-5" />
                          </Button>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {expandedProject === project.id && (
                        <p className="text-muted-foreground leading-relaxed mb-4 animate-in fade-in slide-in-from-top-2 duration-300">
                          {project.longDescription}
                        </p>
                      )}

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs font-mono text-muted-foreground bg-muted rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Read More */}
                      <button
                        onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                        className="mt-4 text-sm text-primary hover:underline"
                      >
                        {expandedProject === project.id ? 'Show less' : 'Read more'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Gradient accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
