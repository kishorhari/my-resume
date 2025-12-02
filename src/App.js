// FULL FROM-SCRATCH REACT + TAILWIND DARK PORTFOLIO
// Save this as src/App.js
// Tailwind must already be installed and configured.

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-40 bg-gray-900/80 backdrop-blur border-b border-gray-800">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="font-bold text-lg tracking-wide">Hari Kishor Kumar</h1>
          <div className="hidden sm:flex gap-6 text-sm">
            <a href="#home" className="hover:text-indigo-400">Home</a>
            <a href="#about" className="hover:text-indigo-400">About</a>
            <a href="#experience" className="hover:text-indigo-400">Experience</a>
            <a href="#projects" className="hover:text-indigo-400">Projects</a>
            <a href="#skills" className="hover:text-indigo-400">Skills</a>
            <a href="#contact" className="hover:text-indigo-400">Contact</a>
          </div>
        </nav>
      </header>

      <main className="pt-24">
        {/* HERO SECTION */}
        <section id="home" className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-5xl font-extrabold leading-tight">
            Hari Kishor Kumar
          </h2>
          <p className="mt-2 text-gray-400">Senior Software Developer (Python • FastAPI • ERPNext Specialist)</p>
          <p className="mt-4 text-gray-300 text-lg max-w-6xl text-justify">
            Seasoned senior software developer and technical lead with over 7+ years of hands-on experience in backend development, ERP customizations, and API-driven architectures. Specialized in delivering complex
            solutions using Python, FastAPI, Frappe/ERPNext, and modern RESTful integrations. Strong expertise
            in designing scalable back-end systems with Python (async programming, ORM best practices), building
            high-performance microservices with FastAPI, and optimizing relational databases with MariaDB (query
            tuning, indexing, replication). Led multiple end-to-end implementations and development. Strong command
            of system design, team mentoring, code reviews, and cross-functional collaboration.
          </p>

          <div className="mt-6 text-sm text-gray-400">
            Noida • +91-9693942369 • harikishorsingh060@gmail.com
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="mailto:harikishorsingh060@gmail.com" className="px-5 py-3 rounded-md bg-indigo-600 hover:bg-indigo-500 text-sm font-medium">Contact Me</a>
            <a href="/hari_updated_resume.pdf" download className="px-5 py-3 rounded-md border border-gray-700 text-sm">Download Resume</a>
            <a href="https://linkedin.com/in/hari-kishor-kumar" className="px-5 py-3 rounded-md border border-gray-700 text-sm">LinkedIn</a>
            <a href="https://github.com/kishorhari" className="px-5 py-3 rounded-md border border-gray-700 text-sm">GitHub</a>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-800 text-justify">
          <h3 className="text-3xl font-semibold">Professional Summary</h3>
          <p className="mt-4 text-gray-300 text-lg max-w-6xl text-justify">
            Experienced software engineer with strong expertise in ERPNext/Frappe development, 
            RESTful API architecture, and scalable backend systems using Python and FastAPI. 
            Highly skilled in MariaDB schema design, query tuning, indexing, and performance optimization. 
            Complemented by intermediate proficiency in React and Tailwind CSS to deliver modern, 
            responsive UI experiences for integrated applications.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-800">
          <h3 className="text-3xl font-semibold">Experience</h3>
          <div className="mt-8 space-y-8">
            <div className="p-6 rounded-xl bg-gray-800 border border-gray-700">
              <h4 className="text-xl font-semibold">Senior Developer Product and Tech — Aksum Trademart Pvt. Ltd</h4>
              <p className="text-gray-400 text-sm">Jan 2024 – Present</p>
              <ul className="mt-4 list-disc list-inside space-y-2 text-gray-300 text-sm">
                <li>Designed and developed a complete custom ERP system tailored to the company’s operational workflows.</li>
                <li>Built a robust Discounting Engine to automate price calculations based on multi-tier rules.</li>
                <li>Developed a rule-based Decision Engine to streamline business approval logic and financial flows. Integrated third-party GSP APIs for seamless e-Invoicing.</li>
                <li>Created and deployed RESTful APIs to connect ERP with the company’s web portal and mobile app.</li>
                <li>Integrated Yellow.ai WhatsApp bot, developed APIs, and enabled advanced bot options via custom logic.</li>
                <li>Led the CI/CD pipeline setup, including GitHub Actions and auto-deployment scripts.</li>
                <li>Handled AWS cloud: EC2, S3, RDS, Route53.</li>
                <li>Deployed the official website using AWS Amplify with GitHub-based deployment pipeline.</li>
                <li>Provided technical leadership, code reviews, and mentoring for the development team.</li>
                <li>Optimized backend performance using Python (async programming, ORM best practices), achieving
