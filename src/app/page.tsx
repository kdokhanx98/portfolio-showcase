'use client';

import { motion } from 'framer-motion';
import { Smartphone, Code, Palette, Mail, Linkedin, Github } from 'lucide-react';
import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const projects = [
    {
      id: 1,
      title: "Flutter App 1",
      description: "A modern mobile application built with Flutter framework featuring beautiful UI/UX design and smooth animations. Includes user authentication, real-time data synchronization, and offline capabilities.",
      image: "/placeholder-app.jpg",
      technologies: ["Flutter", "Dart", "Firebase", "Provider"],
      link: "#",
      github: "#"
    },
    {
      id: 2,
      title: "React Native App",
      description: "Cross-platform mobile application with native performance. Features include push notifications, deep linking, and integration with third-party APIs for enhanced functionality.",
      image: "/placeholder-app.jpg",
      technologies: ["React Native", "JavaScript", "Redux", "Expo"],
      link: "#",
      github: "#"
    },
    {
      id: 3,
      title: "iOS Native App",
      description: "Full-featured mobile app with advanced UI/UX built for iOS. Implements Core Data for local storage, Core Animation for smooth transitions, and follows Apple's Human Interface Guidelines.",
      image: "/placeholder-app.jpg",
      technologies: ["Swift", "UIKit", "Core Data", "SwiftUI"],
      link: "#",
      github: "#"
    },
    {
      id: 4,
      title: "Android App",
      description: "Native Android application with Material Design principles. Features include custom animations, background services, and integration with Google Play Services.",
      image: "/placeholder-app.jpg",
      technologies: ["Kotlin", "Android SDK", "Room Database", "Jetpack Compose"],
      link: "#",
      github: "#"
    },
    {
      id: 5,
      title: "Cross-Platform App",
      description: "Unified mobile application that works seamlessly across iOS and Android. Built with modern frameworks ensuring consistent user experience and native performance.",
      image: "/placeholder-app.jpg",
      technologies: ["Xamarin", "C#", "Azure", "MVVM"],
      link: "#",
      github: "#"
    },
    {
      id: 6,
      title: "E-commerce Mobile App",
      description: "Feature-rich shopping application with payment integration, user reviews, and personalized recommendations. Includes advanced search, wishlist, and order tracking.",
      image: "/placeholder-app.jpg",
      technologies: ["Flutter", "Stripe API", "Cloud Firestore", "GetX"],
      link: "#",
      github: "#"
    }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-white"
            >
              Khaled
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:flex space-x-8"
            >
              <a href="#home" className="text-white/80 hover:text-white transition-colors">Home</a>
              <a href="#about" className="text-white/80 hover:text-white transition-colors">About</a>
              <a href="#projects" className="text-white/80 hover:text-white transition-colors">Projects</a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">About Me</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              I&apos;m a passionate mobile app developer with over 5 years of experience creating 
              beautiful, functional, and user-friendly applications. My focus is on delivering 
              exceptional user experiences through innovative design and robust development practices.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div
              variants={fadeInUp}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 group hover:bg-white/10"
            >
              <Smartphone className="w-16 h-16 text-purple-400 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-bold text-white mb-4">Mobile Development</h3>
              <p className="text-white/70">
                Specialized in cross-platform and native mobile app development using 
                Flutter, React Native, and native technologies for iOS and Android.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 group hover:bg-white/10"
            >
              <Code className="w-16 h-16 text-purple-400 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-bold text-white mb-4">Clean Code</h3>
              <p className="text-white/70">
                Writing maintainable, scalable code with best practices, design patterns, 
                and modern development methodologies for long-term project success.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-purple-500/50 transition-all duration-300 group hover:bg-white/10"
            >
              <Palette className="w-16 h-16 text-purple-400 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-bold text-white mb-4">UI/UX Design</h3>
              <p className="text-white/70">
                Creating intuitive and beautiful user interfaces that enhance 
                user experience, engagement, and satisfaction across all platforms.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">My Projects</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Here are some of the mobile applications I&apos;ve developed, showcasing 
              my skills, creativity, and passion for mobile app development.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let&apos;s Work Together</h2>
            <p className="text-xl text-white/80 mb-8">
              I&apos;m always open to discussing new projects, creative ideas, or 
              opportunities to be part of your visions. Let&apos;s create something amazing together!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-6 mb-8"
          >
            <a
              href="mailto:contact@example.com"
              className="flex items-center gap-3 bg-white/10 text-white px-6 py-3 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <Mail className="w-5 h-5" />
              Email Me
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white/10 text-white px-6 py-3 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white/10 text-white px-6 py-3 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
          >
            Start a Project
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/60">
            © 2024 Khaled. All rights reserved. Built with Next.js and ❤️
          </p>
        </div>
      </footer>
    </div>
  );
}
