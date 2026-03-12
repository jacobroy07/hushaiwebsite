"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import {
  Phone,
  MapPin,
  Shield,
  FileText,
  Users,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Star,
  Calendar,
  User,
  X,
  TrendingUp,
  Globe,
  Award,
  Target,
  Menu,
  Building,
  BarChart,
  DollarSign,
} from "lucide-react"
import Link from "next/link"
import ContactForm from "@/components/contact-form"
import Image from "next/image"

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null)
  const servicesRef = useRef<HTMLElement>(null)
  const aboutRef = useRef<HTMLElement>(null)
  const testimonialsRef = useRef<HTMLElement>(null)
  const blogRef = useRef<HTMLElement>(null)
  const contactRef = useRef<HTMLElement>(null)
  const [showContactForm, setShowContactForm] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [navScrolled, setNavScrolled] = useState(false)

  const openWhatsApp = () => {
    const phoneNumber = "+919820113322"
    const message = encodeURIComponent("Hello! I would like to know more about your business advisory services.")
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observerOptions = {
      threshold: 0.08,
      rootMargin: "0px 0px -80px 0px",
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("animate-in")
      })
    }, observerOptions)
    document.querySelectorAll(".animate-on-scroll, .animate-from-left, .animate-from-right")
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" })
    setShowMobileMenu(false)
  }

  const openContactForm = () => {
    setShowContactForm(true)
    setShowMobileMenu(false)
  }

  const services = [
    { icon: Building, title: "Formation & Incorporation", description: "Companies, LLPs, trusts, partnerships — full formation with legal compliance end to end.", accent: "#2d5fa8" },
    { icon: FileText, title: "Corporate Law Compliance", description: "Comprehensive secretarial services, MOA/AOA alterations, and ongoing compliance under Companies Act.", accent: "#1a6b4a" },
    { icon: Globe, title: "Economic Laws & FDI", description: "RBI compliances, FEMA regulations, FIPB approvals, and foreign investment advisory.", accent: "#7c3aed" },
    { icon: TrendingUp, title: "SEBI Compliance", description: "Securities law, takeover regulations, Depositories Act, and stock exchange services.", accent: "#c2410c" },
    { icon: DollarSign, title: "Private Equity Funding", description: "Sourcing PE funding and regulatory governance for corporate entities, partnerships, and trusts.", accent: "#b45309" },
    { icon: BarChart, title: "XBRL Services", description: "XBRL conversion and filing for listed companies and large corporations with precision.", accent: "#1e40af" },
  ]

  const stats = [
    { icon: Award, value: "15+", label: "Years of Experience", color: "#2d5fa8", bg: "#eff6ff" },
    { icon: Users, value: "2000+", label: "Happy Clients", color: "#1a6b4a", bg: "#f0fdf4" },
    { icon: Star, value: "100+", label: "Client Reviews", color: "#b45309", bg: "#fffbeb" },
    { icon: Target, value: "100%", label: "Compliance Rate", color: "#7c3aed", bg: "#f5f3ff" },
  ]

  const testimonials = [
    { name: "Sarah Johnson", company: "TechCorp Industries", role: "CEO", content: "Hushai Consultants' deep understanding of the Indian market helped us establish our operations seamlessly. Their regulatory expertise saved us months of delays." },
    { name: "Rajesh Patel", company: "Mumbai Dynamics Ltd", role: "CFO", content: "Outstanding SEBI compliance support for our IPO process. The team's attention to detail and proactive approach made the entire journey smooth and successful." },
    { name: "Michael Chen", company: "Singapore Ventures", role: "Director", content: "Exceptional FDI advisory services. They guided us through complex FEMA regulations and helped secure approvals efficiently. Highly recommended for foreign investors." },
    { name: "Priya Sharma", company: "Delhi Innovations", role: "Founder", content: "Professional corporate law compliance services. Their team handled our company incorporation and ongoing secretarial services with utmost precision." },
    { name: "David Wilson", company: "Global Manufacturing", role: "Finance Head", content: "Excellent XBRL services and financial reporting support. They ensured our compliance with MCA requirements and delivered error-free filings consistently." },
    { name: "Anita Gupta", company: "Bangalore Tech Solutions", role: "CEO", content: "Remarkable private equity advisory. They connected us with the right investors and managed the entire funding process professionally from start to finish." },
  ]

  const blogPosts = [
    { title: "Government approves E-Vehicle policy to promote India as a manufacturing destination", excerpt: "Minimum Investment Rs 4150 Cr required, 3-year timeline for manufacturing setup, and 50% domestic value addition within 5 years.", date: "January 15, 2025", category: "Policy Updates" },
    { title: "FDI Policy Changes: What Businesses Need to Know", excerpt: "Recent amendments to FDI policy affecting key sectors including e-commerce, defence, and telecommunications.", date: "January 12, 2025", category: "FDI Updates" },
    { title: "Complete Migration of MCA website from V2 to V3", excerpt: "Ministry of Corporate Affairs announces final phase migration. Key changes include mandatory annexures for AOC-4 and Excel format uploads for MGT-7.", date: "January 10, 2025", category: "MCA Updates" },
  ]

  return (
    <div className="min-h-screen bg-white">

      {/* ─── NAVIGATION ──────────────────────────────── */}
      <nav className={`fixed top-0 w-full bg-white/97 backdrop-blur-md border-b border-stone-100 z-50 transition-all duration-300 ${navScrolled ? "nav-scrolled" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative w-8 h-8">
                <Image src="/hushai-logo.png" alt="Hushai Consultants LLP" fill className="object-contain" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-base font-bold text-[#0c1f3f] tracking-tight">Hushai Consultants</span>
                <span className="text-[10px] text-[#c9a96e] font-medium uppercase tracking-widest">LLP</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-1">
              {[
                { label: "Home", action: () => scrollToSection(heroRef) },
                { label: "Services", href: "/services" },
                { label: "About", action: () => scrollToSection(aboutRef) },
                { label: "Blog", href: "/blog" },
                { label: "Contact", action: () => scrollToSection(contactRef) },
              ].map((item) =>
                item.href ? (
                  <Link key={item.label} href={item.href}
                    className="px-4 py-2 text-[#1a2744] hover:text-[#2d5fa8] text-sm font-medium transition-colors duration-200 rounded-md hover:bg-blue-50">
                    {item.label}
                  </Link>
                ) : (
                  <button key={item.label} onClick={item.action}
                    className="px-4 py-2 text-[#1a2744] hover:text-[#2d5fa8] text-sm font-medium transition-colors duration-200 rounded-md hover:bg-blue-50">
                    {item.label}
                  </button>
                )
              )}
              <button onClick={openContactForm}
                className="ml-3 btn-gold px-5 py-2 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                Get Consultation
              </button>
            </div>

            {/* Mobile Toggle */}
            <button onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 rounded-lg text-[#0c1f3f] hover:bg-stone-100 transition-colors">
              {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${showMobileMenu ? "max-h-96 pb-4" : "max-h-0"}`}>
            <div className="border-t border-stone-100 pt-3 space-y-1">
              {[
                { label: "Home", action: () => scrollToSection(heroRef) },
                { label: "Services", href: "/services" },
                { label: "About", action: () => scrollToSection(aboutRef) },
                { label: "Blog", href: "/blog" },
                { label: "Contact", action: () => scrollToSection(contactRef) },
              ].map((item) =>
                item.href ? (
                  <Link key={item.label} href={item.href} onClick={() => setShowMobileMenu(false)}
                    className="block px-4 py-2.5 text-[#1a2744] hover:bg-blue-50 rounded-lg font-medium text-sm">
                    {item.label}
                  </Link>
                ) : (
                  <button key={item.label} onClick={item.action}
                    className="block w-full text-left px-4 py-2.5 text-[#1a2744] hover:bg-blue-50 rounded-lg font-medium text-sm">
                    {item.label}
                  </button>
                )
              )}
              <div className="pt-2">
                <button onClick={openContactForm}
                  className="w-full btn-gold py-3 rounded-lg font-semibold text-sm">
                  Get Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ─── CONTACT FORM MODAL ──────────────────────── */}
      {showContactForm && (
        <div className="fixed inset-0 bg-[#0c1f3f]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setShowContactForm(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0c1f3f]">Contact Us</h3>
                  <div className="gold-divider mt-2"></div>
                </div>
                <button onClick={() => setShowContactForm(false)} className="text-stone-400 hover:text-stone-600 p-1 rounded-lg hover:bg-stone-100 transition-colors">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6">
                <ContactForm isModal={true} onClose={() => setShowContactForm(false)} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── HERO ────────────────────────────────────── */}
      <section ref={heroRef} className="hero-bg pt-16 min-h-screen flex items-center">
        <div className="texture-overlay absolute inset-0 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left copy */}
            <div className="animate-from-left">
              <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full mb-6">
                <Shield className="h-3.5 w-3.5 text-[#c9a96e]" />
                <span className="text-[#c9a96e] text-xs font-semibold uppercase tracking-widest">Trusted Since 2009</span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-6">
                Your Strategic<br />
                <span className="text-[#c9a96e]">Legal Partner</span><br />
                for India
              </h1>
              <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-lg">
                Navigate India's complex legal and regulatory landscape with confidence. We combine legal acumen, 
                regulatory expertise, and administrative excellence to power your business growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services"
                  className="btn-gold inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-semibold shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button onClick={openWhatsApp}
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-semibold border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </button>
              </div>
              {/* Trust badges */}
              <div className="mt-10 flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-[#c9a96e]">15+</div>
                  <div className="text-blue-200 text-xs mt-0.5">Years</div>
                </div>
                <div className="h-10 w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-[#c9a96e]">2000+</div>
                  <div className="text-blue-200 text-xs mt-0.5">Clients</div>
                </div>
                <div className="h-10 w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-2xl font-display font-bold text-[#c9a96e]">100%</div>
                  <div className="text-blue-200 text-xs mt-0.5">Compliance</div>
                </div>
              </div>
            </div>

            {/* Right stats grid */}
            <div className="animate-from-right">
              <div className="grid grid-cols-2 gap-5">
                {stats.map((stat, i) => (
                  <div key={i} className="stat-card bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl cursor-default"
                    style={{ transitionDelay: `${i * 80}ms` }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: stat.bg + "22" }}>
                      <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                    </div>
                    <div className="font-display text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-blue-200 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ────────────────────────────────── */}
      <section ref={servicesRef} className="py-24 section-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-[#c9a96e] text-xs font-semibold uppercase tracking-widest mb-3">What We Do</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0c1f3f] mb-4">Our Advisory Services</h2>
            <div className="gold-divider mx-auto mb-6"></div>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Comprehensive business advisory solutions tailored for Indian market expansion and compliance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, i) => (
              <div key={i} className="service-card bg-white p-7 rounded-2xl border border-stone-100 group cursor-default"
                style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ background: service.accent + "15" }}>
                  <service.icon className="h-6 w-6" style={{ color: service.accent }} />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0c1f3f] mb-3 group-hover:text-[#2d5fa8] transition-colors">{service.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{service.description}</p>
                <div className="mt-5 flex items-center text-[#c9a96e] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center animate-on-scroll">
            <Link href="/services"
              className="btn-navy inline-flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold shadow-lg">
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── ABOUT / WHY US ──────────────────────────── */}
      <section ref={aboutRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Dark card */}
            <div className="animate-from-left">
              <div className="bg-[#0c1f3f] p-10 rounded-3xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10"
                  style={{ background: "radial-gradient(circle, #c9a96e, transparent)", transform: "translate(30%, -30%)" }} />
                <p className="text-[#c9a96e] text-xs font-semibold uppercase tracking-widest mb-3">Why Hushai</p>
                <h3 className="font-display text-2xl font-bold mb-2">Why Choose Hushai Consultants?</h3>
                <div className="gold-divider mb-8"></div>
                <div className="space-y-5">
                  {[
                    { text: "15+ years of Indian market expertise", sub: "Deep regulatory knowledge built over a decade and a half" },
                    { text: "2000+ successful business expansions", sub: "Trusted by companies from 30+ countries" },
                    { text: "End-to-end regulatory compliance", sub: "From formation to ongoing secretarial services" },
                    { text: "Impeccable administrative precision", sub: "Zero-defect documentation, every time" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start space-x-4 animate-on-scroll" style={{ transitionDelay: `${i * 100}ms` }}>
                      <div className="w-6 h-6 rounded-full bg-[#c9a96e]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="h-4 w-4 text-[#c9a96e]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{item.text}</p>
                        <p className="text-blue-200 text-sm mt-0.5">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right copy */}
            <div className="animate-from-right">
              <p className="text-[#c9a96e] text-xs font-semibold uppercase tracking-widest mb-3">About Us</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0c1f3f] mb-4 leading-tight">
                Your Gateway to Indian<br />Business Success
              </h2>
              <div className="gold-divider mb-6"></div>
              <p className="text-stone-600 text-lg leading-relaxed mb-5">
                As a leading advisory firm, we specialize in helping companies realize their business goals in India. 
                Our in-depth knowledge of the Indian market, combined with our competence in navigating the dynamic 
                legal and regulatory environment, makes us the ideal partner for your expansion.
              </p>
              <p className="text-stone-600 leading-relaxed mb-8">
                We are privileged to continue associating with many companies in their expansion journey, ensuring 
                absolute compliance with the law of the land while enabling sustainable growth.
              </p>
              <button onClick={openWhatsApp}
                className="btn-gold inline-flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold shadow-lg hover:-translate-y-1 transition-all duration-300">
                <MessageCircle className="h-4 w-4" />
                <span>Start Your Journey</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ────────────────────────────── */}
      <section ref={testimonialsRef} className="py-24 section-pale-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-[#c9a96e] text-xs font-semibold uppercase tracking-widest mb-3">Client Stories</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0c1f3f] mb-4">What Our Clients Say</h2>
            <div className="gold-divider mx-auto mb-6"></div>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Trusted by businesses across industries for exceptional advisory and compliance solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card bg-white p-7 rounded-2xl border border-stone-100 animate-on-scroll"
                style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="flex items-center space-x-1 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 text-[#c9a96e] fill-current" />
                  ))}
                </div>
                <p className="text-stone-600 leading-relaxed mb-6 text-sm">"{t.content}"</p>
                <div className="flex items-center space-x-3 pt-5 border-t border-stone-100">
                  <div className="bg-[#0c1f3f] w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-5 w-5 text-[#c9a96e]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0c1f3f] text-sm">{t.name}</p>
                    <p className="text-stone-400 text-xs">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BLOG ────────────────────────────────────── */}
      <section ref={blogRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-[#c9a96e] text-xs font-semibold uppercase tracking-widest mb-3">Insights</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0c1f3f] mb-4">Latest Market Insights</h2>
            <div className="gold-divider mx-auto mb-6"></div>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Stay updated with the latest Indian market trends, regulatory changes, and business opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {blogPosts.map((post, i) => (
              <div key={i} className="service-card bg-white rounded-2xl border border-stone-100 overflow-hidden group animate-on-scroll"
                style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="h-2 w-full bg-gradient-to-r from-[#0c1f3f] to-[#2d5fa8]" />
                <div className="p-7">
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="bg-[#eff6ff] text-[#2d5fa8] text-xs font-semibold px-2.5 py-1 rounded-full">{post.category}</span>
                  </div>
                  <h3 className="font-display font-bold text-[#0c1f3f] mb-3 leading-snug group-hover:text-[#2d5fa8] transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                    <div className="flex items-center space-x-2 text-stone-400 text-xs">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <Link href="/blog" className="text-[#c9a96e] text-sm font-semibold flex items-center space-x-1 hover:text-[#b8904f] transition-colors">
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center animate-on-scroll">
            <Link href="/blog"
              className="btn-navy inline-flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold shadow-lg">
              <span>View All Insights</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─────────────────────────────────── */}
      <section ref={contactRef} className="py-24 section-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <p className="text-[#c9a96e] text-xs font-semibold uppercase tracking-widest mb-3">Get in Touch</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0c1f3f] mb-4">Ready to Expand in India?</h2>
            <div className="gold-divider mx-auto mb-6"></div>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Contact us today for expert advisory services and let us help you realize your business goals in India.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-12">

            {/* Contact info */}
            <div className="animate-from-left space-y-8">
              <div className="bg-[#0c1f3f] p-8 rounded-2xl text-white">
                <h3 className="font-display text-xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-5">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#c9a96e]/20 p-2.5 rounded-lg flex-shrink-0">
                      <Phone className="h-5 w-5 text-[#c9a96e]" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-xs uppercase tracking-wider mb-1">Phone</p>
                      <p className="text-white font-medium">+91 9820113322</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#c9a96e]/20 p-2.5 rounded-lg flex-shrink-0">
                      <MessageCircle className="h-5 w-5 text-[#c9a96e]" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-xs uppercase tracking-wider mb-1">Email</p>
                      <p className="text-white font-medium">support@hushai.co.in</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#c9a96e]/20 p-2.5 rounded-lg flex-shrink-0">
                      <MapPin className="h-5 w-5 text-[#c9a96e]" />
                    </div>
                    <div>
                      <p className="text-blue-200 text-xs uppercase tracking-wider mb-1">Address</p>
                      <p className="text-white font-medium leading-relaxed">
                        207, Anjani Complex,<br />
                        Periera Hill Road, Nr. Western Express Highway,<br />
                        Andheri-East, Mumbai – 400099
                      </p>
                    </div>
                  </div>
                </div>
                <button onClick={openWhatsApp}
                  className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all duration-300 hover:-translate-y-0.5">
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.0123456789!2d72.8530116!3d19.1152888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1dccbc5506b%3A0xee5e3519c9dd209c!2sHushai%20Consultants%20LLP!5e0!3m2!1sen!2sin!4v1635959729807!5m2!1sen!2sin"
                  width="100%" height="250" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>

            {/* Contact form */}
            <div className="animate-from-right">
              <div className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm">
                <h3 className="font-display text-xl font-bold text-[#0c1f3f] mb-2">Send Us a Message</h3>
                <div className="gold-divider mb-6"></div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────── */}
      <footer className="bg-[#0c1f3f] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="h-7 w-7 text-[#c9a96e]" />
                <div>
                  <div className="font-display font-bold text-white leading-tight">Hushai Consultants</div>
                  <div className="text-[10px] text-[#c9a96e] uppercase tracking-widest">LLP</div>
                </div>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed">
                Your strategic legal partner for business growth and compliance in India.
              </p>
              <div className="gold-divider mt-6"></div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Services</h4>
              <ul className="space-y-2.5 text-blue-200 text-sm">
                {["Formation & Incorporation", "Corporate Law Compliance", "SEBI Compliance", "XBRL Services", "FDI & FEMA", "Private Equity"].map((s) => (
                  <li key={s}>
                    <Link href="/services" className="hover:text-[#c9a96e] transition-colors">{s}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-2.5 text-blue-200 text-sm">
                <li><button onClick={() => scrollToSection(aboutRef)} className="hover:text-[#c9a96e] transition-colors">About Us</button></li>
                <li><Link href="/blog" className="hover:text-[#c9a96e] transition-colors">Blog & Insights</Link></li>
                <li><button onClick={() => scrollToSection(contactRef)} className="hover:text-[#c9a96e] transition-colors">Contact</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
              <ul className="space-y-2.5 text-blue-200 text-sm">
                <li>+91 9820113322</li>
                <li>support@hushai.co.in</li>
                <li className="leading-relaxed">207, Anjani Complex,<br />Andheri-East, Mumbai – 400099</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-300 text-sm">© 2025 Hushai Consultants LLP. All rights reserved.</p>
            <p className="text-blue-300 text-sm">Your trusted partner for Indian market expansion.</p>
          </div>
        </div>
      </footer>

      {/* ─── FLOATING WHATSAPP ───────────────────────── */}
      <button onClick={openWhatsApp}
        className="whatsapp-float fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-xl z-50 transition-all duration-300 hover:scale-110 hover:-translate-y-1">
        <MessageCircle className="h-5 w-5" />
      </button>
    </div>
  )
}
