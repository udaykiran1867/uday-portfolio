"use client"

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Code2, Brain, Shield, Rocket } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'Building scalable web applications with React, Node.js, and modern frameworks.',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Creating intelligent systems with deep learning, CNNs, and language models.',
  },
  {
    icon: Shield,
    title: 'Security-First Approach',
    description: 'Implementing quantum-secure encryption and zero-trust architectures.',
  },
  {
    icon: Rocket,
    title: 'Innovation Driven',
    description: 'Award-winning projects solving real-world problems with cutting-edge technology.',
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
    <section id="about" ref={sectionRef} className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-12">
            <span className="text-primary font-mono text-sm"></span>
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-16 items-start">
            {/* About Text */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a passionate <span className="text-foreground font-medium">Computer Science Engineer</span> specializing 
                in Data Science at Sahyadri College of Engineering and Management. With a strong foundation in 
                software development and a deep interest in emerging technologies, I focus on building 
                solutions that make a real impact.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My work spans from developing <span className="text-primary">quantum-secure authentication systems</span> for 
                defense and banking sectors to creating <span className="text-primary">accessible technology solutions</span> for 
                underserved communities. I believe in writing clean, efficient code and following best practices 
                in software engineering.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I&apos;m not coding, I&apos;m exploring the latest advancements in AI/ML, contributing to 
                open-source projects, or working on innovative solutions for real-world challenges. 
                I also apply data science workflows like data cleaning, exploratory analysis, and visualization
                using NumPy, Pandas, and Matplotlib to make project outcomes more measurable and actionable.
              </p>
            </div>

            {/* Profile Image Space */}
            <div
              className={`about-photo-shell max-w-[320px] md:max-w-[340px] lg:max-w-[360px] mx-auto lg:ml-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: '150ms' }}
            >
              <div className="about-photo-frame">
                <Image
                  src="/uk.jpeg"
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
                className={`group p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/50 
                  transition-all duration-500 hover:bg-card ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 
                  group-hover:bg-primary/20 transition-colors duration-300">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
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
