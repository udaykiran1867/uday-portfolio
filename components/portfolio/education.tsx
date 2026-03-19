"use client"

import { useEffect, useRef, useState } from 'react'
import { GraduationCap, Award, BookOpen, Trophy } from 'lucide-react'

const education = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Computer Science and Engineering (Data Science)',
    institution: 'Sahyadri College of Engineering and Management',
    period: '2022 – Expected March 2026',
    grade: 'CGPA: 9.13',
    icon: GraduationCap,
  },
  {
    degree: 'Pre-University (PCMB)',
    field: 'Physics, Chemistry, Mathematics, Biology',
    institution: 'Sri Venkateswara PU College',
    period: '2020 – 2022',
    grade: 'Percentage: 85.6%',
    icon: BookOpen,
  },
]

const achievements = [
  {
    title: '1st Place - IEEE YESIST12 Innovation Prelims',
    description: 'Awarded first place at the prestigious IEEE innovation competition held at NMIT Bengaluru.',
    icon: Trophy,
  },
  {
    title: 'Research Publication - ICSDCOIS-2025',
    description: 'Presented research project "Cattle Disease Detection & Preventive Health Intervention" at international conference.',
    icon: Award,
  },
]

const certifications = [
  'Frontend Training - Incture Technologies',
  'Introduction to Data Analytics - SimpliLearn',
  'Python for Data Visualization - Udemy',
  'Full Stack Development - TCE',
]

export function Education() {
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
    <section id="education" ref={sectionRef} className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-12">
            
            <h2 className="text-3xl md:text-4xl font-bold">Education & Achievements</h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education Timeline */}
            <div>
              <h3 className="text-xl font-semibold mb-8 flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-primary" />
                Education
              </h3>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

                {education.map((item, index) => (
                  <div
                    key={item.degree}
                    className={`relative pl-16 pb-10 last:pb-0 transition-all duration-500 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>

                    <div className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="text-primary font-mono text-sm">{item.period}</span>
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                          {item.grade}
                        </span>
                      </div>
                      <h4 className="text-lg font-semibold mb-1">{item.degree}</h4>
                      <p className="text-muted-foreground text-sm mb-2">{item.field}</p>
                      <p className="text-muted-foreground text-sm">{item.institution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements & Certifications */}
            <div>
              {/* Achievements */}
              <h3 className="text-xl font-semibold mb-8 flex items-center gap-3">
                <Trophy className="w-6 h-6 text-primary" />
                Achievements
              </h3>
              <div className="space-y-4 mb-12">
                {achievements.map((item, index) => (
                  <div
                    key={item.title}
                    className={`p-6 rounded-xl bg-card border border-border/50 hover:border-primary/50 
                      transition-all duration-500 group ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                    style={{ transitionDelay: `${(index + 2) * 150}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center 
                        group-hover:bg-primary/20 transition-colors duration-300">
                        <item.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors duration-300">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
                <Award className="w-6 h-6 text-primary" />
                Certifications
              </h3>
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 transition-all duration-700 delay-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
                {certifications.map((cert) => (
                  <div
                    key={cert}
                    className="px-4 py-3 rounded-lg bg-card border border-border/50 text-sm 
                      text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300"
                  >
                    {cert}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
