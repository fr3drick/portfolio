// Content for the DevOps version of the site, at /devops.

export const pipelineRuns = [
  {
    employer: 'Verto',
    scope: 'Full API regression',
    before: { label: '18 hours', minutes: 1080 },
    after: { label: '45 minutes', minutes: 45 },
  },
];

export const jobs = [
  {
    company: 'Whanalytics AB',
    role: 'QA Engineer',
    period: 'Oct 2026 to now',
    lead: 'Build API, UI and performance tests into CI/CD pipelines, so quality gates run on every build.',
    points: [
      'Develop the QA strategy for the FREJA Analytics platform, and design and run its test plans, test cases and automated scripts.',
      'Review specifications and designs with developers, product managers and stakeholders to flag risks before testing starts.',
      'Check functionality and performance against customer and business requirements, and track defects through to resolution.',
      'Improve QA processes and tooling to make testing faster and more reliable.',
    ],
  },
  {
    company: 'Verto Financial Technologies',
    role: 'Senior Quality Analyst',
    period: 'Jan 2025 to Sep 2026',
    lead: 'Cut the full API regression run from 18 hours to 45 minutes by automating it in the pipeline.',
    points: [
      'Led the move to automated API testing, building CI pipelines on AWS CodeBuild that run Postman and Newman suites against more than 90% of the organisation’s endpoints.',
      'Set up automated API performance testing with JMeter, running in AWS CodeBuild.',
      'Tested virtual account integrations with FCMB and Paga alongside the Banking Integration squad.',
      'Documented the pipeline and test automation setup on Confluence, and mentored new colleagues on both automation and testing practice.',
    ],
    tools: 'AWS CodeBuild, Postman, Newman, JMeter, Confluence',
  },
  {
    company: 'First City Monument Bank',
    role: 'Quality Assurance Engineer',
    period: 'Oct 2022 to Jan 2025',
    lead: 'Added higher-level test stages to the CI/CD pipelines, alongside the unit tests.',
    points: [
      'Worked with DevOps engineers and developers on pipelines in Jenkins and Azure Pipelines.',
      'Kept more than 95% of releases bug-free each quarter through thorough negative and edge-case coverage.',
      'Worked in a fast-paced agile team focused on shipping value quickly and acting on user feedback.',
    ],
    tools: 'Jenkins, Azure Pipelines, Azure DevOps Boards, Jira',
  },
  {
    company: 'Access Bank',
    role: 'Quality Assurance and Software Tester',
    period: 'Nov 2019 to Oct 2022',
    lead: 'Cut API and UI regression from an average of 48 hours to 30 minutes.',
    points: [
      'Led the team’s move to test automation, and reported progress to management every week.',
      'Found the critical applications under high production load, ran performance tests to uncover bottlenecks, and recommended fixes to developers and the infrastructure team.',
      'Introduced Zephyr test management on Jira in place of spreadsheets, and trained the team on it.',
    ],
    tools: 'Postman, RestAssured, Selenium, Cypress, Zephyr, Jira',
  },
];

export const featuredProjects = [
  {
    title: 'Container Scanning Lab',
    link: 'https://github.com/fr3drick/container_scanning',
    lead: 'A container security lab that compares a vulnerable image with a hardened one.',
    text: 'Terraform defines a local kind cluster and an AWS environment, and Kyverno policies block workloads that break the rules. GitHub Actions scans both images every week and on every change, with a pass or fail security gate.',
    tools: 'Trivy, Grype, Syft, Terraform, Kubernetes, Kyverno, AWS EKS and ECR, GitHub Actions',
  },
  {
    title: 'Self-hosted GitLab',
    link: 'https://git.efeirubor.name.ng',
    lead: 'GitLab Community Edition, running on a Linux VM in Oracle Cloud.',
    text: 'I administer the instance, including user sign-ups and project membership.',
    tools: 'GitLab CE, Oracle Cloud, Linux',
  },
  {
    title: 'JMeterCI',
    link: 'https://github.com/fr3drick/jmeterCI',
    lead: 'A load testing pipeline on GitHub Actions.',
    text: 'It runs Apache JMeter test plans, with nothing to install on your own machine.',
    tools: 'GitHub Actions, JMeter',
  },
  {
    title: 'Cerberus Testing',
    link: 'https://qat.idverge.com.ng',
    lead: 'A self-hosted deployment of the open-source Cerberus Testing platform.',
    text: 'It runs on an Ubuntu cloud server and is served on a custom domain.',
    tools: 'Cerberus Testing, Ubuntu',
  },
];

export const otherProjects = [
  {
    title: 'Azure Bicep deployment',
    link: 'https://github.com/fr3drick/azure_devops_bicep_deployment',
    text: 'Azure storage defined as code in Bicep, with pipelines for GitHub Actions and Azure Pipelines.',
  },
  {
    title: 'This website',
    link: 'https://github.com/fr3drick/portfolio',
    text: 'Built with Astro, tested with Playwright, and redeployed to Oracle Cloud on every push.',
  },
  {
    title: 'Zippopotamus API tests',
    link: 'https://github.com/fr3drick/Zippopotamus-RestAssured',
    text: 'API test automation with RestAssured, TestNG and Maven.',
  },
  {
    title: 'Selenium framework',
    link: 'https://github.com/fr3drick/Selenium_Framework',
    text: 'UI test automation with Selenium, Java, TestNG and Maven.',
  },
];

export const skills = [
  { level: 'Expert', names: 'Git, performance testing, JMeter, Postman and Newman, Jira' },
  {
    level: 'Advanced',
    names:
      'GitHub Actions, GitLab CI, Azure Pipelines, Jenkins, AWS CodeBuild, Docker, Microsoft Azure, RestAssured, Selenium with Java, Java, JavaScript, SQL, agile working',
  },
  {
    level: 'Intermediate',
    names: 'AWS, Oracle Cloud Infrastructure, Linux server administration, Terraform, Kubernetes, Bicep',
  },
];

const istqb = 'https://atsqa.org/certified-testers/profile/4fbd62c084374414a1c4b6c0d78f1754';

export const certifications = [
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
  {
    name: 'Azure AI Fundamentals',
    code: 'AI-900',
    issuer: 'Microsoft',
    link: 'https://www.credly.com/badges/bfa935e9-09d6-4046-9240-04d19ad21a55',
  },
  { name: 'Advanced Level Test Analyst', issuer: 'ISTQB', link: istqb },
  { name: 'Foundation Level', issuer: 'ISTQB', link: istqb },
  {
    name: 'Enterprise Design Thinking Practitioner',
    issuer: 'IBM',
    link: 'https://www.credly.com/badges/aeed950a-53ef-48f4-b607-b56eea150c4a',
  },
];

export const education = [
  {
    school: 'Miva Open University',
    degree: 'Master of Information Technology, online',
    period: 'Dec 2026 to now',
    text: 'Covers digital transformation and innovation, advanced databases, network architecture and protocols, and ethics and legal issues in IT.',
  },
  {
    school: 'University of Benin',
    degree: 'B.Eng, Electrical and Electronic Engineering',
    period: 'Sep 2012 to Aug 2017',
    text: 'Second class upper. For my final project I designed and built a GSM signal jammer.',
  },
];