significant reductions in API response times.</li>
                <li>Implemented scalable microservices using FastAPI for high-performance, production-grade REST APIs,
handling concurrent requests efficiently.</li>
                <li>Designed and tuned complex MariaDB queries and indexing strategies to improve ERP transaction
throughput and reporting speed.</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-gray-800 border border-gray-700">
              <h4 className="text-xl font-semibold">Freelance — Red-Road Healthcare, Cyfuture, WAPCOS</h4>
              <p className="text-gray-400 text-sm">Jun 2023 – Dec 2023</p>
              <ul className="mt-4 list-disc list-inside space-y-2 text-gray-300 text-sm">
                <li>Developed and customized the Healthcare Module to streamline patient management, appointment workflows, and clinical records.</li>
                <li>Delivered full-scale ERP implementation for WAPCOS Ltd., including HR, CRM, Projects, and Accounting modules.</li>
                <li>Designed and built RESTful APIs for integrating ERP with third-party platforms and mobile/web applications.</li>
                <li>Integrated biometric systems for attendance tracking and access control within the ERP environment.</li>
                <li>Integrated external APIs including SMS gateways, payment gateways, and government compliance services.</li>
                <li>Deployed ERP solutions on AWS infrastructure ensuring secure, scalable, and reliable environments.</li>
                <li>Developed and implemented a custom Education Module with real-time use cases.</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-gray-800 border border-gray-700">
              <h4 className="text-xl font-semibold">Senior Digital Engineer — Rapidqube Digital Solution</h4>
              <p className="text-gray-400 text-sm">Sept 2022 – June 2023</p>
              <ul className="mt-4 list-disc list-inside space-y-2 text-gray-300 text-sm">
                <li>Designed and architected the complete ERPNext implementation structure from scratch for various clients.</li>
                <li>Introduced and implemented Git workflows and CI/CD automation pipelines to streamline development and deployment.</li>
                <li>Managed ERPNext setup, ongoing maintenance, upgrades, and complete data migration projects.</li>
                <li>Led and mentored a cross-functional team across multiple ERPNext/Frappe implementations.</li>
                <li>Managed Git repositories using Azure DevOps, including branching strategies and release pipelines.</li>
                <li>Built and managed custom Frappe apps with fixtures, patches, and version-controlled deployments.</li>
                <li>Developed REST APIs for mobile/web integration and internal system communication.</li>
                <li>Set up product demos and participated in presales activities that led to lead qualification and conversion.</li>
                <li>Developed dynamic reports and dashboards tailored to specific business KPIs.</li>
                <li>Integrated biometric systems for attendance tracking and real-time employee validation.</li>
                <li>Designed and implemented a CRM solution for a health insurance broker platform, including:
                  <ul>
                    <li>Multi-party negotiation engine between insurance aggregators and policy holders.</li>
                    <li>Custom CRM workflows for lead tracking, proposal negotiation, and policy issuance.</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-gray-800 border border-gray-700">
              <h4 className="text-xl font-semibold">Earlier Roles — TrakIOT</h4>
              <p className="text-gray-400 text-sm">Feb 2022 – July 2022</p>
              <ul className="mt-4 list-disc list-inside space-y-2 text-gray-300 text-sm">
                <li>Developed custom RESTful APIs within the Frappe framework to integrate ERP modules with external systems.</li>
                <li>Managed development lifecycle using Git, including branching, code reviews, and pull request workflows.</li>
                <li>Contributed to Broker Product Development using ERPNext and Frappe, building workflows and data models for brokerage management, commission tracking</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-gray-800 border border-gray-700">
              <h4 className="text-xl font-semibold">CapitalVia Global Research Limited</h4>
              <p className="text-gray-400 text-sm">Jan 2018 – Jan 2022</p>
              <ul className="mt-4 list-disc list-inside space-y-2 text-gray-300 text-sm">
                <li>Worked as a dedicated ERPNext Developer, responsible for delivering full-cycle module development and
