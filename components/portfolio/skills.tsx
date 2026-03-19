"use client"

import { useEffect, useRef, useState } from 'react'

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['JavaScript', 'Python', 'SQL', 'HTML/CSS'],
  },
  {
    title: 'Frontend Development',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'TypeScript'],
  },
  {
    title: 'Backend & Database',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'RESTful APIs'],
  },
  {
    title: 'AI & Machine Learning',
    skills: ['Deep Learning', 'CNN', 'Data Cleaning', 'Data Visualization'],
  },
]

const tools = [
  'Git', 'VS Code', 'Flask', 'OpenCV', 'Mediapipe', 'JWT', 'AES-256', 'CRYSTALS-Kyber', 'Razorpay',
  'NumPy', 'Pandas', 'Matplotlib'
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
    <section id="skills" ref={sectionRef} className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-12">
            <span className="text-primary font-mono text-sm"></span>
            <h2 className="text-3xl md:text-4xl font-bold">Skills & Technologies</h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className={`p-6 rounded-xl bg-card border border-border/50 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${categoryIndex * 100}ms` }}
              >
                <h3 className="text-lg font-semibold mb-6 text-primary">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 text-sm font-medium rounded-lg bg-muted/60 border border-border/50 text-foreground"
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
            <h3 className="text-lg font-semibold mb-6 text-center">Tools & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map((tool, index) => (
                <span
                  key={tool}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-card border border-border/50 
                    text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className={`mt-12 text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-lg font-semibold mb-6">Soft Skills</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Communication', 'Leadership', 'Problem-Solving', 'Teamwork', 'Agile'].map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-2 text-sm font-medium rounded-full bg-primary/10 text-primary 
                    border border-primary/20 hover:bg-primary/20 transition-all duration-300"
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
