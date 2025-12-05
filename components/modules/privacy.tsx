"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, Shield, Database, Eye, Cookie, Lock, Mail } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export const Privacy = () => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  useEffect(() => {
    // Set date on client side to avoid hydration mismatch
    setLastUpdated(
      new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  useEffect(() => {
    // Page load animation
    const tl = gsap.timeline();
    
    tl.from(".privacy-header", {
      y: -30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    })
      .from(".privacy-intro", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.4")
      .from(".privacy-nav", {
        x: -30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      }, "-=0.6");

    // Section reveal animations - set initial state first
    sectionRefs.current.forEach((section) => {
      if (section) {
        gsap.set(section, { opacity: 1, y: 0 });
      }
    });

    // Then animate on scroll
    sectionRefs.current.forEach((section, index) => {
      if (section) {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: "power3.out",
        });

        // Icon animation
        const icon = section.querySelector(".section-icon");
        if (icon) {
          gsap.set(icon, { scale: 1, rotation: 0 });
          gsap.from(icon, {
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
            },
            scale: 0,
            rotation: -180,
            duration: 0.6,
            ease: "back.out(1.7)",
          });
        }
      }
    });

    // Number counter animation
    const numbers = document.querySelectorAll(".section-number");
    numbers.forEach((num) => {
      gsap.set(num, { scale: 1, rotation: 0 });
      gsap.from(num, {
        scrollTrigger: {
          trigger: num,
          start: "top 85%",
        },
        scale: 0,
        rotation: -360,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
      });
    });

    // Content fade-in for each paragraph
    const paragraphs = document.querySelectorAll(".privacy-content p");
    paragraphs.forEach((p) => {
      gsap.set(p, { opacity: 1, y: 0 });
    });
    
    paragraphs.forEach((p, index) => {
      gsap.from(p, {
        scrollTrigger: {
          trigger: p,
          start: "top 90%",
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.05,
        ease: "power2.out",
      });
    });

    // Scroll progress indicator
    const progressBar = document.getElementById("scroll-progress");
    if (progressBar) {
      gsap.to(progressBar, {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const sections = [
    {
      id: 1,
      title: "Information Collection",
      icon: Database,
      content: (
        <p className="text-textMuted leading-relaxed">
          We collect basic information (name, email) only when you voluntarily submit our contact forms or apply for internships.
        </p>
      ),
    },
    {
      id: 2,
      title: "Use of Information",
      icon: Eye,
      content: (
        <p className="text-textMuted leading-relaxed">
          Your data is used solely to respond to your inquiries or process your applications. We do not sell your data to third parties.
        </p>
      ),
    },
    {
      id: 3,
      title: "Cookies",
      icon: Cookie,
      content: (
        <p className="text-textMuted leading-relaxed">
          We use basic cookies to analyze website traffic and improve user experience. No personal tracking is performed beyond standard analytics.
        </p>
      ),
    },
    {
      id: 4,
      title: "Data Security",
      icon: Lock,
      content: (
        <p className="text-textMuted leading-relaxed">
          We implement standard security measures to protect your data. However, no internet transmission is 100% secure.
        </p>
      ),
    },
    {
      id: 5,
      title: "Contact Us",
      icon: Mail,
      content: (
        <p className="text-textMuted leading-relaxed">
          If you have questions about your data, please contact us at{" "}
          <a
            href="mailto:hello@opensoft.work"
            className="text-accent hover:text-blue-400 transition-colors underline"
          >
            hello@opensoft.work
          </a>
          .
        </p>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background text-textMain relative overflow-hidden">
      {/* Noise Overlay */}
      <div className="noise-overlay"></div>

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Navigation Back Button */}
      <div className="fixed top-4 sm:top-6 left-4 sm:left-6 z-50 privacy-nav">
        <Link
          href="/"
          className="group flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white backdrop-blur-sm border border-border hover:border-accent/50 transition-all duration-300 shadow-lg"
        >
          <ArrowLeft className="w-4 h-4 text-white group-hover:text-accent transition-colors" />
          <span className="text-xs sm:text-sm font-medium text-white group-hover:text-white transition-colors hidden sm:inline border border-white px-2 py-1 rounded-full">
            Back to Home
          </span>
        </Link>
      </div>

      {/* Header Section */}
      <header className="relative z-10 pt-24 sm:pt-32 pb-12 sm:pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto privacy-header">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-accent/10 border border-accent/20 mb-6">
            <Shield className="w-7 h-7 sm:w-8 sm:h-8 text-accent" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 sm:mb-6 bg-gradient-to-b from-white to-white/60 text-transparent bg-clip-text">
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white max-w-2xl mx-auto privacy-intro mb-6">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
          <div className="text-xs sm:text-sm text-white">
            Last updated: {lastUpdated || "Loading..."}
          </div>
        </div>
      </header>

      {/* Privacy Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 pb-24">
        <div className="space-y-6 md:space-y-8">
          {sections.map((section, index) => {
            const IconComponent = section.icon;
            return (
              <div
                key={section.id}
                ref={(el) => {
                  sectionRefs.current[index] = el;
                }}
                className="privacy-section group opacity-100"
              >
                <div className="bento-card p-6 md:p-8 lg:p-10 hover:border-accent/30 transition-all duration-300">
                  {/* Section Header */}
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6">
                    {/* Number Badge and Icon Container */}
                    <div className="flex items-center gap-4 shrink-0">
                      {/* Number Badge */}
                      <div className="section-number w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center font-display font-bold text-xl text-accent">
                        {section.id}
                      </div>

                      {/* Icon */}
                      <div className="section-icon">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-surfaceHighlight border border-border flex items-center justify-center text-accent group-hover:bg-accent/10 group-hover:border-accent/30 transition-all duration-300">
                          <IconComponent className="w-6 h-6 sm:w-7 sm:h-7" />
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    <div className="flex-1 min-w-0">
                      <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
                        {section.id}. {section.title}
                      </h2>
                      <div className="h-1 w-0 bg-accent group-hover:w-full transition-all duration-500"></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="privacy-content sm:ml-0 md:ml-[104px] lg:ml-[120px]">
                    {section.content}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        {/* <div className="mt-16 p-8 rounded-2xl bg-surfaceHighlight/50 border border-border text-center">
          <p className="text-textMuted text-sm leading-relaxed">
            We are committed to protecting your privacy. If you have any questions or concerns about this Privacy Policy, please contact us at{" "}
            <a
              href="mailto:hello@opensoft.work"
              className="text-accent hover:text-blue-400 transition-colors underline"
            >
              hello@opensoft.work
            </a>
            .
          </p>
        </div> */}
      </main>

      {/* Scroll Progress Indicator */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-surfaceHighlight z-50">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: "0%" }}
          id="scroll-progress"
        />
      </div>
    </div>
  );
};