customization using the Frappe framework.</li>
                <li>Successfully implemented an integrated CRM + Helpdesk system to streamline customer ticket management, lead handling, and communication tracking.</li>
                <li>Delivered full HR module enhancements, including onboarding automation, attendance sync, leave management, and salary structure logic.</li>
                <li>Actively developed and tested a KRA (Key Result Area) automation system to link employee performance
metrics with review cycles.</li>
                <li>Designed and developed a Research Management System to track R&D project lifecycles, researcher roles,
budgets, and documentation workflows.</li>
                <li>Built a Customer Journey tracking system, visualizing stages from lead capture to onboarding, and
automating communication milestones.</li>
                <li>Extensively worked on core Frappe features, including custom Doctypes, server/client scripts, Jinja templates, Print Formats, and Report Builders.</li>
                <li>Leveraged frontend technologies like JavaScript, jQuery, HTML, CSS, and backend stack including Python,
Frappe, MySQL.</li>
                <li>Gained functional and technical exposure through training in ERPNext, DOMO (BI tool), and Integromat
(now Make.com) for workflow automations and analytics integrations.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-800">
          <h3 className="text-3xl font-semibold">Projects</h3>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            {/* CRM Helpdesk */}
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700">
              <h4 className="font-semibold">CRM Helpdesk Customization & Implementation</h4>
              <p className="text-gray-400 text-sm mt-2">
                Customized and implemented a CRM Helpdesk system in ERPNext with SLA tracking,
                automated ticket routing, priority-based assignment, and email parsing.
              </p>
              <p className="text-gray-500 text-xs mt-3">Tools: Python, Frappe, Jinja, JavaScript, MySQL</p>
            </div>

            {/* Lead Routing */}
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700">
              <h4 className="font-semibold">Lead Routing & Assignment Engine</h4>
              <p className="text-gray-400 text-sm mt-2">
                Developed dynamic lead routing using Python and Frappe scheduler. Implemented
                auto-assignment rules and round-robin distribution across sales teams.
              </p>
              <p className="text-gray-500 text-xs mt-3">Tools: Python, Frappe Scheduler, JavaScript</p>
            </div>

            {/* Multi Platform Lead Insertion */}
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700">
              <h4 className="font-semibold">Multi-Platform Lead Insertion</h4>
              <p className="text-gray-400 text-sm mt-2">
                Integrated lead capture from landing pages, social media forms, and APIs into CRM
                through custom Frappe REST endpoints and webhook handlers.
              </p>
              <p className="text-gray-500 text-xs mt-3">Tools: Frappe REST API, Python, Webhooks</p>
            </div>

            {/* RMS */}
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700">
              <h4 className="font-semibold">Research Management System</h4>
              <p className="text-gray-400 text-sm mt-2">
                Built an internal RMS for stock market analysts to create message signals and trigger
                bulk SMS/email alerts. Added real-time decision support for trade calls.
              </p>
              <p className="text-gray-500 text-xs mt-3">Tools: Python, Frappe, Custom DocTypes, Email/SMS Integration</p>
            </div>

            {/* Discounting Engine */}
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700">
              <h4 className="font-semibold">Discounting Engine</h4>
              <p className="text-gray-400 text-sm mt-2">
                Developed a configurable multi-tier discount engine evaluating customer category,
                order value, and rule priority to apply real-time discounts in ERPNext.
              </p>
              <p className="text-gray-500 text-xs mt-3">Tools: Python, Frappe, JavaScript</p>
            </div>

            {/* Decision Engine */}
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700">
              <h4 className="font-semibold">Decision Engine (SCORM + Financial Scoring)</h4>
              <p className="text-gray-400 text-sm mt-2">
                Integrated SCORM-based quiz scoring with ERPNext to compute financial KPI scores
                and trigger workflow actions or approval chains automatically.
              </p>
              <p className="text-gray-500 text-xs mt-3">Tools: SCORM, Python, ERPNext, Frappe</p>
            </div>

            {/* Aksum Web & Mobile API */}
            <div className="p-6 bg-gray-800 rounded-xl border border-gray-700">
              <h4 className="font-semibold">Aksum Web Portal & Mobile App Integration</h4>
              <p className="text-gray-400 text-sm mt-2">
                Designed and implemented REST APIs enabling seamless communication between ERPNext
                and Aksum’s React-based web portal and Flutter mobile apps.
              </p>
              <p className="text-gray-500 text-xs mt-3">Tools: Python, ERPNext, React, Flutter, REST APIs</p>
            </div>

          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-800">
          <h3 className="text-3xl font-semibold">Technologies & Skills</h3>

          <div className="grid md:grid-cols-3 gap-6 mt-8">

            {/* Languages */}
            <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
              <h4 className="font-medium">Programming Languages</h4>
              <p className="text-gray-400 text-sm mt-2">
                Python, JavaScript, SQL
              </p>
            </div>

            {/* Backend & Frameworks */}
            <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
              <h4 className="font-medium">Backend & Frameworks</h4>
              <p className="text-gray-400 text-sm mt-2">
                FastAPI, Frappe Framework, ERPNext, REST APIs, Microservices
              </p>
            </div>

            {/* Databases */}
            <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
              <h4 className="font-medium">Databases</h4>
              <p className="text-gray-400 text-sm mt-2">
                MariaDB, MySQL, Microsoft SQL Server, Query Optimization, Indexing
              </p>
            </div>

            {/* Frontend */}
            <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
              <h4 className="font-medium">Frontend</h4>
              <p className="text-gray-400 text-sm mt-2">
                React (Intermediate), Tailwind CSS, HTML, CSS, jQuery
              </p>
            </div>

            {/* Cloud & DevOps */}
            <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
              <h4 className="font-medium">Cloud & DevOps</h4>
              <p className="text-gray-400 text-sm mt-2">
                AWS (EC2, S3, RDS, Route53), Docker, CI/CD (GitHub Actions), Linux
              </p>
            </div>

            {/* Tools & Platforms */}
            <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
              <h4 className="font-medium">Tools & Platforms</h4>
              <p className="text-gray-400 text-sm mt-2">
                VSCode, GitHub, Yellow.ai, Postman, Curl, Browser DevTools
              </p>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-800">
          <h3 className="text-3xl font-semibold">Contact</h3>

          <p className="mt-4 text-gray-300">Let's connect — email or message me anytime.</p>

          <div className="mt-6 flex gap-4">
            <a href="mailto:harikishorsingh060@gmail.com" className="px-5 py-3 bg-indigo-600 rounded-md text-sm">
              Email
            </a>

            <a href="https://linkedin.com/in/hari-kishor-kumar" 
              className="px-5 py-3 border border-gray-700 rounded-md text-sm">
              LinkedIn
            </a>

            <a href="https://github.com/kishorhari" 
              className="px-5 py-3 border border-gray-700 rounded-md text-sm">
              GitHub
            </a>
          </div>
        </section>

        </main>  {/* closes <main> */}

        <footer className="py-6 text-center text-xs text-gray-500 border-t border-gray-800 mt-12">
          © {new Date().getFullYear()} Hari Kishor Kumar. Built with React & Tailwind.
        </footer>
    </div>
  );
}

export default App;