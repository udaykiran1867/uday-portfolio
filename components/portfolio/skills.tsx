"use client"

import { useEffect, useRef, useState } from 'react'

const skillCategories = [
  {
    title: 'Product Management',
    skills: ['PRDs', 'User Flows', 'Feature Prioritization', 'Launch Metrics'],
  },
  {
    title: 'Programming Languages',
    skills: ['Python', 'Java', 'JavaScript', 'SQL', 'HTML/CSS'],
  },
  {
    title: 'Technical Execution',
    skills: ['React.js', 'Next.js', 'Node.js', 'RESTful APIs', 'Redis', 'WebSockets'],
  },
  {
    title: 'AI & Machine Learning',
    skills: ['Deep Learning', 'CNN', 'Model Evaluation', 'RAG', 'Ollama', 'AutoGen'],
  },
]

const tools = [
  'Git', 'VS Code', 'Flask', 'OpenCV', 'Mediapipe', 'JWT', 'AES-256', 'CRYSTALS-Kyber', 'Razorpay',
  'NumPy', 'Pandas', 'Matplotlib', 'MongoDB', 'FastAPI'
]

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section id="skills" ref={sectionRef} className="py-20 md:py-28">
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-10">
            <span className="text-primary font-mono text-sm"></span>
            <h2 className="text-3xl md:text-4xl font-bold">Product Skills & Technical Fluency</h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-5 mb-12">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className={`p-5 rounded-lg bg-card border border-border/60 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${categoryIndex * 100}ms` }}
              >
                <h3 className="text-base font-semibold mb-5 text-primary">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm font-medium rounded-md bg-muted/60 border border-border/50 text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tools & Technologies */}
          <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-base font-semibold mb-5 text-center">Tools & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map((tool, index) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 text-sm font-medium rounded-md bg-card border border-border/60 
                    text-muted-foreground transition-colors"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className={`mt-10 text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-base font-semibold mb-5">Working Style</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Ownership', 'First-Principles Thinking', 'Customer Empathy', 'Communication', 'Fast Learning'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1.5 text-sm font-medium rounded-md bg-primary/10 text-primary 
                    border border-primary/20 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
