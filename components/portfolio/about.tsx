"use client"

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Brain, LineChart, PenLine, Rocket } from 'lucide-react'

const highlights = [
  {
    icon: PenLine,
    title: 'Product Requirements',
    description: 'Converting project goals into clear flows, scope, and implementation tasks.',
  },
  {
    icon: Brain,
    title: 'AI Systems',
    description: 'Working with model outputs, data quality, and practical AI workflow constraints.',
  },
  {
    icon: LineChart,
    title: 'Data Analysis',
    description: 'Using cleaning, EDA, and visualization to understand results and improve project decisions.',
  },
  {
    icon: Rocket,
    title: 'Execution',
    description: 'Taking assigned product areas from problem definition to working demos and documentation.',
  },
]

export function About() {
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
    <section id="about" ref={sectionRef} className="py-20 md:py-28 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-12">
            <span className="text-primary font-mono text-sm"></span>
            <h2 className="text-3xl md:text-4xl font-bold">About</h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-16 items-start">
            {/* About Text */}
            <div className="space-y-5">
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                I&apos;m a <span className="text-foreground font-medium">Computer Science Engineering student specializing in Data Science </span> 
                 at Sahyadri College of Engineering and Management. My work has been mainly around AI-enabled web products,
                full-stack systems, and applied machine learning projects.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                I&apos;ve built an AI MCQ generation tool, a stock management system, voice authentication workflows,
                an accessible banking assistant, and a cattle disease detection project. These projects helped me
                develop a practical understanding of product requirements, user flows, APIs, and model evaluation.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                For product roles, I bring engineering fluency, structured thinking, and comfort working across
                frontend, backend, and AI/data workflows.
              </p>
            </div>

            {/* Profile Image Space */}
            <div
              className={`about-photo-shell max-w-[320px] md:max-w-[340px] lg:max-w-[360px] mx-auto lg:ml-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: '150ms' }}
            >
              <div className="about-photo-frame">
                <Image
                  src="/uday_prof.png"
                  alt="Profile photo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="about-photo-image"
                />
              </div>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`p-5 rounded-lg bg-card border border-border/60 
                  transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
