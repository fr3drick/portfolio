export const person = {
  name: 'Fredrick Irubor',
  email: 'fredrickirubor@gmail.com',
  linkedin: 'https://linkedin.com/in/Fredrick-irubor',
  github: 'https://github.com/Fr3drick',
  repo: 'fr3drick/portfolio',
};

export const regressionRuns = [
  {
    employer: 'Verto',
    scope: 'Full API regression',
    before: { label: '18 hours', minutes: 1080 },
    after: { label: '45 minutes', minutes: 45 },
  },
  {
    employer: 'Access Bank',
    scope: 'API and UI regression',
    before: { label: '48 hours', minutes: 2880 },
    after: { label: '30 minutes', minutes: 30 },
  },
];

export const jobs = [
  {
    company: 'Whanalytics AB',
    role: 'QA Engineer',
    period: 'Oct 2026 to now',
    lead: 'Develop the QA strategy for the FREJA Analytics platform.',
    points: [
      'Design and run test plans, test cases and automated scripts.',
      'Build API, UI and performance tests into the CI/CD pipelines, so quality gates run on every build.',
      'Review specifications and designs with developers, product managers and stakeholders to flag risks before testing starts.',
    ],
  },
  {
    company: 'Verto Financial Technologies',
    role: 'Senior Quality Analyst',
    period: 'Jan 2025 to Sep 2026',
    lead: 'Took the full API regression run from 18 hours to 45 minutes.',
    points: [
      'Led the move to automated API testing, covering more than 90% of the organisation’s endpoints.',
      'Set up automated API performance testing with JMeter.',
      'Mentored new colleagues on test automation and testing practice.',
    ],
    tools: 'Postman, JMeter, AWS CodeBuild',
  },
  {
    company: 'First City Monument Bank',
    role: 'Quality Assurance Engineer',
    period: 'Oct 2022 to Jan 2025',
    lead: 'Kept more than 95% of releases bug-free each quarter.',
    points: [
      'Used boundary value analysis, equivalence partitioning and use-case testing to choose what to test.',
      'Worked with DevOps to run high-level tests inside the delivery pipelines.',
    ],
    tools: 'Jenkins, Azure Pipelines, Azure DevOps Boards, Jira',
  },
  {
    company: 'Access Bank',
    role: 'Quality Assurance and Software Tester',
    period: 'Nov 2019 to Oct 2022',
    lead: 'Cut API and UI regression from 48 hours to 30 minutes.',
    points: [
      'Led the team’s move to test automation.',
      'Found the applications most exposed to heavy load, and where they slowed down.',
      'Moved test case management out of spreadsheets and into Zephyr on Jira, and trained the team on it.',
    ],
    tools: 'Postman, RestAssured, Selenium, Cypress, Zephyr, Jira',
  },
];

export const caseStudies = [
  {
    title: 'NewmanCI',
    link: 'https://github.com/fr3drick/newmanCI',
    problem: 'A Postman collection only protects you if somebody remembers to run it.',
    approach:
      'A GitHub Actions workflow fetches the latest collection from Postman, runs it with Newman and builds an Allure report.',
    result: 'Anyone with access can start a run and read the report, without installing Postman.',
    tools: 'Postman, Newman, Allure, GitHub Actions',
  },
  {
    title: 'JMeterCI',
    link: 'https://github.com/fr3drick/jmeterCI',
    problem: 'Performance tests tend to live on one person’s laptop.',
    approach:
      'A workflow installs JMeter on a clean machine, runs the test plan with an input you choose, and generates the HTML report.',
    result: 'Every run starts from the same setup, and its report is attached to the run.',
    tools: 'JMeter, GitHub Actions',
  },
  {
    title: 'Zippopotamus API tests',
    link: 'https://github.com/fr3drick/Zippopotamus-RestAssured',
    problem: 'Does a public postcode API return what its documentation promises?',
    approach:
      'Data-driven tests check country and postcode matches, then walk whole postcode ranges and count the valid ones.',
    result: 'New countries and ranges are added as rows of data, not as new tests.',
    tools: 'RestAssured, TestNG, Maven',
  },
];

export const otherProjects = [
  {
    title: 'Selenium framework',
    link: 'https://github.com/fr3drick/Selenium_Framework',
    text: 'Page objects, logging and HTML reports for browser tests in Java and TestNG.',
  },
  {
    title: 'FERN',
    link: 'https://fernng.com/',
    text: 'Testing for a payment gateway that lets merchants receive and manage customer payments.',
  },
  {
    title: 'This website',
    link: 'https://github.com/fr3drick/portfolio',
    text: 'Built with Astro, tested with Playwright, and redeployed to Oracle Cloud on every push.',
  },
];

const istqb = 'https://atsqa.org/certified-testers/profile/4fbd62c084374414a1c4b6c0d78f1754';

export const certifications = [
  { name: 'Advanced Level Test Analyst', issuer: 'ISTQB', link: istqb },
  {
    name: 'Azure DevOps Engineer Expert',
    code: 'AZ-400',
    issuer: 'Microsoft',
    link: 'https://learn.microsoft.com/api/credentials/share/en-us/91244425/4CBEE798725B537A',
  },
  {
    name: 'Azure Developer Associate',
    code: 'AZ-204',
    issuer: 'Microsoft',
    link: 'https://learn.microsoft.com/en-us/users/91244425/credentials/728fe088996a4f00',
  },
  {
    name: 'Certified Cloud Practitioner',
    issuer: 'AWS',
    link: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/07d681e6e0ab4f04b417400bcad6bc53',
  },
  { name: 'Foundation Level', issuer: 'ISTQB', link: istqb },
  {
    name: 'Azure Fundamentals',
    code: 'AZ-900',
    issuer: 'Microsoft',
    link: 'https://www.credly.com/badges/4d5bf5b9-b09c-4059-a9fe-0ce1c6d89cbf',
  },
  {
    name: 'Azure AI Fundamentals',
    code: 'AI-900',
    issuer: 'Microsoft',
    link: 'https://www.credly.com/badges/bfa935e9-09d6-4046-9240-04d19ad21a55',
  },
  {
    name: 'Azure Data Fundamentals',
    code: 'DP-900',
    issuer: 'Microsoft',
    link: 'https://www.credly.com/badges/ed4b70f8-8bc3-4181-80fe-f376d1a94e20',
  },
  {
    name: 'Enterprise Design Thinking Practitioner',
    issuer: 'IBM',
    link: 'https://www.credly.com/badges/aeed950a-53ef-48f4-b607-b56eea150c4a',
  },
  { name: 'Certificate in IT', issuer: 'British Computer Society' },
  { name: 'Associate Member', issuer: 'Chartered Institute of Bankers of Nigeria' },
];
