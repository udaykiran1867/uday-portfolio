"use client"

import { Github, Linkedin, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section id="home" className="relative min-h-[88vh] flex items-center border-b border-border/50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary mb-5">AI Engineering | Full-Stack Development</p>
          
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
              Udaya Kiran
            </h1>
          
            <h2 className="text-xl md:text-2xl text-muted-foreground font-medium mb-6">
              Computer Science student building AI-enabled products with a product-first, technically fluent approach.
            </h2>
          
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-8 leading-relaxed">
              I have worked on AI quiz generation, authentication systems, accessible banking workflows,
              and applied ML projects. I am looking for product roles where I can combine problem framing,
              execution, and engineering collaboration.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-muted/70 transition-colors"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contact
              </Button>
            </div>

            <div className="flex items-center gap-5">
              <a 
                href="mailto:udaykiran1867@gmail.com" 
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com/in/udayakiran" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://github.com/udayakiran" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <dl className="grid sm:grid-cols-2 gap-4">
            {[
              ['Current role', 'Full Stack Developer Intern'],
              ['Focus', 'AI products and workflow tools'],
              ['Education', 'B.E. CSE Data Science'],
              ['Location', 'Karnataka, India'],
            ].map(([label, value]) => (
              <div key={label} className="border border-border/60 bg-card p-5 rounded-lg">
                <dt className="text-xs uppercase text-muted-foreground mb-2">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
