"use client";
import React, { useState } from "react";
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Portfolio = () => {
  const [expandedExperience, setExpandedExperience] = useState<number | null>(
    null,
  );
  const [activeSection, setActiveSection] = useState("about");

  const experiences = [
    {
      company: "Local Content And Government Procurement Authority",
      role: "Local Content Monitoring Sr. Specialist",
      period: "October 2023 - Present",
      duration: "2 years 4 months",
      location: "Riyadh, Saudi Arabia",
      responsibilities: [],
    },
    {
      company: "Eli Lilly and Company",
      role: "Supply Chain Associate",
      period: "December 2020 - September 2023",
      duration: "2 years 10 months",
      location: "Riyadh, Saudi Arabia",
      responsibilities: [],
    },
    {
      company: "ARGAS - Arabian Geophysical & Surveying Co.",
      role: "Procurement Officer",
      period: "October 2019 - December 2020",
      duration: "1 year 3 months",
      location: "Al-Khobar Governorate, Saudi Arabia",
      responsibilities: [
        "Strategic Sourcing based on value creation, cost management, business impact",
        "Supporting projects startups in requirements planning, coordinating across multiple functions",
        "Negotiations Scenario and Cost recommendation to ARGAS Management",
        "Cost Reduction initiatives",
        "Business meeting with suppliers, operations department and all other supporting departments",
        "Managing ARGAS importation through SASO-SABER system",
        "Communicate with users and department Managers on timely deliveries",
        "Performing procurement functions on SAP system",
        "Building and updating training and induction programs for newly joined procurement employees",
      ],
    },
    {
      company: "ARGAS - Arabian Geophysical & Surveying Co.",
      role: "Procurement Officer (COOP)",
      period: "June 2018 - December 2018",
      duration: "7 months",
      location: "Al-Khobar, Eastern Region, Saudi Arabia",
      responsibilities: [
        "Performing procurement functions on SAP system",
        "Building a database for continuous vendor assessment through analytical data and subjective judgment",
        "Using DMAIC approach for procurement process flow project to eliminate non-value adding steps",
      ],
    },
  ];

  const certifications = [
    "Lean Six Sigma Green Belt",
    "CTL.SC0x Supply Chain Analytics",
    "Effective Planning & Organizing to Achieve Individual and Organizational Goals",
    "Introduction to Marketing (for Engineers & Scientists)",
    "CTL.SC1x: Supply Chain Fundamentals",
  ];

  const skills = [
    "Supply Chain Management",
    "Strategic Sourcing",
    "Negotiation",
    "SAP",
    "Procurement",
    "Cost Management",
    "Vendor Management",
    "Process Optimization",
  ];

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-gray-900">
              <Image
                src="/profile.jpeg"
                alt="Profile"
                className="w-10 h-10 rounded-full"
                width={40}
                height={40}
              />
            </div>
            <div className="hidden md:flex items-center gap-8">
              {["about", "experience", "education", "skills"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors capitalize ${
                    activeSection === section
                      ? "text-gray-900"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {section}
                </button>
              ))}
              <button className="px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Resume
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text */}
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-gray-600 text-sm font-medium tracking-wide uppercase">
                  Industrial Engineer
                </p>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                  Abdulrahman
                  <br />
                  Alzahrani
                </h1>
              </div>

              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Hard-working passionate Industrial Engineer dedicated towards
                the vast world of Supply Chain and its applications in all
                industry sectors. I thrive on fostering and improving these
                applications to ultimately fulfill and satisfy customers
                requirements at lowest possible total cost.
              </p>

              <div className="flex items-center gap-4 pt-4">
                <Link
                  href="tel:966570063550"
                  className="px-6 py-3 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-all hover:shadow-lg"
                >
                  Get In Touch
                </Link>
                <Link
                  href="https://www.linkedin.com/in/abdulrahmanalzahrani-746b8815a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-gray-900 text-gray-900 font-medium rounded-full hover:bg-gray-900 hover:text-white transition-all"
                >
                  View LinkedIn
                </Link>
              </div>

              <div className="flex flex-col gap-3 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+966 570 063 550</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">An Nur, Dammam, Saudi Arabia</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Linkedin className="w-4 h-4" />
                  <span className="text-sm">
                    linkedin.com/in/abdulrahmanalzahrani
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="flex justify-center md:justify-end">
              <div className="relative">
                <div className="w-72 h-72 md:w-96 md:h-96 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-2xl">
                  <Image
                    src="/profile.jpeg"
                    alt="Profile Picture"
                    width={300}
                    height={300}
                    className="rounded-2xl object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gray-900 rounded-2xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wide mb-2">
              Career Path
            </p>
            <h2 className="text-4xl font-bold text-gray-900">
              Professional Experience
            </h2>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-gray-700 font-medium mb-2">
                      {exp.company}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                      <span>|</span>
                      <span>{exp.period}</span>
                      <span>|</span>
                      <span className="font-medium">{exp.duration}</span>
                    </div>
                  </div>

                  {exp.responsibilities.length > 0 && (
                    <button
                      onClick={() =>
                        setExpandedExperience(
                          expandedExperience === index ? null : index,
                        )
                      }
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
                    >
                      {expandedExperience === index ? (
                        <>
                          <span>Hide Details</span>
                          <ChevronUp className="w-5 h-5" />
                        </>
                      ) : (
                        <>
                          <span>View Details</span>
                          <ChevronDown className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  )}
                </div>

                {exp.responsibilities.length > 0 &&
                  expandedExperience === index && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-900 mb-4">
                        Key Responsibilities:
                      </h4>
                      <ul className="grid md:grid-cols-2 gap-3">
                        {exp.responsibilities.map((resp, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-gray-700"
                          >
                            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full mt-2 flex-shrink-0"></span>
                            <span className="text-sm">{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wide mb-2">
              Academic Background
            </p>
            <h2 className="text-4xl font-bold text-gray-900">Education</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 border border-gray-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                MicroMasters Program
              </h3>
              <p className="text-gray-700 font-medium mb-4">
                Logistics, Materials, and Supply Chain Management
              </p>
              <p className="text-sm text-gray-600 mb-2">MITx on edX</p>
              <p className="text-sm text-gray-500">July 2019 - November 2020</p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 border border-gray-200 hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Bachelor&lsquo;s Degree
              </h3>
              <p className="text-gray-700 font-medium mb-4">
                Industrial Engineering
              </p>
              <p className="text-sm text-gray-600 mb-2">
                King Fahd University of Petroleum & Minerals (KFUPM)
              </p>
              <p className="text-sm text-gray-500">2013 - 2019</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Certifications Section */}
      <section id="skills" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Skills */}
            <div>
              <div className="mb-8">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide mb-2">
                  Expertise
                </p>
                <h2 className="text-3xl font-bold text-gray-900">Skills</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-5 py-2.5 bg-white text-gray-900 rounded-full text-sm font-medium border border-gray-200 hover:border-gray-900 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="mb-8">
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide mb-2">
                  Credentials
                </p>
                <h2 className="text-3xl font-bold text-gray-900">
                  Certifications
                </h2>
              </div>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 bg-white rounded-lg p-4 border border-gray-200"
                  >
                    <Award className="w-5 h-5 text-gray-900 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-900 font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-gray-900 font-bold text-lg mb-1">
                Abdulrahman Alzahrani
              </p>
              <p className="text-gray-600 text-sm">
                Industrial Engineer | Supply Chain Professional
              </p>
            </div>
            <div className="flex items-center gap-6">
              <Link
                href="tel:966570063550"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Phone className="w-5 h-5" />
              </Link>
              <Link
                href="mailto:contact@example.com"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/abdulrahmanalzahrani-746b8815a"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-gray-500">
            © 2026 Abdulrahman Alzahrani. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
