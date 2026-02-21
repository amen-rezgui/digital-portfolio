export const resumeData = {
  personal: {
    name: "Amen REZGUI",
    title: "OT / IIoT Engineer",
    subtitle: "IT/OT Convergence & Industrial Systems Integration",
    email: "mech4trom4ker@gmail.com",
    linkedin: "linkedin.com/in/amen-allah-rezgui",
    github: "github.com/mech4trom4ker",
    portfolioUrl: "https://yourportfolio.com",
    summary: "Specialized in industrial digitalization through HMI/SCADA development, protocol integration (OPC UA, MQTT, Modbus), legacy equipment retrofit, and data standardization for manufacturing traceability and quality control."
  },
  
  expertise: [
    {
      category: "HMI/SCADA Development",
      skills: ["Operator assistance interfaces", "Machine-level supervision", "OEE monitoring systems"]
    },
    {
      category: "Industrial Protocols",
      skills: ["OPC UA (Client/Server)", "MQTT / Sparkplug B", "Modbus TCP/IP & RS485", "IIoT Gateway integration", "Protocol standardization"]
    },
    {
      category: "Data & Traceability",
      skills: ["JSON-based data standards", "WinCC Unified libraries", "Product/process traceability", "Quality control systems (LIMS)"]
    },
    {
      category: "Retrofit & Integration",
      skills: ["Legacy equipment modernization", "Hardware retrofit solutions", "Non-communicating machine instrumentation", "Cloud/edge data pipelines (AWS)"]
    }
  ],

  professionalProjects: [
    {
      title: "Spot Welding HMI System",
      status: "Deployed",
      visible: true,
      year: "2024-2025",
      company: "Safran Electrical & Power",
      situation: "Special qualified welding processes required continuous monitoring and audit compliance without existing digital supervision.",
      task: "Deploy HMI system at machine level to assist operators and ensure process traceability.",
      action: "Led technical development with RS485 and Modbus TCP/IP integration. Collaborated with equipment supplier for hardware retrofit. Developed initial solution in LabVIEW, then coordinated migration to ThingWorx/KepServerEX with MCS team.",
      result: "Enabled real-time monitoring of special qualified processes and full compliance with audit requirements.",
      technologies: ["LabVIEW", "ThingWorx", "KepServerEX", "Modbus TCP/IP", "RS485", "HMI"]
    },
    {
      title: "OEE Monitoring Platform",
      status: "Deployed",
      visible: true,
      year: "2024-2025",
      company: "Safran Electrical & Power",
      situation: "Limited production visibility across 20+ machines with mix of connected and non-connected equipment.",
      task: "Implement OEE monitoring platform supporting both manual input and automatic data collection.",
      action: "Designed hybrid architecture and implemented IIoT gateway integration for non-communicating machines using MQTT/OPC UA. Coordinated with MCS team for ThingWorx migration.",
      result: "Improved production visibility and enabled data-driven decision making for 20+ machines.",
      technologies: ["MQTT", "OPC UA", "IIoT Gateway", "OEE", "Docker", "Linux", "React"]
    },    
    {
      title: "Laboratory Quality Control",
      status: "In Progress",
      visible: true,
      year: "2025-2026",
      company: "Safran Electrical & Power",
      situation: "Manual quality control process for 50+ electroplating baths with no digital continuity or SPC analysis.",
      task: "Develop LIMS connected to laboratory titrator for automated quality control and digital continuity.",
      action: "Reverse-engineered vendor MSSQL database and developed full-stack application with AWS ETL pipeline. Implemented SPC charts visualization and titration curves with S3 archiving.",
      result: "Digitized quality control process and reduced manual data entry for 50+ baths.",
      technologies: ["React", "Express", "PostgreSQL", "AWS", "S3", "MSSQL", "ETL", "SPC", "Docker", "Linux"]
    },
    {
      title: "Standards Implementation",
      status: "In Progress",
      visible: true,
      year: "2026",
      company: "Safran Electrical & Power",
      situation: "Multiple suppliers with different data formats and lack of standardized data models created integration challenges and quality compliance risks.",
      task: "Implement industrial standards for product/process traceability and OPC UA data exchange to ensure consistency across all site machines.",
      action: "Participated in standards implementation for quality audit trail use cases with long-term archiving. Developed WinCC Unified library ready for integrator import. Created generic OPC UA Companion Specification for on-site machines on SiOME platform. Collaborated with IT department for cybersecurity best practices and integrator validation.",
      result: "Simplified supplier integration process, accelerated machine integration timeline, and ensured long-term quality compliance and data model consistency across the site.",
      technologies: ["WinCC Unified", "OPC UA", "SiOME", "JSON Schema", "ISA-95", "Information Modeling", "Cybersecurity", "JavaScript", "Python"]
    }
  ],

  skills: {
    "Applications Development": { level: 80, items: ["JavaScript/Node.js", ".NET"] },
    "Databases & Storage": { level: 85, items: ["MSSQL", "PostgreSQL", "MongoDB", "AWS S3", "InfluxDB"] },
    "Cloud & DevOps": { level: 75, items: ["AWS (Lambda, S3, IoT)", "Docker", "Linux", "Git"] },
    "Industrial Platforms": { level: 90, items: ["WinCC Unified", "ThingWorx", "KepServerEX", "SiOME", "Node-RED", "Unified Namespace"] },
    "Industrial Protocols": { level: 95, items: ["OPC UA", "MQTT", "Modbus(RTU & TCP)", "UART(RS232/485)"] },
    "Data & Integration": { level: 85, items: ["JSON Schema", "REST API", "ETL", "ISA-95", "Cybersecurity", "Python"] },
    "OT Cybersecurity": { level: 85, items: ["OPC UA Security", "Network Segmentation","Secure Data Exchange", "Authentication & Authorization"] }
  },

  education: [
    {
      degree: "Master's Degree",
      field: "IoT & Cybersecurity",
      institution: "ESILV - Ecole Supérieure d'Ingénieurs Léonard de Vinci",
      year: "2024"
    }
  ],

  personalContributions: [
    {
      title: "AI Sign Language Interpreter",
      status: "In Progress",
      visible: true,
      year: "2022-Present",
      company: "Personal Project",
      situation: "Deaf and hard-of-hearing individuals face communication barriers in daily interactions, with limited real-time translation tools available.",
      task: "Develop an embedded AI system on RP2040 microcontroller to interpret sign language gestures and translate them in real-time.",
      action: "Designing and implementing machine learning model for gesture recognition on resource-constrained hardware. Developing sensor integration for motion capture and real-time processing pipeline. Planning next phase to support tactile sign language interpretation for deaf-blind communication.",
      result: "Creating an accessible, low-cost solution to assist deaf and deaf-blind individuals in communicating with others, with potential for widespread adoption.",
      technologies: ["RP2040", "TensorFlow Lite", "Python", "C/C++", "Machine Learning", "Embedded AI", "Sensor Integration"],
      award: "National Innovation Competition Laureate - Tunisia 2022"
    },
    {
      title: "Robotics Competitions",
      status: "Deployed",
      visible: true,
      year: "2021-2022",
      company: "University Projects",
      situation: "Participation in multiple robotics competitions required diverse autonomous and remote-controlled robots with advanced embedded systems.",
      task: "Lead team and develop embedded systems for various competitive robots including line-following, combat, and soccer robots.",
      action: "Served as team leader coordinating project execution across multiple competitions. Developed embedded systems including PID control algorithms for line-following robots, wireless communication and motor control for combat robots, and real-time coordination systems for soccer robots. Collaborated with mechanical engineer for hardware integration and electronic components assembly.",
      result: "Successfully built and deployed multiple functional robots across different competition categories, demonstrating expertise in embedded systems, control algorithms, robotics, and team leadership.",
      technologies: ["Embedded Systems", "C/C++", "PID Control", "Motor Control", "Wireless Communication", "Real-time Systems", "Electronics", "Robotics", "Sensor Integration"]
    }
  ],

  awards: [
    {
      title: "National Innovation Competition Laureate",
      issuer: "Tunisia",
      year: "2022",
      description: "Recognized among laureates for innovation in sign language interpretation technology"
    }
  ],

  certifications: [
    {
      name: "Connecting Systems and Machines to AWS for Industrial Manufacturing",
      issuer: "Amazon Web Services",
      year: "2025"
    },
    {
      name: "Advanced SQL and Database Design",
      issuer: "Amazon Web Services",
      year: "2025"
    },
    {
      name: "Cybersecurity ISO 27001 & 27005",
      issuer: "Enablers",
      year: "2023"
    },
    {
      name: "GDPR - General Data Protection Regulation",
      issuer: "Enablers",
      year: "2023"
    }
  ]
}
