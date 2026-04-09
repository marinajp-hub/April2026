import './styles/main.css'
import './styles/projects.css'
import { initSmoothScroll } from './utils/animations'

interface ProjectFile {
  name: string
  type: 'pdf' | 'xlsx' | 'doc' | 'link' | 'dataset'
  size?: string
  url?: string
}

interface ProjectLink {
  label: string
  url: string
  icon: string
}

interface Student {
  name: string
  major: string
  bio: string
  photo?: string
  linkedin?: string
}

interface Cohort {
  year: string
  students: Student[]
}

interface ProjectPhoto {
  url: string
  caption?: string
}

interface Project {
  title: string
  subtitle: string
  tags: string[]
  tagStyle: string
  heroGradient: string
  heroIcon: string
  status: string
  year: string
  partners: string
  region: string
  overview: [string, string, string]
  outcomes: string[]
  files: ProjectFile[]
  links: ProjectLink[]
  cohorts: Cohort[]
  photos?: ProjectPhoto[]
}

const PROJECTS: Record<string, Project> = {
  garment: {
    title: 'Placeholder',
    subtitle: 'An interactive carbon calculator that helps apparel brands and sourcing teams make climate-conscious decisions—cutting emissions estimation from days to minutes.',
    tags: ['Sustainability', 'Supply Chain', 'Carbon'],
    tagStyle: '',
    heroGradient: '#0B1929',
    heroIcon: '🌿',
    status: 'Active Pilot',
    year: '2024–2025',
    partners: 'Garment Industry Partners, USC Marshall',
    region: 'South & Southeast Asia',
    overview: [
      'The garment and apparel industry is one of the most carbon-intensive sectors globally, yet most mid-sized brands lack the tools to accurately estimate or reduce their Scope 3 emissions. This project develops an interactive carbon calculator tailored to the operational realities of sourcing teams—requiring only readily available procurement data.',
      'Our tool maps emissions across the full supply chain, from raw fiber production through cut-and-sew and logistics to end-market delivery. By benchmarking against verified emissions factors and industry baselines, it surfaces the highest-impact hotspots and generates actionable reduction pathways for sourcing managers.',
      'In active pilots with three sourcing partners, the tool has reduced emissions reporting time from several days to under 30 minutes, and has identified an average 18% reduction opportunity per supply chain through supplier switching and logistics optimization.',
    ],
    outcomes: [
      '3× faster emissions estimation compared to manual methods',
      'Average 18% identified reduction opportunity per supply chain',
      'Piloted with 3 sourcing partners across 2 countries',
      'Compatible with existing ERP and procurement data exports',
    ],
    files: [
      { name: 'Project Proposal (v2).pdf', type: 'pdf', size: '1.2 MB' },
      { name: 'Carbon Calculator Template.xlsx', type: 'xlsx', size: '840 KB' },
      { name: 'Methodology Documentation.pdf', type: 'pdf', size: '2.1 MB' },
      { name: 'Pilot Results Summary.pdf', type: 'pdf', size: '980 KB' },
      { name: 'Emissions Factors Dataset.xlsx', type: 'dataset', size: '3.4 MB' },
    ],
    links: [
      { label: 'Live Calculator Tool', url: '#', icon: '🔗' },
      { label: 'USC Marshall Project Page', url: '#', icon: '🎓' },
      { label: 'Industry Partner Portal', url: '#', icon: '🤝' },
    ],
    cohorts: [
      {
        year: 'Cohort 1 · 2023',
        students: [
          { name: 'Student Name', major: 'Business Administration, Minor in Sustainability', bio: 'Developed the initial emissions factor database and supplier classification framework for the carbon calculator.' },
          { name: 'Student Name', major: 'Environmental Studies, Minor in Data Science', bio: 'Led stakeholder interviews with sourcing managers to define calculator input requirements and UX flow.' },
          { name: 'Student Name', major: 'Industrial Engineering', bio: 'Built the Scope 3 logistics modeling module and validated outputs against third-party benchmarks.' },
          { name: 'Student Name', major: 'Finance, Minor in Sustainability', bio: 'Designed the financial impact reporting layer linking emissions reductions to cost savings estimates.' },
        ],
      },
      {
        year: 'Cohort 2 · 2024',
        students: [
          { name: 'Student Name', major: 'Business Administration', bio: 'Led the pilot deployment with sourcing partners and documented adoption barriers and onboarding feedback.' },
          { name: 'Student Name', major: 'Data Science, Minor in Business', bio: 'Rebuilt the calculator backend in Python and integrated automated emissions factor lookups.' },
          { name: 'Student Name', major: 'Supply Chain Management', bio: 'Mapped raw fiber production emissions across cotton, polyester, and recycled material pathways.' },
          { name: 'Student Name', major: 'Accounting, Minor in Environmental Policy', bio: 'Developed the audit-ready reporting output compatible with GHG Protocol Scope 3 standards.' },
        ],
      },
      {
        year: 'Cohort 3 · 2025',
        students: [
          { name: 'Student Name', major: 'Environmental Economics', bio: 'Analyzing the cost-benefit trade-offs of supplier switching recommendations generated by the tool.' },
          { name: 'Student Name', major: 'Information Systems', bio: 'Integrating the calculator with ERP export formats to reduce manual data entry for sourcing teams.' },
          { name: 'Student Name', major: 'Business Administration, Minor in Data Science', bio: 'Running the active pilot across three sourcing partners and coordinating impact measurement.' },
          { name: 'Student Name', major: 'Public Policy, Minor in Sustainability', bio: 'Researching policy alignment opportunities to position the tool for regulatory reporting use cases.' },
        ],
      },
    ],
  },
  dairy: {
    title: 'Smallholder Dairy Farmer Digital Adoption',
    subtitle: 'A symptom-based dairy disease diagnosis tool to help farmers detect issues earlier and take timely action—with escalation to extension workers.',
    tags: ['Agriculture', 'Health', 'Diagnostics'],
    tagStyle: 'wheat',
    heroGradient: '#0B1929',
    heroIcon: '🌾',
    status: 'Prototype',
    year: '2024–2025',
    partners: 'Dairy Cooperatives, Extension Networks',
    region: 'South Asia',
    overview: [
      'Smallholder dairy farmers in South Asia face significant productivity losses from preventable livestock diseases, yet most lack access to timely veterinary support. A delayed diagnosis of even a few days can mean the difference between a treatable condition and a permanent drop in milk yield—or loss of the animal entirely.',
      'This project builds a mobile-friendly, symptom-based diagnostic tool designed for low-literacy users in low-connectivity environments. Farmers input observable symptoms through a simple visual interface; the tool returns a ranked list of probable diagnoses with recommended first-response actions and, where needed, an escalation flag to a linked extension worker.',
      'The tool draws on a validated knowledge base of 40+ common dairy cattle conditions, developed in partnership with veterinary experts and field cooperatives. A pilot covering 300 smallholder households is currently underway, with early results showing a 3-day average improvement in time-to-intervention.',
    ],
    outcomes: [
      '3-day average improvement in time-to-intervention in early pilot',
      '300+ smallholder households in active pilot',
      '40+ conditions covered in validated knowledge base',
      'Designed for use on feature phones with intermittent connectivity',
    ],
    files: [
      { name: 'Smallholder Dairy Farmer Digital Adoption: Individual Research Report', type: 'pdf', url: '/dairy/research/BUAD 493 Final Individual paper.pdf' },
      { name: 'Dairy Disease Diagnostic Tool: Pilot Analysis & Impact Assessment — Cathy Liu', type: 'pdf', url: '/dairy/research/Cathy Liu BUAD 494 Final Paper (1).pdf' },
    ],
    links: [
      { label: 'Prototype Demo', url: '#', icon: '🔗' },
      { label: 'Partner Cooperative Network', url: '#', icon: '🤝' },
      { label: 'Veterinary Advisory Panel', url: '#', icon: '🩺' },
    ],
    photos: [
      { url: '/dairy/images/dairybody.jpeg', caption: 'Field visit with smallholder dairy farmers in the pilot region' },
      { url: '/dairy/images/dairymeeting.jpeg', caption: 'Co-design workshop with cooperative extension workers' },
      { url: '/dairy/images/dairy2026cohort.jpeg', caption: 'USC Marshall 2026 project cohort' },
    ],
    cohorts: [
      {
        year: 'Cohort 1 · 2023',
        students: [
          { name: 'Student Name', major: 'Biology, Minor in Global Health', bio: 'Compiled the initial veterinary knowledge base by reviewing field manuals and working with cooperative extension officers.' },
          { name: 'Student Name', major: 'Business Administration, Minor in Data Science', bio: 'Designed the symptom-input UX flow optimized for low-literacy users on basic Android devices.' },
          { name: 'Student Name', major: 'Computer Science', bio: 'Built the diagnostic inference engine using a decision-tree model trained on annotated case data.' },
          { name: 'Student Name', major: 'Public Health, Minor in South Asian Studies', bio: 'Led focus groups with smallholder farmers to validate symptom language and tool accessibility.' },
        ],
      },
      {
        year: 'Cohort 2 · 2024',
        students: [
          { name: 'Student Name', major: 'Agricultural Economics', bio: 'Quantified the economic impact of diagnostic delays and built the financial case for early intervention.' },
          { name: 'Student Name', major: 'Information Systems', bio: 'Developed the offline-first data sync layer allowing the app to function in low-connectivity environments.' },
          { name: 'Student Name', major: 'Global Health, Minor in Business', bio: 'Designed the extension worker escalation workflow and alert system integrated with field coordinator apps.' },
          { name: 'Student Name', major: 'Data Science', bio: 'Ran the 300-household pilot, collected outcome data, and built the monitoring and evaluation dashboard.' },
        ],
      },
      {
        year: 'Cohort 3 · 2025',
        students: [
          { name: 'Student Name', major: 'Veterinary Pre-Medicine, Minor in Business', bio: 'Expanding the diagnostic knowledge base to 60+ conditions with updated treatment protocols.' },
          { name: 'Student Name', major: 'Environmental Science', bio: 'Assessing the downstream sustainability impact of healthier herds on land use and methane emissions.' },
          { name: 'Student Name', major: 'Business Administration', bio: 'Exploring cooperative partnership models to sustain and scale the tool beyond the pilot phase.' },
          { name: 'Student Name', major: 'Human-Computer Interaction', bio: 'Conducting usability testing with a new cohort of 150 farmers to refine the interface for the v2 release.' },
        ],
      },
    ],
  },
  msme: {
    title: 'Growth of MSMEs',
    subtitle: 'An AI-powered marketing assistant that scores profiles, benchmarks competitors, and generates weekly content suggestions for Instagram.',
    tags: ['Entrepreneurship', 'AI', 'Marketing'],
    tagStyle: 'clay',
    heroGradient: '#0B1929',
    heroIcon: '📱',
    status: 'Active Pilot',
    year: '2025',
    partners: 'MSME Foundations, Local Business Cooperatives',
    region: 'Latin America',
    overview: [
      'Micro, small, and medium enterprises in emerging markets increasingly rely on social media to reach customers, yet most lack the marketing knowledge or resources to use platforms like Instagram effectively. This project builds an AI assistant that lowers the barrier to professional digital marketing for MSME owners.',
      'The tool connects to a business\'s Instagram profile and performs an automated audit: scoring content quality, posting cadence, engagement rates, and visual consistency against category-matched benchmarks. It then generates a weekly action plan with specific post suggestions, caption templates, and optimal posting windows—personalized to the business\'s category and audience.',
      'An active pilot with 45 small businesses in two cities is showing a projected 30% improvement in average engagement rate over an 8-week period, with participants reporting significantly reduced time spent on content planning.',
    ],
    outcomes: [
      '30% projected engagement uplift across 8-week pilot',
      '45 MSMEs enrolled in active pilot',
      'Weekly personalized content plans generated per business',
      '2 cities, with expansion to 3 more planned for Q3 2025',
    ],
    files: [
      { name: 'Project Scope Document.pdf', type: 'pdf', size: '890 KB' },
      { name: 'MSME Pilot Enrollment Data.xlsx', type: 'xlsx', size: '540 KB' },
      { name: 'AI Model Documentation.pdf', type: 'pdf', size: '3.1 MB' },
      { name: 'Engagement Benchmarks.xlsx', type: 'dataset', size: '1.2 MB' },
    ],
    links: [
      { label: 'Live Tool (Beta)', url: '#', icon: '🔗' },
      { label: 'Pilot Partner Cohort', url: '#', icon: '🤝' },
      { label: 'Research Brief', url: '#', icon: '📄' },
    ],
    cohorts: [
      {
        year: 'Cohort 1 · 2023',
        students: [
          { name: 'Student Name', major: 'Marketing, Minor in Data Science', bio: 'Developed the Instagram audit scoring rubric and benchmarked it against 200 MSME profiles across four categories.' },
          { name: 'Student Name', major: 'Computer Science, Minor in Business', bio: 'Built the API integration layer connecting to the Instagram Graph API for automated profile data retrieval.' },
          { name: 'Student Name', major: 'Business Administration', bio: 'Conducted market research across two pilot cities to identify the most underserved MSME segments for the tool.' },
          { name: 'Student Name', major: 'Entrepreneurship', bio: 'Designed the weekly content suggestion framework and tested caption templates with MSME owners in focus groups.' },
        ],
      },
      {
        year: 'Cohort 2 · 2024',
        students: [
          { name: 'Student Name', major: 'Artificial Intelligence, Minor in Business', bio: 'Fine-tuned the LLM-based content generation module on a corpus of high-performing MSME Instagram posts.' },
          { name: 'Student Name', major: 'Business Administration, Minor in Marketing', bio: 'Enrolled the initial 45-business pilot cohort and designed the onboarding and weekly check-in protocol.' },
          { name: 'Student Name', major: 'Data Science', bio: 'Built the engagement benchmarking dashboard comparing pilot participants against category-matched competitors.' },
          { name: 'Student Name', major: 'Information Systems', bio: 'Developed the automated weekly report generator delivering personalized action plans to each pilot business.' },
        ],
      },
      {
        year: 'Cohort 3 · 2025',
        students: [
          { name: 'Student Name', major: 'Marketing Analytics', bio: 'Analyzing the 8-week pilot engagement data to validate the projected 30% uplift and identify performance drivers.' },
          { name: 'Student Name', major: 'Business Administration', bio: 'Leading expansion planning for the next three pilot cities and developing the partner NGO training curriculum.' },
          { name: 'Student Name', major: 'Computer Science', bio: 'Adding multi-language support to the content suggestion engine for Spanish- and Portuguese-speaking markets.' },
          { name: 'Student Name', major: 'Sociology, Minor in Business', bio: 'Studying the social dynamics of digital adoption among MSME owners to improve tool engagement and retention.' },
        ],
      },
    ],
  },
  bluecarbon: {
    title: 'Ocean Health and Coral Reef Restoration',
    subtitle: 'Satellite-derived mapping of coastal wetland carbon stocks to support climate finance and conservation prioritization.',
    tags: ['Climate', 'Carbon', 'Remote Sensing'],
    tagStyle: '',
    heroGradient: '#0B1929',
    heroIcon: '🌊',
    status: 'Research Phase',
    year: '2025',
    partners: 'Research Institutions, Conservation NGOs',
    region: 'Southeast Asia & Pacific',
    overview: [
      'Coastal ecosystems—mangroves, seagrasses, and saltmarshes—sequester carbon at rates far exceeding terrestrial forests, yet they remain largely excluded from formal carbon markets due to the high cost of field-based measurement. This project develops a scalable, satellite-driven methodology for estimating blue carbon stocks at the parcel level.',
      'Using a combination of multispectral satellite imagery, LiDAR-derived canopy models, and machine learning classifiers trained on field-validated plots, the tool produces high-resolution carbon stock maps that can be updated annually at low cost. Output maps are formatted for compatibility with voluntary carbon market verification standards.',
      'The project is currently in a research and validation phase, working with conservation partners across three coastal geographies. Preliminary results show strong agreement between satellite-derived estimates and field measurements, with a mean absolute error of under 12% across validation plots.',
    ],
    outcomes: [
      'Sub-12% error vs. field-validated carbon plots in preliminary validation',
      'Annual update capability at <5% of traditional field survey cost',
      '3 coastal geographies in active validation',
      'Output compatible with VCS and Gold Standard carbon market formats',
    ],
    files: [
      { name: 'Coral Reef Restoration Finance: Scaling Impact Through Outcome-Based Financing and Standardized Data', type: 'pdf', url: '/coral/research/OBFandCM.pdf' },
      { name: 'Capital Reefs: Financing Coral Reef Restoration at Scale', type: 'pdf', url: '/coral/research/Honors-Capital Reefs.pdf' },
      { name: 'Coral Reef Restoration: Final Internship Report — Riley Pierce', type: 'pdf', url: '/coral/research/FINAL Report - Riley Pierce.pdf' },
    ],
    links: [
      { label: 'Interactive Map (Preview)', url: '#', icon: '🗺️' },
      { label: 'Partner Conservation NGO', url: '#', icon: '🌿' },
      { label: 'Data Repository', url: '#', icon: '📦' },
      { label: 'Restore the Reefs', url: 'https://www.restorethereefs.org', icon: '🪸' },
    ],
    photos: [
      { url: '/coral/images/coralfragment.JPG', caption: 'Coral fragment during restoration preparation' },
      { url: '/coral/images/IMG_0231.JPG', caption: 'Field work at coral restoration site' },
      { url: '/coral/images/IMG_4003.JPG', caption: 'Coral reef monitoring and data collection' },
      { url: '/coral/images/IMG_5510.JPG', caption: 'Restoration site documentation' },
      { url: '/coral/images/coralphotos2025/IMG_3836.JPG', caption: 'Team and local partners on boat transit to field site, Jakarta' },
      { url: '/coral/images/coralphotos2025/IMG_3913.JPG', caption: 'Bleached coral specimens collected during field assessment' },
      { url: '/coral/images/coralphotos2025/IMG_4742.JPG', caption: 'Live coral fragments ready for transplantation at restoration site' },
      { url: '/coral/images/coralphotos2025/IMG_4769.JPG', caption: 'Students snorkeling at coral reef restoration site, Bali' },
      { url: '/coral/images/coralphotos2025/IMG_5105.JPG', caption: 'Stakeholder meeting with local conservation partner, Bali' },
      { url: '/coral/images/coralphotos2025/IMG_5145.JPG', caption: 'Team with restoration partners at field site, Bali' },
      { url: '/coral/images/coralphotos2025/IMG_6550.jpg', caption: '2025 coral research cohort in the field' },
      { url: '/coral/images/coralphotos2025/IMG_6638.jpg', caption: 'Field research documentation, Indonesia' },
      { url: '/coral/images/coralphotos2025/IMG_6710.jpg', caption: 'On-site coral reef assessment, Indonesia' },
      { url: '/coral/images/coralphotos2025/IMG_8791.JPG', caption: 'Team at Pulau Macan eco lodge, Kepulauan Seribu' },
    ],
    cohorts: [
      {
        year: 'Cohort 3 · 2025',
        students: [
          { name: 'Anica Camacho', major: 'B.S. Business Administration · Real Estate & Finance', bio: 'Hometown: Guam. Previous experience: Guam Fish Age-Growth Analysis, Plant Pest Prevention Research, Alpha-Amylase Inhibition.', photo: '/coral/team/anica-camacho.jpg' },
          { name: 'Marina Parker', major: 'B.S. Business Administration · Finance<br>M.S. Environmental Data Science', bio: 'Hometown: Bay Area, California. Past experience: social impact consulting, marketing strategy within hospitality, entrepreneurship, startup consulting.', photo: '/coral/team/marina-parker.jpg' },
          { name: 'Riley Pierce', major: 'B.S. Business Administration · Business Analytics · Economics', bio: 'Hometown: Redondo Beach, California. Past experience: dataset modelization, comparison and description, domestic and international economics.', photo: '/coral/team/riley-pierce.jpg' },
        ],
      },
      {
        year: 'Cohort 4 · 2026',
        students: [
          { name: 'Justin Shih', major: 'B.S. Artificial Intelligence for Business', bio: 'Hometown: Oregon, USA. Experience: Social Impact Consulting, Non-Profit Tech Strategy, Machine Learning Engineering.', photo: '/coral/team/justin-shih.jpg' },
          { name: 'Connor Hughes', major: 'B.S. Business Administration · Finance', bio: 'Hometown: New Jersey, USA. Experience: Non-Profit Management, Financial Forecasting & Analysis, Fundraising Strategy.', photo: '/coral/team/connor-hughes.jpg' },
          { name: 'Yolanda Zhang', major: 'B.S. Business Administration · AI · Cinematic Arts', bio: 'Hometown: Vancouver, Canada. Experience: Corporate Finance & Strategy, Social Impact Consulting, Startup Product Management.', photo: '/coral/team/yolandaheadshot.png' },
        ],
      },
    ],
  },
  plasticwaste: {
    title: 'Plastic Waste Management',
    subtitle: 'Data-driven tools to map, quantify, and reduce plastic waste flows in urban and coastal environments across emerging markets.',
    tags: ['Waste', 'Sustainability', 'Policy'],
    tagStyle: '',
    heroGradient: '#0B1929',
    heroIcon: '🗑️',
    status: 'Research Phase',
    year: '2025',
    partners: 'Municipal Governments, Environmental NGOs',
    region: 'Southeast Asia',
    overview: [
      'Plastic waste mismanagement is one of the most visible and tractable environmental crises facing rapidly urbanizing economies. Yet most cities in emerging markets lack reliable data on waste generation volumes, leakage points, and downstream flows—making it nearly impossible to design targeted interventions or attract climate finance for waste infrastructure.',
      'This project develops a lightweight waste audit and mapping toolkit that municipalities and NGOs can deploy without specialized equipment. Using mobile data collection, satellite imagery, and material flow modeling, the tool produces district-level plastic waste maps that identify the highest-priority intervention points—from collection gaps to informal recycling networks.',
      'The project is in early research phase, working with municipal partners in two Southeast Asian cities to pilot the audit methodology. Outputs will include an open-access waste flow dashboard and a policy brief series aimed at attracting private and multilateral investment into waste management infrastructure.',
    ],
    outcomes: [
      'Waste audit methodology piloted across 2 cities',
      'District-level plastic leakage maps produced for policy use',
      'Open-access dashboard for municipal planners in development',
      'Policy brief series targeting multilateral climate finance instruments',
    ],
    photos: [
      { url: '/plastics/images/cover.jpg', caption: 'Plastic waste field documentation' },
      { url: '/plastics/images/IMG_6579.jpg', caption: 'Plastic waste site assessment, Indonesia' },
      { url: '/plastics/images/IMG_6583.jpg', caption: 'Field research on plastic waste flows' },
      { url: '/plastics/images/IMG_6607.JPG', caption: 'Waste mapping and data collection in the field' },
      { url: '/plastics/images/89FD0D47-AECD-42FC-8988-4EE52160E0D9.JPG', caption: 'Community engagement during plastic waste audit' },
      { url: '/plastics/images/13661f24-a8b4-4de6-8492-1a8b6ae86a26.JPG', caption: 'Field team conducting plastic leakage survey' },
    ],
    files: [],
    links: [
      { label: 'USC Marshall Project Page', url: '#', icon: '🎓' },
      { label: 'Municipal Partner Portal', url: '#', icon: '🤝' },
    ],
    cohorts: [
      {
        year: 'Cohort 1 · 2023',
        students: [
          { name: 'Student Name', major: 'Environmental Science, Minor in Policy', bio: 'Conducted a systematic review of plastic waste audit methodologies to identify the most cost-effective approaches for low-resource municipalities.' },
          { name: 'Student Name', major: 'Data Science, Minor in Sustainability', bio: 'Built the mobile data collection protocol and GIS pipeline for mapping waste generation and leakage points at district level.' },
          { name: 'Student Name', major: 'Public Policy', bio: 'Analyzed existing plastic waste regulations across three Southeast Asian countries to identify policy gaps and intervention leverage points.' },
          { name: 'Student Name', major: 'Business Administration, Minor in Environmental Studies', bio: 'Developed the stakeholder engagement framework for onboarding municipal governments and informal waste sector partners.' },
        ],
      },
      {
        year: 'Cohort 2 · 2024',
        students: [
          { name: 'Student Name', major: 'Environmental Engineering', bio: 'Designed the material flow model quantifying plastic leakage from collection gaps to waterways and coastal environments.' },
          { name: 'Student Name', major: 'Computer Science, Minor in Environmental Science', bio: 'Developed the waste flow dashboard integrating audit data, satellite inputs, and informal recycler network maps.' },
          { name: 'Student Name', major: 'Finance, Minor in Sustainability', bio: 'Modeled the investment case for waste infrastructure upgrades, linking leakage reduction to avoided environmental liability costs.' },
          { name: 'Student Name', major: 'International Development', bio: 'Led field coordination for the pilot audits in both partner cities, managing data collection teams and local NGO relationships.' },
        ],
      },
      {
        year: 'Cohort 3 · 2025',
        students: [
          { name: 'Student Name', major: 'Environmental Policy', bio: 'Drafting the policy brief series translating audit findings into actionable recommendations for municipal and national policymakers.' },
          { name: 'Student Name', major: 'Data Science', bio: 'Scaling the satellite-based waste detection model to identify dump sites and illegal burning zones across the broader metro region.' },
          { name: 'Student Name', major: 'Business Administration', bio: 'Exploring extended producer responsibility partnerships with consumer goods companies operating in the pilot cities.' },
          { name: 'Student Name', major: 'Urban Planning, Minor in Data Science', bio: 'Integrating the waste maps with city infrastructure datasets to identify optimal sites for new collection infrastructure.' },
        ],
      },
    ],
  },
  rubber: {
    title: 'Smallholder Rubber Farm Cooperatives',
    subtitle: 'Analyzing cooperative economic models and digital tools to improve price transparency and income stability for smallholder rubber farmers.',
    tags: ['Agriculture', 'Economics', 'Cooperatives'],
    tagStyle: 'wheat',
    heroGradient: '#0B1929',
    heroIcon: '🌳',
    status: 'Research Phase',
    year: '2025',
    partners: 'Farmer Cooperatives, Agricultural Development NGOs',
    region: 'Southeast Asia',
    overview: [
      'Smallholder rubber farmers—who produce the majority of natural rubber globally—face chronic income instability driven by price volatility, weak market access, and information asymmetries that favor traders and processors over producers. Cooperative structures offer a proven path to greater bargaining power, but most smallholder cooperatives in Southeast Asia remain undercapitalized and lack the management tools to operate effectively.',
      'This project examines the economic architecture of successful smallholder rubber cooperatives and develops a suite of lightweight digital tools to address their core operational gaps: real-time price benchmarking, collective bargaining support, input cost tracking, and member income analytics. The goal is a replicable cooperative management toolkit that can be adapted across different rubber-growing regions.',
      'The project is in research phase, combining field interviews with cooperative leaders across three countries, analysis of price and income datasets, and co-design workshops with farmers to validate tool requirements. Initial prototypes of a price transparency dashboard and cooperative income tracker are under development.',
    ],
    outcomes: [
      'Cooperative economic models analyzed across 3 countries',
      'Price benchmarking tool prototype in development',
      'Cooperative income tracker co-designed with farmer groups',
      'Replicable toolkit framework targeting 5+ cooperatives in year one',
    ],
    files: [],
    links: [
      { label: 'USC Marshall Project Page', url: '#', icon: '🎓' },
      { label: 'Cooperative Partner Network', url: '#', icon: '🤝' },
    ],
    cohorts: [
      {
        year: 'Cohort 1 · 2023',
        students: [
          { name: 'Student Name', major: 'Agricultural Economics', bio: 'Analyzed cooperative pricing data from three countries to quantify the income premium achieved through collective bargaining versus individual sales.' },
          { name: 'Student Name', major: 'Business Administration, Minor in Development Economics', bio: 'Conducted field interviews with cooperative leaders to map operational bottlenecks and unmet data needs.' },
          { name: 'Student Name', major: 'Data Science', bio: 'Built the price benchmarking data pipeline aggregating rubber market prices from commodity exchanges and local trader networks.' },
          { name: 'Student Name', major: 'Finance, Minor in Sustainability', bio: 'Designed the cooperative financial model assessing the conditions under which collective selling generates meaningful income uplift.' },
        ],
      },
      {
        year: 'Cohort 2 · 2024',
        students: [
          { name: 'Student Name', major: 'Economics, Minor in Data Science', bio: 'Modeled the relationship between cooperative size, governance structure, and price premium achieved, identifying the key thresholds for viability.' },
          { name: 'Student Name', major: 'Computer Science, Minor in Agricultural Science', bio: 'Developed the cooperative income tracker, integrating member-level data collection with aggregate reporting for cooperative managers.' },
          { name: 'Student Name', major: 'International Development', bio: 'Led co-design workshops with farmer groups in two countries to validate tool requirements and refine the price transparency dashboard.' },
          { name: 'Student Name', major: 'Business Administration', bio: 'Designed the go-to-market strategy for the cooperative management toolkit, identifying NGO and government extension partners for rollout.' },
        ],
      },
      {
        year: 'Cohort 3 · 2025',
        students: [
          { name: 'Student Name', major: 'Agricultural Policy', bio: 'Researching government subsidy and certification programs that can be layered onto cooperative structures to amplify income stability.' },
          { name: 'Student Name', major: 'Data Science, Minor in Economics', bio: 'Building the predictive price model to give cooperatives 4-week forward price visibility for more strategic selling decisions.' },
          { name: 'Student Name', major: 'Business Administration, Minor in Sustainability', bio: 'Exploring sustainability certification pathways (FSC, Rainforest Alliance) that cooperatives can pursue to access premium markets.' },
          { name: 'Student Name', major: 'Human-Computer Interaction', bio: 'Iterating on the cooperative dashboard UI based on usability testing with cooperative administrators in field conditions.' },
        ],
      },
    ],
  },
}

