import React from 'react';
import { Link } from 'react-router-dom';

export default function OurServices() {
  return (
    <>
      <section className="bg-primary-light text-primary-text py-20 lg:py-28 relative overflow-hidden">
<div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
<div className="absolute -right-20 -top-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
<div className="absolute -left-20 top-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">Our Services</h1>
<p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Expert IT solutions tailored for your enterprise. We bridge the gap between complex technology and tangible business results.
        </p>
</div>
</section>
<section className="py-16 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark">
<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
<span className="inline-block px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-full text-sm font-semibold mb-4 tracking-wide uppercase">Why Choose Us</span>
<h2 className="text-3xl font-semibold text-primary-text dark:text-white mb-6">Built on Expertise</h2>
<p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            We are <strong className="text-primary-text dark:text-white font-bold">60+ professionals</strong> — software engineers, program and project managers, business analysts, designers, and quality analysts with more than <strong className="text-primary-text dark:text-white font-bold">15 years of experience</strong> in delivering superior services and products. We align strategy to implementation and apply the right mix of technology to add value to our clients. We provide the required visibility, planning, and agility for accelerating transformation.
        </p>
</div>
</section>
<section className="py-20 bg-background-light dark:bg-background-dark">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-16">
<h2 className="text-3xl font-bold text-primary-text dark:text-white">Core Capabilities</h2>
<div className="w-20 h-1 bg-accent-blue mx-auto mt-4 rounded-full"></div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* ITIL Training - Newly Integrated as a Block (Moved to First) */}
        <div className="bg-white dark:bg-background-dark p-8 rounded-lg card-hover group cursor-pointer flex flex-col border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 h-full relative overflow-hidden">
          <div className="absolute top-0 right-0">
            <span className="bg-accent-blue text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-tight">New Service</span>
          </div>
          <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-white transition-colors text-accent-blue group-hover:text-[#0d2248]">
            <span className="material-icons-outlined text-3xl">menu_book</span>
          </div>
          <h3 className="text-xl font-bold text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors">ITIL Training</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed group-hover:text-blue-100 transition-colors">
            Comprehensive training for ITIL (Information Technology Infrastructure Library) with flexible learning models.
          </p>
          <div className="flex flex-col gap-3 border-t border-border-light dark:border-border-dark pt-6 group-hover:border-white/20 transition-colors">
            <Link to="/itil-overview" className="text-accent-blue hover:underline text-sm font-semibold flex items-center group-hover:text-white">
              ITIL Overview <span className="material-icons-outlined text-sm ml-1">arrow_forward</span>
            </Link>
            <Link to="/itil-certification" className="text-accent-blue hover:underline text-sm font-semibold flex items-center group-hover:text-white">
              Certification Path <span className="material-icons-outlined text-sm ml-1">arrow_forward</span>
            </Link>
            <Link to="/itil-foundation" className="text-accent-blue hover:underline text-sm font-semibold flex items-center group-hover:text-white">
              ITIL Foundation <span className="material-icons-outlined text-sm ml-1">arrow_forward</span>
            </Link>
          </div>
        </div>

        {/*  Software Application Services  */}
        <div className="bg-white dark:bg-background-dark p-8 rounded-lg card-hover group cursor-pointer flex flex-col border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 h-full">
          <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-white transition-colors text-accent-blue group-hover:text-[#0d2248]">
            <span className="material-icons-outlined text-3xl">code</span>
          </div>
          <h3 className="text-xl font-bold text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors">Software Application Services</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed group-hover:text-blue-100 transition-colors">
            We develop custom applications that fulfill your business requirements using existing and emerging technologies.
          </p>
          <ul className="space-y-2 border-t border-border-light dark:border-border-dark pt-6 group-hover:border-white/20 transition-colors">
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Custom Application Development
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Emerging Technology Integration
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Scalable Enterprise Solutions
            </li>
          </ul>
        </div>

        {/*  Business Consulting / Advisory  */}
        <div className="bg-white dark:bg-background-dark p-8 rounded-lg card-hover group cursor-pointer flex flex-col border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 h-full">
          <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-white transition-colors text-accent-blue group-hover:text-[#0d2248]">
            <span className="material-icons-outlined text-3xl">business_center</span>
          </div>
          <h3 className="text-xl font-bold text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors">Business Consulting / Advisory</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed group-hover:text-blue-100 transition-colors">
            Radical transparency in communication and decision-making processes to transform your business.
          </p>
          <ul className="space-y-2 border-t border-border-light dark:border-border-dark pt-6 group-hover:border-white/20 transition-colors">
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Radical Transparency & Clarity
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Strategic Decision-Making
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Change Management
            </li>
          </ul>
        </div>

        {/*  Digital Transformation  */}
        <div className="bg-white dark:bg-background-dark p-8 rounded-lg card-hover group cursor-pointer flex flex-col border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 h-full">
          <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-white transition-colors text-accent-blue group-hover:text-[#0d2248]">
            <span className="material-icons-outlined text-3xl">transform</span>
          </div>
          <h3 className="text-xl font-bold text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors">Digital Transformation</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed group-hover:text-blue-100 transition-colors">
            Helping you operate stronger today and prepare for tomorrow with innovative digital roadmaps.
          </p>
          <ul className="space-y-2 border-t border-border-light dark:border-border-dark pt-6 group-hover:border-white/20 transition-colors">
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Innovation Agenda & Roadmapping
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Process Modernization
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Future-Ready Program Design
            </li>
          </ul>
        </div>

        {/*  Systems Integration  */}
        <div className="bg-white dark:bg-background-dark p-8 rounded-lg card-hover group cursor-pointer flex flex-col border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 h-full">
          <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-white transition-colors text-accent-blue group-hover:text-[#0d2248]">
            <span className="material-icons-outlined text-3xl">device_hub</span>
          </div>
          <h3 className="text-xl font-bold text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors">Systems Integration</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed group-hover:text-blue-100 transition-colors">
            Analysis, technical and governance expertise throughout the delivery of critical IT programs.
          </p>
          <ul className="space-y-2 border-t border-border-light dark:border-border-dark pt-6 group-hover:border-white/20 transition-colors">
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Critical IT Program Delivery
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Technical & Governance Expertise
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Systems Analysis & Architecture
            </li>
          </ul>
        </div>

        {/*  Quality Assurance  */}
        <div className="bg-white dark:bg-background-dark p-8 rounded-lg card-hover group cursor-pointer flex flex-col border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 h-full">
          <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-white transition-colors text-accent-blue group-hover:text-[#0d2248]">
            <span className="material-icons-outlined text-3xl">verified_user</span>
          </div>
          <h3 className="text-xl font-bold text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors">Quality Assurance</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed group-hover:text-blue-100 transition-colors">
            Engineering-led QA, solutions assessment, and validation to ensure organization-wide quality.
          </p>
          <ul className="space-y-2 border-t border-border-light dark:border-border-dark pt-6 group-hover:border-white/20 transition-colors">
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Engineering-Led QA
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Solutions Assessment & Validation
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Performance & Compliance Testing
            </li>
          </ul>
        </div>

        {/*  Staffing  */}
        <div className="bg-white dark:bg-background-dark p-8 rounded-lg card-hover group cursor-pointer flex flex-col border border-transparent hover:-translate-y-3 hover:shadow-2xl hover:bg-[#0d2248] transition-all duration-300 h-full">
          <div className="w-14 h-14 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-white transition-colors text-accent-blue group-hover:text-[#0d2248]">
            <span className="material-icons-outlined text-3xl">people</span>
          </div>
          <h3 className="text-xl font-bold text-primary-text dark:text-white mb-4 group-hover:text-white transition-colors">Staffing</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed group-hover:text-blue-100 transition-colors">
            We help you hire exceptional talent — individuals or teams — when you need it. We assume end-to-end ownership and accountability throughout the hiring process.
          </p>
          <ul className="space-y-2 border-t border-border-light dark:border-border-dark pt-6 group-hover:border-white/20 transition-colors">
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              Individual & Team Placement
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              End-to-End Talent Ownership
            </li>
            <li className="flex items-start text-sm text-slate-600 dark:text-slate-400 group-hover:text-blue-200 transition-colors">
              <span className="material-icons-outlined text-accent-blue text-sm mr-2 mt-0.5 group-hover:text-white">check_circle</span>
              On-Demand Resource Scaling
            </li>
          </ul>
        </div>



</div>
</div>
</section>



<section className="py-20 bg-surface-light dark:bg-surface-dark border-y border-border-light dark:border-border-dark">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-16">
<h2 className="text-3xl font-bold text-primary-text dark:text-white">Our Project Lifecycle</h2>
<p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                We follow a structured, proven methodology to ensure transparency and success at every stage of engagement.
            </p>
</div>
<div className="relative reveal workflow-container">
<div className="hidden md:block absolute top-[2rem] left-0 w-full h-1 bg-border-light dark:bg-border-dark -translate-y-1/2 rounded-full z-0 overflow-hidden">
    <div className="h-full bg-accent-blue workflow-line-fill rounded-full"></div>
</div>
<div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
<div className="flex flex-col items-center text-center group cursor-default workflow-node">
<div className="w-16 h-16 rounded-full bg-white dark:bg-surface-dark border-2 border-accent-blue text-accent-blue flex items-center justify-center shadow-md mb-6 relative group-hover:bg-accent-blue group-hover:text-white transition-colors duration-300">
<span className="material-icons-outlined text-2xl">lightbulb</span>
<div className="md:hidden absolute -bottom-8 h-8 w-1 bg-accent-blue"></div>
</div>
<h4 className="text-lg font-bold text-primary-text dark:text-white mb-2 group-hover:text-accent-blue transition-colors duration-300">Strategy</h4>
<p className="text-sm text-slate-600 dark:text-slate-400">Requirements gathering and roadmap planning.</p>
</div>
<div className="flex flex-col items-center text-center group cursor-default workflow-node">
<div className="w-16 h-16 rounded-full bg-white dark:bg-surface-dark border-2 border-accent-blue text-accent-blue flex items-center justify-center shadow-md mb-6 relative group-hover:bg-accent-blue group-hover:text-white transition-colors duration-300">
<span className="material-icons-outlined text-2xl">architecture</span>
<div className="md:hidden absolute -bottom-8 h-8 w-1 bg-accent-blue"></div>
</div>
<h4 className="text-lg font-bold text-primary-text dark:text-white mb-2 group-hover:text-accent-blue transition-colors duration-300">Architecture</h4>
<p className="text-sm text-slate-600 dark:text-slate-400">System design and technology selection.</p>
</div>
<div className="flex flex-col items-center text-center group cursor-default workflow-node">
<div className="w-16 h-16 rounded-full bg-white dark:bg-surface-dark border-2 border-accent-blue text-accent-blue flex items-center justify-center shadow-md mb-6 relative group-hover:bg-accent-blue group-hover:text-white transition-colors duration-300">
<span className="material-icons-outlined text-2xl">code_off</span>
<div className="md:hidden absolute -bottom-8 h-8 w-1 bg-accent-blue"></div>
</div>
<h4 className="text-lg font-bold text-primary-text dark:text-white mb-2 group-hover:text-accent-blue transition-colors duration-300">Development</h4>
<p className="text-sm text-slate-600 dark:text-slate-400">Iterative coding and feature implementation.</p>
</div>
<div className="flex flex-col items-center text-center group cursor-default workflow-node">
<div className="w-16 h-16 rounded-full bg-white dark:bg-surface-dark border-2 border-accent-blue text-accent-blue flex items-center justify-center shadow-md mb-6 relative group-hover:bg-accent-blue group-hover:text-white transition-colors duration-300">
<span className="material-icons-outlined text-2xl">bug_report</span>
<div className="md:hidden absolute -bottom-8 h-8 w-1 bg-accent-blue"></div>
</div>
<h4 className="text-lg font-bold text-primary-text dark:text-white mb-2 group-hover:text-accent-blue transition-colors duration-300">QA</h4>
<p className="text-sm text-slate-600 dark:text-slate-400">Rigorous testing and bug resolution.</p>
</div>
<div className="flex flex-col items-center text-center group cursor-default workflow-node">
<div className="w-16 h-16 rounded-full bg-white dark:bg-surface-dark border-2 border-accent-blue text-accent-blue flex items-center justify-center shadow-md mb-6 relative group-hover:bg-accent-blue group-hover:text-white transition-colors duration-300">
<span className="material-icons-outlined text-2xl">rocket_launch</span>
</div>
<h4 className="text-lg font-bold text-primary-text dark:text-white mb-2 group-hover:text-accent-blue transition-colors duration-300">Deployment</h4>
<p className="text-sm text-slate-600 dark:text-slate-400">Go-live support and maintenance.</p>
</div>
</div>
</div>
</div>
</section>
<section className="bg-primary-light text-primary-text py-16">
<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
<h2 className="text-3xl font-bold mb-6">Ready to elevate your IT strategy?</h2>
<p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Connect with our team to discuss your project needs and discover how Peer Consulting Resources can drive your business forward.
        </p>
<div className="flex flex-col sm:flex-row justify-center gap-4">
<button className="premium-cta-button py-3 px-8 rounded-lg font-bold shadow-sm active:scale-95" onClick={() => window.location.href='/contact'}>
                Start a Conversation
            </button>
<button className="bg-transparent border border-white/30 hover:border-white hover:bg-white text-white hover:text-primary-text font-semibold py-3 px-8 rounded-lg transition-colors duration-300" onclick="window.location.href='Blogs.html'">
                View Case Studies
            </button>
</div>
</div>
</section>
    </>
  );
}
