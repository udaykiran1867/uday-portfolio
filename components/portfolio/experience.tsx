"use client"

import { useEffect, useRef, useState } from 'react'
import { BriefcaseBusiness } from 'lucide-react'

const experience = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Technical Career Education',
    period: 'January 2025 - Present',
    bullets: [
      'Built an AI-powered MCQ generation platform in Next.js and Node.js to create quizzes from uploaded learning content.',
      'Developed backend APIs and user-facing flows for content upload, quiz generation, and result handling.',
      'Built an inventory management system with stock tracking, low-stock alerts, and order accuracy improvements.',
      'Worked across frontend, backend, and AI-enabled workflows, strengthening practical product execution skills.',
    ],
    skills: ['Next.js', 'Node.js', 'REST APIs', 'AI Workflows', 'Inventory Systems'],
  },
]

export function Experience() {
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
    <section id="experience" ref={sectionRef} className="py-20 md:py-28 bg-muted/25">
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          <p className="text-muted-foreground text-base md:text-lg mb-10 max-w-2xl">
            Internship experience building web products, APIs, and AI-assisted workflows.
          </p>

          <div className="space-y-8">
            {experience.map((item, index) => (
              <article
                key={`${item.company}-${item.role}`}
                className={`rounded-lg bg-card border border-border/60 p-6 md:p-8 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                      <BriefcaseBusiness className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                      <div>
                        <span className="text-primary font-mono text-xs uppercase tracking-wider">
                          {item.period}
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold mt-1">{item.role}</h3>
                        <p className="text-muted-foreground mt-1">{item.company}</p>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-muted-foreground leading-relaxed">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-xs font-mono text-muted-foreground bg-muted rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