const FILE_ICONS: Record<string, string> = {
  pdf: '📄',
  xlsx: '📊',
  doc: '📝',
  dataset: '🗄️',
  link: '🔗',
}

const STATUS_COLORS: Record<string, string> = {
  'Active Pilot': '#3D5A3E',
  'Prototype': '#D4A96A',
  'Research Phase': '#2d6a7a',
  'Concept Stage': '#7a5a8a',
}

function getProjectId(): string {
  const params = new URLSearchParams(window.location.search)
  return params.get('id') || 'garment'
}

function renderProject(id: string): void {
  const project = PROJECTS[id]
  if (!project) {
    document.getElementById('detail-title')!.textContent = 'Project not found.'
    return
  }

  document.title = `${project.title} · Inclusive Growth Initiative`

  const hero = document.getElementById('detail-hero') as HTMLElement
  hero.style.background = project.heroGradient

  const tagsEl = document.getElementById('detail-tags')!
  tagsEl.innerHTML = project.tags
    .map(t => `<span class="detail-tag ${project.tagStyle}">${t}</span>`)
    .join('')

  document.getElementById('detail-title')!.textContent = project.title
  document.getElementById('detail-subtitle')!.textContent = project.subtitle

  const statusColor = STATUS_COLORS[project.status] || '#3D5A3E'
  document.getElementById('detail-meta')!.innerHTML = `
    <span class="detail-status" style="background:${statusColor}20;color:${statusColor}">
      <span class="status-dot" style="background:${statusColor}"></span>${project.status}
    </span>
    <span class="detail-meta-item">📅 ${project.year}</span>
    <span class="detail-meta-item">🌍 ${project.region}</span>
  `

  document.getElementById('detail-overview-1')!.textContent = project.overview[0]
  document.getElementById('detail-overview-2')!.textContent = project.overview[1]
  document.getElementById('detail-overview-3')!.textContent = project.overview[2]

  const outcomesEl = document.getElementById('detail-outcomes')!
  outcomesEl.innerHTML = project.outcomes
    .map(o => `<li><span class="outcome-check">✓</span>${o}</li>`)
    .join('')

  const sidebarMeta = document.getElementById('sidebar-meta')!
  sidebarMeta.innerHTML = `
    <div class="meta-row"><span class="meta-label">Status</span><span class="meta-value">${project.status}</span></div>
    <div class="meta-row"><span class="meta-label">Timeline</span><span class="meta-value">${project.year}</span></div>
    <div class="meta-row"><span class="meta-label">Region</span><span class="meta-value">${project.region}</span></div>
    <div class="meta-row"><span class="meta-label">Partners</span><span class="meta-value">${project.partners}</span></div>
  `

  const filesEl = document.getElementById('files-list')!
  filesEl.innerHTML = project.files
    .map(f => `
      <a href="${f.url || '#'}" class="file-item" ${f.url ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <span class="file-icon">${FILE_ICONS[f.type] || '📄'}</span>
        <div class="file-info">
          <div class="file-name">${f.name}</div>
          ${f.size ? `<div class="file-size">${f.size}</div>` : ''}
        </div>
        <span class="file-download">${f.url ? '↗' : '↓'}</span>
      </a>
    `)
    .join('')

  const linksEl = document.getElementById('links-list')!
  linksEl.innerHTML = project.links
    .map(l => `
      <a href="${l.url}" class="ext-link">
        <span>${l.icon}</span>
        <span>${l.label}</span>
        <span class="ext-arrow">→</span>
      </a>
    `)
    .join('')

  const photoStrip = document.getElementById('photo-strip')!
  if (project.photos && project.photos.length > 0) {
    const photos = project.photos

    photoStrip.innerHTML = `
      <section class="photo-strip-section">
        <div class="photo-gallery-label">Project Gallery</div>
        <div class="photo-strip" id="photo-scroll-track">
          ${photos.map((p, i) => `
            <div class="photo-strip-item" data-index="${i}" role="button" tabindex="0" aria-label="Open photo ${i + 1}">
              <img src="${p.url}" alt="${p.caption || ''}" loading="lazy" />
              ${p.caption ? `<div class="photo-caption">${p.caption}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </section>

      <div class="lightbox" id="photo-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer">
        <button class="lightbox-close" id="lightbox-close" aria-label="Close">✕</button>
        <button class="lightbox-arrow lightbox-prev" id="lightbox-prev" aria-label="Previous photo">&#8592;</button>
        <button class="lightbox-arrow lightbox-next" id="lightbox-next" aria-label="Next photo">&#8594;</button>
        <div class="lightbox-inner">
          <img class="lightbox-img" id="lightbox-img" src="" alt="" />
          <div class="lightbox-caption" id="lightbox-caption"></div>
          <div class="lightbox-counter" id="lightbox-counter"></div>
        </div>
      </div>
    `

    let currentIndex = 0

    const lightbox   = document.getElementById('photo-lightbox') as HTMLElement
    const lbImg      = document.getElementById('lightbox-img') as HTMLImageElement
    const lbCaption  = document.getElementById('lightbox-caption') as HTMLElement
    const lbCounter  = document.getElementById('lightbox-counter') as HTMLElement
    const lbClose    = document.getElementById('lightbox-close') as HTMLElement
    const lbPrev     = document.getElementById('lightbox-prev') as HTMLElement
    const lbNext     = document.getElementById('lightbox-next') as HTMLElement

    const openLightbox = (index: number) => {
      currentIndex = (index + photos.length) % photos.length
      const photo = photos[currentIndex]
      lbImg.src = photo.url
      lbImg.alt = photo.caption || ''
      lbCaption.textContent = photo.caption || ''
      lbCounter.textContent = `${currentIndex + 1} / ${photos.length}`
      lightbox.classList.add('lightbox--open')
      document.body.style.overflow = 'hidden'
      lbPrev.style.display = photos.length <= 1 ? 'none' : ''
      lbNext.style.display = photos.length <= 1 ? 'none' : ''
    }

    const closeLightbox = () => {
      lightbox.classList.remove('lightbox--open')
      document.body.style.overflow = ''
    }

    // Thumbnail click
    document.querySelectorAll<HTMLElement>('#photo-scroll-track .photo-strip-item').forEach(item => {
      const open = () => openLightbox(Number(item.dataset.index))
      item.addEventListener('click', open)
      item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') open() })
    })

    lbClose.addEventListener('click', closeLightbox)
    lbPrev.addEventListener('click', () => openLightbox(currentIndex - 1))
    lbNext.addEventListener('click', () => openLightbox(currentIndex + 1))

    // Click backdrop to close
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox() })

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('lightbox--open')) return
      if (e.key === 'ArrowRight') openLightbox(currentIndex + 1)
      if (e.key === 'ArrowLeft')  openLightbox(currentIndex - 1)
      if (e.key === 'Escape')     closeLightbox()
    })

    // Drag scroll on thumbnail strip
    const track = document.getElementById('photo-scroll-track') as HTMLElement
    let isDown = false, startX = 0, scrollLeft = 0, didDrag = false
    track.addEventListener('mousedown', (e) => { isDown = true; didDrag = false; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft })
    track.addEventListener('mouseleave', () => { isDown = false })
    track.addEventListener('mouseup', () => { isDown = false })
    track.addEventListener('mousemove', (e) => {
      if (!isDown) return
      e.preventDefault()
      didDrag = true
      track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 1.5
    })
  }

  const teamSection = document.getElementById('team-section')!
  teamSection.innerHTML = `
    <div class="team-header">
      <div class="section-eyebrow team-eyebrow">The People</div>
      <h2 class="team-title">Meet the Teams</h2>
      <p class="team-subtitle">Students from USC Marshall and beyond who have shaped this project across cohorts.</p>
    </div>
    ${[...project.cohorts].reverse().map(cohort => `
      <div class="cohort-block">
        <div class="cohort-label">${cohort.year}</div>
        <div class="cohort-row" style="--student-count: ${cohort.students.length}">
          ${cohort.students.map(student => `
            <div class="student-card">
              <div class="student-photo">
                ${student.photo
                  ? `<img src="${student.photo}" alt="${student.name}" />`
                  : `<div class="student-photo-placeholder"><span>👤</span></div>`
                }
              </div>
              <div class="student-info">
                <div class="student-name-row">
                  <div class="student-name">${student.name}</div>
                  ${student.linkedin
                    ? `<a href="${student.linkedin}" target="_blank" rel="noopener noreferrer" class="student-linkedin" title="View LinkedIn profile">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                      </a>`
                    : ''
                  }
                </div>
                <div class="student-major">${student.major}</div>
                <div class="student-bio">${student.bio}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}
  `
}

function init(): void {
  initSmoothScroll()
  const id = getProjectId()
  renderProject(id)
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
