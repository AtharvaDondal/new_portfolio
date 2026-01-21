"use client"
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
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Portfolio = () => {
  const [expandedExperience, setExpandedExperience] = useState<number | null>(
    0,
  );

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
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header/Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-40 h-40 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30 flex items-center justify-center text-6xl font-bold shadow-2xl">
              <Image
                src="/profile.jpeg"
                alt="Profile Picture"
                width={150}
                height={150}
                className="rounded-full"
              />
            </div>

            {/* Header Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-3">
                Abdulrahman Alzahrani
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-4">
                Industrial Engineer | Supply Chain Professional
              </p>
              <p className="text-blue-50 mb-6 max-w-3xl leading-relaxed">
                Hard-working passionate Industrial Engineer dedicated towards
                the vast world of Supply Chain and its applications in all
                industry sectors. I thrive on fostering and improving these
                applications to ultimately fulfill and satisfy customers
                requirements at lowest possible total cost.
              </p>

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
                <Link
                  href="tel:966570063550"
                  className="flex items-center gap-2 hover:text-blue-200 transition"
                >
                  <Phone className="w-4 h-4" />
                  <span>+966 570 063 550</span>
                </Link>
                <Link
                  href="https://www.linkedin.com/in/abdulrahmanalzahrani-746b8815a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-blue-200 transition"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn Profile</span>
                </Link>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Dammam, Saudi Arabia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-6">
            {/* Skills Card */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-bold text-gray-800">Top Skills</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications Card */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-green-600" />
                <h2 className="text-xl font-bold text-gray-800">
                  Certifications
                </h2>
              </div>
              <ul className="space-y-3">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-purple-600" />
                <h2 className="text-xl font-bold text-gray-800">Education</h2>
              </div>
              <div className="space-y-4">
                <div className="border-l-2 border-purple-200 pl-4">
                  <h3 className="font-semibold text-gray-800">MicroMasters</h3>
                  <p className="text-sm text-gray-600">
                    Logistics, Materials, and Supply Chain Management
                  </p>
                  <p className="text-xs text-gray-500 mt-1">MITx on edX</p>
                  <p className="text-xs text-gray-400">
                    July 2019 - November 2020
                  </p>
                </div>
                <div className="border-l-2 border-purple-200 pl-4">
                  <h3 className="font-semibold text-gray-800">
                    Bachelor&apos;s Degree
                  </h3>
                  <p className="text-sm text-gray-600">
                    Industrial Engineering
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    King Fahd University of Petroleum & Minerals
                  </p>
                  <p className="text-xs text-gray-400">2013 - 2019</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Experience */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-2 mb-6">
                <Briefcase className="w-5 h-5 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-800">
                  Professional Experience
                </h2>
              </div>

              <div className="space-y-4">
                {experiences.map((exp, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-blue-500 pl-6 pb-6 relative"
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-white"></div>

                    <div className="bg-gray-50 rounded-lg p-5 hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800">
                            {exp.role}
                          </h3>
                          <p className="text-blue-600 font-medium">
                            {exp.company}
                          </p>
                        </div>
                        {exp.responsibilities.length > 0 && (
                          <button
                            onClick={() =>
                              setExpandedExperience(
                                expandedExperience === index ? null : index,
                              )
                            }
                            className="text-blue-600 hover:text-blue-800 transition p-2"
                          >
                            {expandedExperience === index ? (
                              <ChevronUp className="w-5 h-5" />
                            ) : (
                              <ChevronDown className="w-5 h-5" />
                            )}
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                        <span>•</span>
                        <span>{exp.period}</span>
                        <span>•</span>
                        <span className="text-gray-500">{exp.duration}</span>
                      </div>

                      {exp.responsibilities.length > 0 &&
                        expandedExperience === index && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <h4 className="font-semibold text-gray-700 mb-3">
                              Key Responsibilities:
                            </h4>
                            <ul className="space-y-2">
                              {exp.responsibilities.map((resp, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-sm text-gray-700"
                                >
                                  <span className="text-blue-500 mt-1">▸</span>
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-300">
            © 2026 Abdulrahman Alzahrani. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Industrial Engineer | Supply Chain Professional
          </p>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
