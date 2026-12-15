import { notFound } from "next/navigation";

export type ContentProps = Pick<PageProps<"/[[...slug]]">, "searchParams">;

export function searchQuery({ s }: Awaited<ContentProps["searchParams"]>) {
  return (Array.isArray(s) ? s[0] : s)?.trim() || "";
}

type Route = {
  title: string;
  description: string;
  className: string;
  styles: string | null;
  load: () => Promise<React.ComponentType<ContentProps>>;
};

export function getRoute(slug: string[] = []) {
  const path = slug.join("/");
  if (!Object.hasOwn(routes, path)) notFound();
  return routes[path];
}

export const routes: Record<string, Route> = {
  about: {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "author/adnin-hadeer": {
    title: "adnin-hadeer, Author at HNI UAE",
    description: "",
    className: "archive author author-adnin-hadeer author-3 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorAdninHadeer,
  },
  "author/aisel-hni": {
    title: "Aisel hni, Author at HNI UAE",
    description: "",
    className: "archive author author-aisel-hni author-9 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorAiselHni,
  },
  "author/aml-mohammed": {
    title: "Aml Mohammed, Author at HNI UAE",
    description: "",
    className: "archive author author-aml-mohammed author-11 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorAmlMohammed,
  },
  "author/heba-hni": {
    title: "mohamed mabrouk, Author at HNI UAE",
    description: "",
    className: "archive author author-heba-hni author-12 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorHebaHni,
  },
  "author/imholdinguk": {
    title: "imholdingUk, Author at HNI UAE",
    description: "",
    className: "archive author author-imholdinguk author-1 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorImholdinguk,
  },
  "author/mostafaali": {
    title: "IM Company, Author at HNI UAE",
    description: "",
    className: "archive author author-mostafaali author-10 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorMostafaali,
  },
  "author/rana-metwally": {
    title: "rana metwally, Author at HNI UAE",
    description: "",
    className: "archive author author-rana-metwally author-5 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorRanaMetwally,
  },
  "author/shriene": {
    title: "Shriene Sultan, Author at HNI UAE",
    description: "",
    className: "archive author author-shriene author-7 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorShriene,
  },
  "author/tamer": {
    title: "Tamer Eid, Author at HNI UAE",
    description: "",
    className: "archive author author-tamer author-8 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).AuthorTamer,
  },
  awards: {
    title: "HNI Awards & Recognition | Learning and Development UAE",
    description:
      "HNI's awards and recognition, including Visionary of the Year 2025 by Entrepreneur Middle East and best use of technology to drive learning.",
    className: "site-singular page-template-default page page-id-20592 full blog-1 ui-responsive",
    styles: "awards",
    load: async () => (await import("./awards")).Awards,
  },
  blog: {
    title: "HNI Blog | Corporate Training & HR Insights for the UAE",
    description:
      "Insights from HNI on corporate training, leadership development, HR and learning trends for organizations in the UAE and the wider region.",
    className: "blog full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).Blog,
  },
  "blog/10-skills-every-employee-should-master-and-how-corporate-training-makes-it-happen": {
    title: "10 Skills Every Employee Should Master | HNI",
    description:
      "Employees need more than technical expertise. Discover 10 skills every employee should master, from communication and time management to problem-solving.",
    className:
      "site-singular post-template-default single single-post postid-20431 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2024")).Blog10SkillsEveryEmployeeShouldMasterAndHowCorporateTrainingMakesItHappen,
  },
  "blog/4-innovative-training-programs-to-empower-your-new-millennial-employees": {
    title: "4 Training Programs to Empower Millennial Employees | HNI",
    description:
      "Training new hires helps them integrate and contribute. Four training programs for millennial employees, from business etiquette to public speaking.",
    className:
      "site-singular post-template-default single single-post postid-20423 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2024")).Blog4InnovativeTrainingProgramsToEmpowerYourNewMillennialEmployees,
  },
  "blog/advanced-excel-formulas-professionals": {
    title: "20 Advanced Excel Formulas Every Professional Needs | HNI",
    description:
      "20 advanced Excel formulas with examples: XLOOKUP, IFS, TEXTSPLIT, NETWORKDAYS, FILTER, SUMIFS and more, plus when to move to Power BI.",
    className:
      "site-singular post-template-default single single-post postid-24752 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogAdvancedExcelFormulasProfessionals,
  },
  "blog/beyond-the-classroom-how-leadership-training-and-team-building-strengthen-corporate-teams": {
    title: "Leadership Training & Team Building for Stronger Teams | HNI",
    description:
      "Training alone isn't enough. See how team building reinforces leadership training by improving communication, collaboration and quick thinking.",
    className:
      "site-singular post-template-default single single-post postid-20477 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2025"))
        .BlogBeyondTheClassroomHowLeadershipTrainingAndTeamBuildingStrengthenCorporateTeams,
  },
  "blog/build-a-productive-workforce-with-hni": {
    title: "Build a Productive Workforce With HNI Training",
    description:
      "Why do teams keep missing deadlines? From poor planning to unclear ownership, see what holds a workforce back and how to build a productive one.",
    className:
      "site-singular post-template-default single single-post postid-20828 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-jul")).BlogBuildAProductiveWorkforceWithHni,
  },
  "blog/calculating-annual-leave-for-part-time-employees": {
    title: "Annual Leave Calculation UAE: Part-Time Employees Guide | HNI",
    description:
      "Annual leave calculation in the UAE for part-time employees: the prorata formula, worked examples and common mistakes HR teams should avoid.",
    className:
      "site-singular post-template-default single single-post postid-20285 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogCalculatingAnnualLeaveForPartTimeEmployees,
  },
  "blog/companies-with-best-training-and-development-programs-what-sets-them-apart": {
    title: "Best Training Programs: What Sets Them Apart | HNI",
    description:
      "What sets companies with the best training and development programs apart: retaining and empowering talent, building leaders and staying competitive.",
    className:
      "site-singular post-template-default single single-post postid-20424 single-format-standard full blog-1 ui-responsive",
    styles: "blog-companies-with-best-training-and-development-programs-what-sets-them-apart",
    load: async () =>
      (await import("./blog/posts-2025")).BlogCompaniesWithBestTrainingAndDevelopmentProgramsWhatSetsThemApart,
  },
  "blog/conquering-the-stage-how-public-speaking-courses-in-dubai-can-empower-your-team": {
    title: "Public Speaking Courses in Dubai for Your Team | HNI",
    description:
      "Public speaking courses in Dubai go beyond stage fright. See how training tailored to every level helps your team communicate with confidence.",
    className:
      "site-singular post-template-default single single-post postid-20368 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2024")).BlogConqueringTheStageHowPublicSpeakingCoursesInDubaiCanEmpowerYourTeam,
  },
  "blog/corporate-training-myths-busted-what-really-works-in-building-a-great-team": {
    title: "Corporate Training Myths Busted: What Really Works | HNI",
    description:
      "Corporate training myths busted: training is not one-size-fits-all, one workshop is not enough and it is not only for new employees.",
    className:
      "site-singular post-template-default single single-post postid-20442 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2024")).BlogCorporateTrainingMythsBustedWhatReallyWorksInBuildingAGreatTeam,
  },
  "blog/courses-to-take-if-you-aspire-to-become-a-ceo": {
    title: "Courses to Take If You Aspire to Become a CEO | HNI",
    description:
      "Becoming a CEO takes leadership and strategic thinking. Explore courses to take, from business administration and agile management to operations.",
    className:
      "site-singular post-template-default single single-post postid-20493 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2025")).BlogCoursesToTakeIfYouAspireToBecomeACeo,
  },
  "blog/creative-thinking-techniques-at-work": {
    title: "Creative Thinking Techniques for Work: 10 Methods | HNI",
    description:
      "10 creative thinking techniques for work, from brainstorming and SCAMPER to Six Thinking Hats and design thinking sprints, plus culture tips.",
    className:
      "site-singular post-template-default single single-post postid-24750 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogCreativeThinkingTechniquesAtWork,
  },
  "blog/customer-service-skills-frontline-teams": {
    title: "15 Customer Service Skills Every Team Needs | HNI",
    description:
      "15 customer service skills every frontline team needs, with practical examples on listening, empathy, complaints and staying calm under pressure.",
    className:
      "site-singular post-template-default single single-post postid-24751 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogCustomerServiceSkillsFrontlineTeams,
  },
  "blog/employee-onboarding-process-90-day-plan-uae": {
    title: "Employee Onboarding Process: 90-Day Plan | HNI",
    description:
      "Employee onboarding process: a 90-day plan for UAE companies with a copyable checklist, the manager's role and ways to measure onboarding success.",
    className:
      "site-singular post-template-default single single-post postid-24753 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogEmployeeOnboardingProcess90DayPlanUae,
  },
  "blog/from-employee-development-to-business-performance": {
    title: "From Employee Development to Business Performance | HNI",
    description:
      "Signs your company needs L&D consulting, from flat performance to managers who struggle to lead, and how employee development drives results.",
    className:
      "site-singular post-template-default single single-post postid-20787 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-jul")).BlogFromEmployeeDevelopmentToBusinessPerformance,
  },
  "blog/from-employee-to-leader-how-training-bridges-the-gap": {
    title: "From Employee to Leader: How Training Bridges the Gap | HNI",
    description:
      "Becoming a leader takes new skills and a growth mindset. See how corporate training helps employees move from team member to leader.",
    className:
      "site-singular post-template-default single single-post postid-20435 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2024")).BlogFromEmployeeToLeaderHowTrainingBridgesTheGap,
  },
  "blog/from-theory-to-practice-ensuring-real-world-application-of-corporate-training": {
    title: "From Theory to Practice: Applying Corporate Training | HNI",
    description:
      "Training only pays off when it is applied. Explore methods for ensuring practical application of corporate training, and how HNI bridges the gap.",
    className:
      "site-singular post-template-default single single-post postid-20393 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2024")).BlogFromTheoryToPracticeEnsuringRealWorldApplicationOfCorporateTraining,
  },
  "blog/hanan-nagi-a-story-that-makes-egyptian-women-believe-in-more": {
    title: "Hanan Nagi: Helping Egyptian Women Believe in More | HNI",
    description:
      "For many people, she is the Founder and CEO of HNI. She is a leader, a learning and development professional, a speaker, an entrepreneur and a woman who has built a career across the Middle East.",
    className:
      "site-singular post-template-default single single-post postid-24008 single-format-standard full blog-1 ui-responsive",
    styles: "blog-hanan-nagi-a-story-that-makes-egyptian-women-believe-in-more",
    load: async () => (await import("./blog/posts-2026-oct")).BlogHananNagiAStoryThatMakesEgyptianWomenBelieveInMore,
  },
  "blog/hanan-nagi-founder-and-ceo-human-network-international-with-her-team": {
    title: "HNI Launches New Branch in Saudi Arabia",
    description:
      "Dubai-based HNI announces a new branch office in Saudi Arabia, expanding the training and consultancy firm's footprint in the region.",
    className:
      "site-singular post-template-default single single-post postid-20336 single-format-standard full blog-1 ui-responsive",
    styles: "blog-hanan-nagi-founder-and-ceo-human-network-international-with-her-team",
    load: async () =>
      (await import("./blog/posts-2022")).BlogHananNagiFounderAndCeoHumanNetworkInternationalWithHerTeam,
  },
  "blog/high-quality-hr-consultancy-dubai-top-rated-services-for-your-business": {
    title: "HR Consultancy Dubai: Services for Your Business | HNI",
    description:
      "What a high quality HR consultancy in Dubai offers: strategic human resource consulting and core services that help your business adapt.",
    className:
      "site-singular post-template-default single single-post postid-20377 single-format-standard full blog-1 ui-responsive",
    styles: "blog-companies-with-best-training-and-development-programs-what-sets-them-apart",
    load: async () =>
      (await import("./blog/posts-2025")).BlogHighQualityHrConsultancyDubaiTopRatedServicesForYourBusiness,
  },
  "blog/hni-launches-metaverse-training-programme": {
    title: "HNI Launches Metaverse Training Programme",
    description:
      "HNI announces an interactive training course that helps businesses understand the benefits and opportunities of the Metaverse.",
    className:
      "site-singular post-template-default single single-post postid-20322 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2022")).BlogHniLaunchesMetaverseTrainingProgramme,
  },
  "blog/hni-wins-silver-prize-at-employee-happiness-summit-awards": {
    title: "HNI Wins Silver at Employee Happiness Summit Awards",
    description:
      "HNI wins the silver prize at the Employee Happiness Summit & Awards, recognizing the best use of technology to drive learning initiatives.",
    className:
      "site-singular post-template-default single single-post postid-20530 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2023")).BlogHniWinsSilverPrizeAtEmployeeHappinessSummitAwards,
  },
  "blog/how-leadership-hr-and-management-depend-on-each-other": {
    title: "How Leadership, HR and Management Depend on Each Other | HNI",
    description:
      "When work feels heavier than it should, the ecosystem is out of balance. See how leadership, management and HR depend on each other.",
    className:
      "site-singular post-template-default single single-post postid-20364 single-format-standard full blog-1 ui-responsive",
    styles: "blog-how-leadership-hr-and-management-depend-on-each-other",
    load: async () => (await import("./blog/posts-2025")).BlogHowLeadershipHrAndManagementDependOnEachOther,
  },
  "blog/how-to-become-a-confident-public-speaker": {
    title: "How to Become a Confident Public Speaker | HNI",
    description:
      "Public speaking terrifies many people, but mastering it can change your personal and professional life. Learn how to become a confident speaker.",
    className:
      "site-singular post-template-default single single-post postid-20412 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2024")).BlogHowToBecomeAConfidentPublicSpeaker,
  },
  "blog/how-to-build-leadership-development-program": {
    title: "How to Build a Leadership Development Program | HNI",
    description:
      "Build a leadership development program in 7 steps: define capabilities, assess leaders, choose participants, mix learning and measure behaviour change.",
    className:
      "site-singular post-template-default single single-post postid-24749 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogHowToBuildLeadershipDevelopmentProgram,
  },
  "blog/how-to-measure-the-success-of-your-corporate-training-5-key-indicators": {
    title: "How to Measure the Success of Corporate Training | HNI",
    description:
      "Measure the success of your corporate training with 5 key indicators, including employee performance, engagement and feedback.",
    className:
      "site-singular post-template-default single single-post postid-20463 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2025")).BlogHowToMeasureTheSuccessOfYourCorporateTraining5KeyIndicators,
  },
  "blog/how-to-set-up-a-human-resources-department-in-the-uae": {
    title: "How to Set Up an HR Department in the UAE | HNI",
    description:
      "How to set up a human resources department as your business expands: why you need a formal HR function and how to make HR a strategic partner.",
    className:
      "site-singular post-template-default single single-post postid-20385 single-format-standard full blog-1 ui-responsive",
    styles: "blog-companies-with-best-training-and-development-programs-what-sets-them-apart",
    load: async () => (await import("./blog/posts-2025")).BlogHowToSetUpAHumanResourcesDepartmentInTheUae,
  },
  "blog/how-to-write-a-report-on-employee-performance-a-simple-guide-for-managers": {
    title: "How to Write an Employee Performance Report | HNI",
    description:
      "A simple guide for managers on writing employee performance reports: why they matter for feedback, promotions and development.",
    className:
      "site-singular post-template-default single single-post postid-20397 single-format-standard full blog-1 ui-responsive",
    styles: "blog-how-leadership-hr-and-management-depend-on-each-other",
    load: async () =>
      (await import("./blog/posts-2025")).BlogHowToWriteAReportOnEmployeePerformanceASimpleGuideForManagers,
  },
  "blog/innovation-in-training-exploring-the-latest-trends-in-corporate-learning": {
    title: "Corporate Learning Trends: Innovation in Training | HNI",
    description:
      "The latest trends in corporate learning: how VR, AR and AI are changing training and why innovative methods matter for staying ahead.",
    className:
      "site-singular post-template-default single single-post postid-20400 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2024")).BlogInnovationInTrainingExploringTheLatestTrendsInCorporateLearning,
  },
  "blog/leadership-training-in-dubai": {
    title: "Leadership Training in Dubai: What to Know | HNI",
    description:
      "Why leadership training in Dubai and the UAE is a must: build a strong leadership pipeline, sharpen decision-making and improve engagement.",
    className:
      "site-singular post-template-default single single-post postid-20491 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2025")).BlogLeadershipTrainingInDubai,
  },
  "blog/lean-six-sigma-green-belt-guide": {
    title: "Lean Six Sigma Green Belt: Guide & Exam | HNI",
    description:
      "Lean Six Sigma Green Belt guide: the DMAIC method, Yellow vs Green vs Black Belt, the ASQ, IASSC and CSSC exams, and the career value in the UAE.",
    className:
      "site-singular post-template-default single single-post postid-24746 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogLeanSixSigmaGreenBeltGuide,
  },
  "blog/list-of-training-programs-for-employees-development-unlocking-workforce-potential": {
    title: "List of Training Programs for Employee Development | HNI",
    description:
      "A practical list of 25 training programs for employee development in the UAE, from onboarding and leadership to Emirati talent and digital skills.",
    className:
      "site-singular post-template-default single single-post postid-20434 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () =>
      (await import("./blog/posts-2026-nov"))
        .BlogListOfTrainingProgramsForEmployeesDevelopmentUnlockingWorkforcePotential,
  },
  "blog/mastering-time-why-time-management-training-is-essential-for-corporate-success": {
    title: "Why Time Management Training Matters for Business | HNI",
    description:
      "The cost of poor time management, and how time management training transforms teams through prioritization techniques and better focus.",
    className:
      "site-singular post-template-default single single-post postid-20485 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2025")).BlogMasteringTimeWhyTimeManagementTrainingIsEssentialForCorporateSuccess,
  },
  "blog/navigate-the-evolving-landscape-hr-consultancy-training-in-dubai": {
    title: "HR Consultancy & Training in Dubai: What's Changing | HNI",
    description:
      "Why invest in HR consultancy training in Dubai, and how the role of HR consultants is evolving in a fast-changing business environment.",
    className:
      "site-singular post-template-default single single-post postid-20403 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2024")).BlogNavigateTheEvolvingLandscapeHrConsultancyTrainingInDubai,
  },
  "blog/negotiation-skills-business-deals": {
    title: "Negotiation Skills: 10 Techniques for Business | HNI",
    description:
      "Negotiation skills: 10 techniques for better business deals, including BATNA, anchoring, conditional concessions and negotiating in the Gulf.",
    className:
      "site-singular post-template-default single single-post postid-24754 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogNegotiationSkillsBusinessDeals,
  },
  "blog/new-branch-marks-latest-milestone-in-regional-expansion": {
    title: "HNI Opens New Office in Doha, Qatar",
    description:
      "Dubai-headquartered HNI announces the latest milestone in its regional expansion with the launch of a new office in Doha, Qatar.",
    className:
      "site-singular post-template-default single single-post postid-20363 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-apr")).BlogNewBranchMarksLatestMilestoneInRegionalExpansion,
  },
  "blog/page/2": {
    title: "HNI Blog | Corporate Training & HR Insights for the UAE",
    description:
      "Insights from HNI on corporate training, leadership development, HR and learning trends for organizations in the UAE and the wider region.",
    className: "blog paged paged-2 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).BlogPage2,
  },
  "blog/page/3": {
    title: "HNI Blog | Corporate Training & HR Insights for the UAE",
    description:
      "Insights from HNI on corporate training, leadership development, HR and learning trends for organizations in the UAE and the wider region.",
    className: "blog paged paged-3 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).BlogPage2,
  },
  "blog/page/4": {
    title: "HNI Blog | Corporate Training & HR Insights for the UAE",
    description:
      "Insights from HNI on corporate training, leadership development, HR and learning trends for organizations in the UAE and the wider region.",
    className: "blog paged paged-4 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).BlogPage2,
  },
  "blog/page/5": {
    title: "HNI Blog | Corporate Training & HR Insights for the UAE",
    description:
      "Insights from HNI on corporate training, leadership development, HR and learning trends for organizations in the UAE and the wider region.",
    className: "blog paged paged-5 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).BlogPage2,
  },
  "blog/page/6": {
    title: "HNI Blog | Corporate Training & HR Insights for the UAE",
    description:
      "Insights from HNI on corporate training, leadership development, HR and learning trends for organizations in the UAE and the wider region.",
    className: "blog paged paged-6 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).BlogPage2,
  },
  "blog/page/7": {
    title: "HNI Blog | Corporate Training & HR Insights for the UAE",
    description:
      "Insights from HNI on corporate training, leadership development, HR and learning trends for organizations in the UAE and the wider region.",
    className: "blog paged paged-7 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).BlogPage2,
  },
  "blog/page/8": {
    title: "HNI Blog | Corporate Training & HR Insights for the UAE",
    description:
      "Insights from HNI on corporate training, leadership development, HR and learning trends for organizations in the UAE and the wider region.",
    className: "blog paged paged-8 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).BlogPage2,
  },
  "blog/project-management-fundamentals": {
    title: "Project Management Fundamentals: Phases & Tools | HNI",
    description:
      "Project management fundamentals: the five phases, key project roles, Waterfall vs Agile, essential tools and the learning path from CAPM to PMP.",
    className:
      "site-singular post-template-default single single-post postid-24748 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogProjectManagementFundamentals,
  },
  "blog/team-building-activities-for-employees": {
    title: "30 Team Building Activities for Employees | HNI",
    description:
      "30 team building activities for employees: indoor, outdoor and virtual ideas, quick icebreakers, and a step-by-step plan for running a team building day.",
    className:
      "site-singular post-template-default single single-post postid-24745 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogTeamBuildingActivitiesForEmployees,
  },
  "blog/the-best-corporate-training-companies-in-dubai": {
    title: "Best Corporate Training Companies in Dubai: Guide | HNI",
    description:
      "Comparing corporate training companies in Dubai or the UAE? Use this 10-point checklist, key questions and red flags to choose the right training partner.",
    className:
      "site-singular post-template-default single single-post postid-20798 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogTheBestCorporateTrainingCompaniesInDubai,
  },
  "blog/the-capability-gap-growing-inside-uae-organizations": {
    title: "Training Needs Analysis: Closing the Capability Gap | HNI",
    description:
      "How a training needs analysis helps UAE organizations find and close capability gaps: what it is, how to run one, and how it differs from skills gap analysis.",
    className:
      "site-singular post-template-default single single-post postid-20640 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogTheCapabilityGapGrowingInsideUaeOrganizations,
  },
  "blog/the-difference-between-a-busy-manager-and-an-effective-one": {
    title: "Busy Manager vs Effective Manager: The Difference | HNI",
    description:
      "Busy looks productive until you look closer. The difference between a busy manager and an effective one who creates clarity for the team.",
    className:
      "site-singular post-template-default single single-post postid-20345 single-format-standard full blog-1 ui-responsive",
    styles: "blog-how-leadership-hr-and-management-depend-on-each-other",
    load: async () => (await import("./blog/posts-2025")).BlogTheDifferenceBetweenABusyManagerAndAnEffectiveOne,
  },
  "blog/the-emotional-weight-hr-carries-behind-the-scenes": {
    title: "The Emotional Weight HR Carries Behind the Scenes | HNI",
    description:
      "HR carries an emotional load most people never see. A look at the conversations HR has behind the scenes and why HR burnout looks different.",
    className:
      "site-singular post-template-default single single-post postid-20351 single-format-standard full blog-1 ui-responsive",
    styles: "blog-how-leadership-hr-and-management-depend-on-each-other",
    load: async () => (await import("./blog/posts-2025")).BlogTheEmotionalWeightHrCarriesBehindTheScenes,
  },
  "blog/the-future-of-corporate-training-in-uae-staying-ahead-in-a-competitive-market": {
    title: "Future of Corporate Training in UAE: Staying Ahead | HNI",
    description:
      "The growing importance of corporate training in the UAE and the trends shaping it, starting with personalized and adaptive learning.",
    className:
      "site-singular post-template-default single single-post postid-20459 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2025")).BlogTheFutureOfCorporateTrainingInUaeStayingAheadInACompetitiveMarket,
  },
  "blog/the-hidden-costs-of-ineffective-corporate-training-programs": {
    title: "The Hidden Costs of Ineffective Corporate Training | HNI",
    description:
      "Poorly designed training can do more harm than good. The hidden costs of ineffective corporate training: lost productivity and falling morale.",
    className:
      "site-singular post-template-default single single-post postid-20451 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2024")).BlogTheHiddenCostsOfIneffectiveCorporateTrainingPrograms,
  },
  "blog/the-hidden-execution-gap-in-uae-companies": {
    title: "The Hidden Execution Gap in UAE Companies | HNI",
    description:
      "In many UAE organizations, strategy is not the problem. See what the execution gap looks like and where execution starts to break down.",
    className:
      "site-singular post-template-default single single-post postid-20632 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-jun")).BlogTheHiddenExecutionGapInUaeCompanies,
  },
  "blog/the-impact-of-corporate-training-on-employee-morale-and-company-culture": {
    title: "How Corporate Training Affects Employee Morale | HNI",
    description:
      "How corporate training keeps employees motivated and engaged, boosting morale and strengthening company culture.",
    className:
      "site-singular post-template-default single single-post postid-20419 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2024")).BlogTheImpactOfCorporateTrainingOnEmployeeMoraleAndCompanyCulture,
  },
  "blog/the-importance-of-giving-customer-support-training-to-your-employees": {
    title: "Why Customer Support Training Matters for Your Team | HNI",
    description:
      "Providing top-notch products or services is important, but how your team interacts with customers may have a significant impact. This is what your employees will learn in this customer support training.",
    className:
      "site-singular post-template-default single single-post postid-20487 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2025")).BlogTheImportanceOfGivingCustomerSupportTrainingToYourEmployees,
  },
  "blog/the-importance-of-giving-your-team-training-on-digital-awareness": {
    title: "Why Your Team Needs Digital Awareness Training | HNI",
    description:
      "Why digital awareness training matters: help your team adapt to digital transformation and work with more efficiency and productivity.",
    className:
      "site-singular post-template-default single single-post postid-20480 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2025")).BlogTheImportanceOfGivingYourTeamTrainingOnDigitalAwareness,
  },
  "blog/the-learning-revolution-how-corporate-training-is-reshaping-uae-businesses": {
    title: "How Corporate Training Is Reshaping UAE Businesses | HNI",
    description:
      "Why corporate training is more critical than ever for UAE businesses, from rapid shifts in business and technology to employee retention.",
    className:
      "site-singular post-template-default single single-post postid-20456 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2025")).BlogTheLearningRevolutionHowCorporateTrainingIsReshapingUaeBusinesses,
  },
  "blog/the-management-crisis-nobody-talks-about-in-uae-organizations": {
    title: "Management Training in Dubai: The Hidden Crisis | HNI",
    description:
      "Managers in UAE organizations are under more pressure than ever. The signs of a hidden management crisis, and what management training in Dubai should cover.",
    className:
      "site-singular post-template-default single single-post postid-20655 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogTheManagementCrisisNobodyTalksAboutInUaeOrganizations,
  },
  "blog/the-new-role-of-corporate-learning-in-the-uae": {
    title: "Corporate Learning in the UAE: Beyond Training | HNI",
    description:
      "How corporate learning in the UAE is shifting from one-off training programs to capability architecture, and what it means for HR and L&D leaders.",
    className:
      "site-singular post-template-default single single-post postid-20652 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogTheNewRoleOfCorporateLearningInTheUae,
  },
  "blog/the-perfect-balance-how-corporate-training-and-team-building-strengthen-your-workforce": {
    title: "Corporate Training and Team Building: The Balance | HNI",
    description:
      "Why corporate training alone isn't enough, the role of team building in corporate development and the top team building activities to try.",
    className:
      "site-singular post-template-default single single-post postid-20472 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2025"))
        .BlogThePerfectBalanceHowCorporateTrainingAndTeamBuildingStrengthenYourWorkforce,
  },
  "blog/the-power-of-soft-skills-emotional-intelligence-and-communication-in-corporate-success": {
    title: "The Power of Soft Skills in Corporate Success | HNI",
    description:
      "The power of soft skills: why emotional intelligence matters and why communication is the glue that holds teams together.",
    className:
      "site-singular post-template-default single single-post postid-20407 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2024"))
        .BlogThePowerOfSoftSkillsEmotionalIntelligenceAndCommunicationInCorporateSuccess,
  },
  "blog/the-power-of-team-building-getaways": {
    title: "The Power of Team Building Getaways | HNI",
    description:
      "What teams can learn during team building getaways in Dubai: communication under pressure, trust, accountability and problem-solving.",
    className:
      "site-singular post-template-default single single-post postid-20801 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-jul")).BlogThePowerOfTeamBuildingGetaways,
  },
  "blog/the-right-training-companies-in-dubai": {
    title: "Choosing the Right Training Companies in Dubai | HNI",
    description:
      "Dubai's market moves fast, workplaces are diverse and competition is high. See how to choose the right training companies in Dubai.",
    className:
      "site-singular post-template-default single single-post postid-20831 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-jul")).BlogTheRightTrainingCompaniesInDubai,
  },
  "blog/time-and-attendance-policy-for-employees-a-simple-guide-for-better-workplaces": {
    title: "Time and Attendance Policy: UAE HR Guide + Template | HNI",
    description:
      "How to write a time and attendance policy for UAE employees: working hours, lateness, absence, hybrid work, disciplinary steps and a free template.",
    className:
      "site-singular post-template-default single single-post postid-20414 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () =>
      (await import("./blog/posts-2026-nov")).BlogTimeAndAttendancePolicyForEmployeesASimpleGuideForBetterWorkplaces,
  },
  "blog/top-corporate-training-companies-dubai-uae": {
    title: "Top Corporate Training Companies in Dubai & UAE | HNI",
    description:
      "Compare the top corporate training companies in Dubai and the UAE for 2027: what they offer, delivery formats and what to ask before you hire a provider.",
    className:
      "site-singular post-template-default single single-post postid-24744 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogTopCorporateTrainingCompaniesDubaiUae,
  },
  "blog/training-programs-project-management": {
    title: "Project Management Training Programs | HNI Blog",
    description:
      "Signs your company needs a time management reset, such as deadlines that keep moving, and what a reset means for teams in Dubai.",
    className:
      "site-singular post-template-default single single-post postid-20821 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-jul")).BlogTrainingProgramsProjectManagement,
  },
  "blog/training-your-team-like-a-pro-tips-from-the-experts": {
    title: "Training Your Team Like a Pro: Expert Tips | HNI",
    description:
      "Train your team like a pro: identify clear objectives, customize your training programs and blend theory with practical learning.",
    className:
      "site-singular post-template-default single single-post postid-20446 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2024")).BlogTrainingYourTeamLikeAProTipsFromTheExperts,
  },
  "blog/turning-employee-development-into-business-growth": {
    title: "Turning Employee Development Into Business Growth | HNI",
    description:
      "Employees are more than resources. The cost of ignoring your people, from poor communication to lost motivation, and how development drives growth.",
    className:
      "site-singular post-template-default single single-post postid-20794 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-jul")).BlogTurningEmployeeDevelopmentIntoBusinessGrowth,
  },
  "blog/types-of-leadership-styles": {
    title: "Types of Leadership: 8 Styles and When to Use Them | HNI",
    description:
      "8 types of leadership and when each works, from transformational and servant to situational leadership, with tips to find your own style.",
    className:
      "site-singular post-template-default single single-post postid-24755 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogTypesOfLeadershipStyles,
  },
  "blog/what-actually-changes-inside-a-company-after-real-corporate-training": {
    title: "Benefits of Corporate Training & How to Measure ROI | HNI",
    description:
      "What really changes inside a company after effective corporate training, and how to measure training ROI so programs deliver results you can see.",
    className:
      "site-singular post-template-default single single-post postid-20649 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () =>
      (await import("./blog/posts-2026-nov")).BlogWhatActuallyChangesInsideACompanyAfterRealCorporateTraining,
  },
  "blog/what-ceos-regret-the-most-about-corporate-trainings": {
    title: "What CEOs Regret Most About Corporate Training | HNI",
    description:
      "What CEOs regret most about corporate training, from lack of alignment with business goals to ignoring team-specific needs.",
    className:
      "site-singular post-template-default single single-post postid-20437 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2024")).BlogWhatCeosRegretTheMostAboutCorporateTrainings,
  },
  "blog/what-does-an-hr-consultant-do": {
    title: "What Does an HR Consultant Do? Services & Costs | HNI",
    description:
      "What does an HR consultant do? Learn the core services, how HR consulting projects work, what they cost in the UAE and when to hire one.",
    className:
      "site-singular post-template-default single single-post postid-24747 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-dec")).BlogWhatDoesAnHrConsultantDo,
  },
  "blog/what-is-the-role-of-a-human-resource-manager-in-an-organization": {
    title: "Role of a Human Resource Manager in an Organization | HNI",
    description:
      "What is the role of a human resource manager in an organization? Key responsibilities, skills and the strategic impact of HR managers, explained for UAE teams.",
    className:
      "site-singular post-template-default single single-post postid-20391 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogWhatIsTheRoleOfAHumanResourceManagerInAnOrganization,
  },
  "blog/when-leadership-is-silent": {
    title: "When Leadership Is Silent: Actions Speak Louder | HNI",
    description:
      "In leadership, silence is never empty. See what teams learn when leaders don't speak up, and why actions create culture faster than words.",
    className:
      "site-singular post-template-default single single-post postid-20324 single-format-standard full blog-1 ui-responsive",
    styles: "blog-how-leadership-hr-and-management-depend-on-each-other",
    load: async () => (await import("./blog/posts-2025")).BlogWhenLeadershipIsSilent,
  },
  "blog/why-business-writing-is-the-cornerstone-of-professional-success": {
    title: "Why Business Writing Matters for Professional Success | HNI",
    description:
      "Why business writing is the cornerstone of professional success: the art of clear communication and a stronger professional image.",
    className:
      "site-singular post-template-default single single-post postid-20471 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2025")).BlogWhyBusinessWritingIsTheCornerstoneOfProfessionalSuccess,
  },
  "blog/why-busy-teams-still-fall-behind": {
    title: "Why Busy Teams Still Fall Behind | HNI",
    description:
      "Why busy teams in the UAE still fall behind: how poor time management leads to missed deadlines, delayed approvals and repeated follow-ups.",
    className:
      "site-singular post-template-default single single-post postid-20815 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/posts-2026-jul")).BlogWhyBusyTeamsStillFallBehind,
  },
  "blog/why-corporate-training-in-abu-dhabi-is-the-new-competitive-advantage": {
    title: "Corporate Training in Abu Dhabi: The New Advantage | HNI",
    description:
      "Abu Dhabi's market is changing fast. See what makes corporate training in Abu Dhabi different and why hiring alone is not enough.",
    className:
      "site-singular post-template-default single single-post postid-20810 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2026-jul")).BlogWhyCorporateTrainingInAbuDhabiIsTheNewCompetitiveAdvantage,
  },
  "blog/why-corporate-training-is-the-key-to-thriving-in-the-uaes-business-landscape": {
    title: "Why Corporate Training Is Key to Thriving in the UAE | HNI",
    description:
      "Why corporate training is key in the UAE's rapidly evolving business landscape, and how the rise of digital transformation raises the stakes.",
    className:
      "site-singular post-template-default single single-post postid-20447 single-format-standard full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () =>
      (await import("./blog/posts-2025")).BlogWhyCorporateTrainingIsTheKeyToThrivingInTheUaesBusinessLandscape,
  },
  "blog/why-employees-leave-even-when-companies-invest-in-training": {
    title: "Employee Retention Strategies Beyond Training | HNI",
    description:
      "Why employees leave even when companies invest in training, and the employee retention strategies that work: career paths, better managers, real growth.",
    className:
      "site-singular post-template-default single single-post postid-20646 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogWhyEmployeesLeaveEvenWhenCompaniesInvestInTraining,
  },
  "blog/why-fast-growing-uae-companies-suddenly-outgrow-their-leaders": {
    title: "Leadership Development for Fast-Growing UAE Companies | HNI",
    description:
      "Why fast-growing UAE companies outgrow their leaders, the early warning signs, and how leadership development keeps leadership in step with growth.",
    className:
      "site-singular post-template-default single single-post postid-20667 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogWhyFastGrowingUaeCompaniesSuddenlyOutgrowTheirLeaders,
  },
  "blog/why-hr-in-dubai-is-no-longer-just-hr": {
    title: "Strategic HR in Dubai: Why HR Is No Longer Just HR | HNI",
    description:
      "HR in Dubai is shifting from administration to strategic HR. What strategic HR means, why it matters for UAE organizations, and how HR builds capability.",
    className:
      "site-singular post-template-default single single-post postid-20664 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogWhyHrInDubaiIsNoLongerJustHr,
  },
  "blog/why-leadership-and-management-development-must-work-together": {
    title: "Leadership and Management Development Programs | HNI",
    description:
      "Why a leadership development program should build management skills too, and how combining both helps UAE organizations turn strategy into results.",
    className:
      "site-singular post-template-default single single-post postid-20643 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () => (await import("./blog/posts-2026-nov")).BlogWhyLeadershipAndManagementDevelopmentMustWorkTogether,
  },
  "blog/why-most-leadership-training-in-dubai-fails-to-change-organizations": {
    title: "Leadership Training in Dubai: Why It Fails & What Works | HNI",
    description:
      "Why leadership training in Dubai often fails to change organizations, and what effective programs do differently: strategy links, coaching and follow-up.",
    className:
      "site-singular post-template-default single single-post postid-20661 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () =>
      (await import("./blog/posts-2026-nov")).BlogWhyMostLeadershipTrainingInDubaiFailsToChangeOrganizations,
  },
  "blog/why-some-corporate-training-programs-transform-companies-while-others-are-forgotten-in-weeks": {
    title: "Corporate Training Programs That Transform Companies | HNI",
    description:
      "Why some corporate training programs transform companies while others are forgotten within weeks, and what effective programs do differently.",
    className:
      "site-singular post-template-default single single-post postid-20658 single-format-standard full blog-1 ui-responsive",
    styles: "blog-calculating-annual-leave-for-part-time-employees",
    load: async () =>
      (await import("./blog/posts-2026-nov"))
        .BlogWhySomeCorporateTrainingProgramsTransformCompaniesWhileOthersAreForgottenInWeeks,
  },
  "category/blog": {
    title: "Blog Archives - HNI UAE",
    description: "",
    className: "archive category category-blog category-1 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).CategoryBlog,
  },
  "category/home": {
    title: "Home Archives - HNI UAE",
    description: "",
    className: "archive category category-home category-457 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./blog/archives")).CategoryHome,
  },
  contact: {
    title: "Contact HNI | Corporate Training Company in UAE",
    description:
      "Get in touch with HNI. Clients can ask about training and development solutions, and consultants and trainers can apply to work with us.",
    className: "site-singular page-template-default page page-id-6574 full blog-1 ui-responsive",
    styles: "contact",
    load: async () => (await import("./contact")).Contact,
  },
  gallery: {
    title: "HNI Gallery | Training Programs and Events in Pictures",
    description:
      "Browse the HNI gallery: moments from our training programs, workshops, team building activities and events.",
    className: "site-singular page-template-default page page-id-8528 full blog-1 ui-responsive",
    styles: "gallery",
    load: async () => (await import("./media")).Gallery,
  },
  "get-in-touch": {
    title: "Contact HNI | Corporate Training Company in UAE",
    description:
      "Get in touch with HNI. Clients can ask about training and development solutions, and consultants and trainers can apply to work with us.",
    className: "site-singular page-template-default page page-id-6574 full blog-1 ui-responsive",
    styles: "contact",
    load: async () => (await import("./contact")).Contact,
  },
  "": {
    title: "Best Corporate Training Companies In UAE | HNI",
    description:
      "Develop your passion in your career and learn new skills in HNI, one of the best corporate learning companies in UAE.",
    className: "home site-singular page-template-default page page-id-21785 full blog-1 ui-responsive",
    styles: "home",
    load: async () => (await import("./home")).Home,
  },
  "join-us": {
    title: "HNI Vacancies and Professional Development Opportunities - HNI UAE",
    description:
      "Explore exciting HNI vacancies and join a team that fosters collaboration, learning, and professional growth.",
    className: "site-singular page-template-default page page-id-8651 full blog-1 ui-responsive",
    styles: "join-us",
    load: async () => (await import("./contact")).JoinUs,
  },
  member: {
    title: "Member Archive - HNI UAE",
    description: "",
    className: "archive post-type-archive post-type-archive-member full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./team")).Member,
  },
  "member_cat/advisors": {
    title: "Advisors Archives - HNI UAE",
    description: "",
    className: "archive tax-member_cat term-advisors term-262 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./team")).MemberCatAdvisors,
  },
  "member_cat/ceo": {
    title: "CEO Archives - HNI UAE",
    description: "",
    className: "archive tax-member_cat term-ceo term-260 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./team")).MemberCatCeo,
  },
  "member/abdullah-alduraywish": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/andrew-mayo": {
    title: "Andrew Mayo, Board Advisor | HNI",
    description:
      "Andrew Mayo, Board Advisor at HNI, has many years of experience developing people and organizations, including as a Leader of Learning.",
    className: "site-singular member-template-default single single-member postid-10527 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./team")).MemberAndrewMayo,
  },
  "member/engy-barakat": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/hanan-nagi": {
    title: "Hanan Nagi, Founder & CEO | HNI",
    description:
      "Hanan Nagi, CEO of HNI, is a renowned expert in human resources and learning and development with over 20 years of experience.",
    className: "site-singular member-template-default single single-member postid-2517 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./team")).MemberHananNagi,
  },
  "member/heba-mohamed": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/hosam-fawzy": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/marwa-samy": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/marwan-aboleila": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/maryam-elgaby": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/menna-nashaat": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/mona-shaheen": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/nermin-abdelnaser": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  "member/nevine-mohamed": {
    title: "HNI: Human Network International",
    description:
      "Discover HNI's story & our passion for excellence and unwavering commitment. Join us on a journey of trust and success. Elevate your expectations with HNI.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    styles: "about",
    load: async () => (await import("./about")).About,
  },
  news: {
    title: "HNI News | Company Updates and Announcements",
    description: "The latest news from HNI: company updates, new offices, awards and announcements.",
    className: "site-singular page-template-default page page-id-8498 full blog-1 ui-responsive",
    styles: "news",
    load: async () => (await import("./media")).News,
  },
  "our-clients": {
    title: "Our Clients | 350+ Organizations Trust HNI",
    description:
      "Join 350+ clients who trust HNI for corporate training and learning and development solutions across the UAE and the region.",
    className: "site-singular page-template-default page page-id-10969 full blog-1 ui-responsive",
    styles: "our-clients",
    load: async () => (await import("./our-clients")).OurClients,
  },
  "our-offices": {
    title: "Our Offices | HNI's offices across Egypt, UAE, KSA, and Qatar",
    description:
      "Empower your workforce across the region! HNI offers accessible corporate training solutions with offices across Egypt, the UAE, KSA, and Qatar",
    className: "site-singular page-template-default page page-id-8618 full blog-1 ui-responsive",
    styles: "our-offices",
    load: async () => (await import("./our-offices")).OurOffices,
  },
  podcast: {
    title: "HNI Podcast | Watch and Listen to Every Episode",
    description: "The HNI Podcast: episodes featuring Nicholas Ashkar, Hanan Nagi, Moe Ash and more guests.",
    className: "site-singular page-template-default page page-id-20287 full blog-1 ui-responsive",
    styles: "podcast",
    load: async () => (await import("./media")).Podcast,
  },
  "project-management": {
    title: "Project Management Fundamentals Course | HNI",
    description:
      "Project Management Fundamentals: a project management basics course on how to plan, run and control a project from start to finish.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8130 full blog-1 ui-responsive",
    styles: "project-management",
    load: async () => (await import("./about")).ProjectManagement,
  },
  search: {
    title: "Search - HNI UAE",
    description: "",
    className: "search search-results full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./search")).Search,
  },
  service: {
    title: "Learning & Development Services in UAE | HNI",
    description:
      "Explore HNI's learning and development services in the UAE: HR consultancy, coaching, e-learning, assessment centers, team building and more.",
    className: "archive post-type-archive post-type-archive-service full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./catalog")).Service,
  },
  "service/assessment-centers": {
    title: "Assessment & Development Centers in UAE | HNI",
    description:
      "HNI assessment centers help organizations assess talent with more clarity, fairness and confidence. Assessment and development centres in the UAE.",
    className:
      "site-singular service-template-default single single-service postid-8740 single-format-standard full blog-1 ui-responsive",
    styles: "service-assessment-centers",
    load: async () => (await import("./service/assessment-centers")).ServiceAssessmentCenters,
  },
  "service/coaching": {
    title: "Executive Coaching in Dubai & UAE | HNI",
    description:
      "Executive coaching in Dubai and the UAE from HNI. We help leaders, managers and high-potential employees build clearer thinking and leadership impact.",
    className:
      "site-singular service-template-default single single-service postid-6907 single-format-standard full blog-1 ui-responsive",
    styles: "service-coaching",
    load: async () => (await import("./service/coaching")).ServiceCoaching,
  },
  "service/content-design-and-gamifications": {
    title: "Training Content Design & Gamification Services | HNI",
    description:
      "HNI designs learning content and gamified experiences that make training easier to understand, practice and remember. Gamification services in the UAE.",
    className:
      "site-singular service-template-default single single-service postid-6874 single-format-standard full blog-1 ui-responsive",
    styles: "service-content-design-and-gamifications",
    load: async () => (await import("./service/content-design-and-gamifications")).ServiceContentDesignAndGamifications,
  },
  "service/e-learning": {
    title: "E-Learning Solutions for Companies in UAE | HNI",
    description:
      "HNI builds e-learning solutions around real business needs: digital training that is easy to access, simple to follow and useful on the job.",
    className:
      "site-singular service-template-default single single-service postid-6817 single-format-standard full blog-1 ui-responsive",
    styles: "service-e-learning",
    load: async () => (await import("./service/e-learning")).ServiceELearning,
  },
  "service/hr-consulting": {
    title: "HR Consultancy in Dubai & UAE | HR Consulting Services | HNI",
    description:
      "HR consultancy in Dubai and the UAE. HNI's HR consulting services cover competency frameworks, performance management, succession and workforce planning.",
    className:
      "site-singular service-template-default single single-service postid-6779 single-format-standard full blog-1 ui-responsive",
    styles: "service-hr-consulting",
    load: async () => (await import("./service/hr-consulting")).ServiceHrConsulting,
  },
  "service/ld-academy": {
    title: "L&D Academy | Build Your Corporate Academy | HNI",
    description:
      "HNI helps large organizations set up their own internal learning, sales or leadership academies, partnering with you through the entire process.",
    className:
      "site-singular service-template-default single single-service postid-6859 single-format-standard full blog-1 ui-responsive",
    styles: "service-ld-academy",
    load: async () => (await import("./service/ld-academy")).ServiceLdAcademy,
  },
  "service/onboarding-programs": {
    title: "Employee Onboarding Programs in UAE | HNI",
    description:
      "Employee onboarding programs from HNI that help new hires feel welcomed, guided and ready to start with confidence. Build an onboarding process that works.",
    className:
      "site-singular service-template-default single single-service postid-6913 single-format-standard full blog-1 ui-responsive",
    styles: "service-onboarding-programs",
    load: async () => (await import("./service/onboarding-programs")).ServiceOnboardingPrograms,
  },
  "service/page/2": {
    title: "Learning & Development Services in UAE | HNI",
    description:
      "Explore HNI's learning and development services in the UAE: HR consultancy, coaching, e-learning, assessment centers, team building and more.",
    className:
      "archive paged post-type-archive post-type-archive-service paged-2 post-type-paged-2 full blog-1 ui-responsive",
    styles: "author-adnin-hadeer",
    load: async () => (await import("./catalog")).ServicePage2,
  },
  "service/team-building": {
    title: "Team Building Activities in Dubai & UAE | HNI",
    description:
      "Team building activities and retreats in Dubai and the UAE. HNI helps teams strengthen connections, build trust and improve collaboration.",
    className:
      "site-singular service-template-default single single-service postid-6924 single-format-standard full blog-1 ui-responsive",
    styles: "service-team-building",
    load: async () => (await import("./service/team-building")).ServiceTeamBuilding,
  },
  "service/training-needs-analysis": {
    title: "Training Needs Analysis (TNA) Services in UAE | HNI",
    description:
      "Training needs analysis from HNI: know what your teams really need to learn before you build the course, and base training on real skill gaps.",
    className:
      "site-singular service-template-default single single-service postid-20781 single-format-standard full blog-1 ui-responsive",
    styles: "service-training-needs-analysis",
    load: async () => (await import("./service/training-needs-analysis")).ServiceTrainingNeedsAnalysis,
  },
  "service/youth-camps": {
    title: "Youth Camps & Skills Programs for Young Learners | HNI",
    description:
      "HNI youth camps combine interactive workshops and hands-on activities that help young learners build communication, teamwork and presentation skills.",
    className:
      "site-singular service-template-default single single-service postid-20728 single-format-standard full blog-1 ui-responsive",
    styles: "service-youth-camps",
    load: async () => (await import("./service/youth-camps")).ServiceYouthCamps,
  },
  signatureprograms: {
    title: "HNI Signature Tracks | Leadership Development Programs UAE",
    description:
      "Explore HNI Signature Tracks: leadership development programs and skill-building journeys designed for organizations across the UAE and GCC.",
    className: "archive post-type-archive post-type-archive-signatureprograms full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).Signature,
  },
  "signatureprograms/emerging-leaders-program": {
    title: "Emerging Leaders Program in UAE | HNI",
    description:
      "HNI's Emerging Leaders Program prepares your next generation of leaders to move from managing tasks to leading people. Built for UAE organizations.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8233 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-emerging-leaders-program",
    load: async () => (await import("./signature/tracks")).SignatureEmergingLeadersProgram,
  },
  "signatureprograms/emotion-in-motion-emotional-intelligence": {
    title: "Emotional Intelligence Training | Emotion in Motion | HNI",
    description:
      "Emotion in Motion is HNI's emotional intelligence training, building self-awareness, emotional control and stronger workplace relationships.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-20980 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-emotion-in-motion-emotional-intelligence",
    load: async () => (await import("./signature/tracks")).SignatureEmotionInMotionEmotionalIntelligence,
  },
  "signatureprograms/finance-simplified-finance-for-non-financials": {
    title: "Finance for Non Finance Managers | Finance Simplified | HNI",
    description:
      "Finance Simplified: finance for non finance managers. Learn to read the numbers, manage resources and make confident business decisions with HNI.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21067 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-finance-simplified-finance-for-non-financials",
    load: async () => (await import("./signature/tracks")).SignatureFinanceSimplifiedFinanceForNonFinancials,
  },
  "signatureprograms/first-time-managers": {
    title: "First Time Manager Training in UAE | HNI",
    description:
      "First time manager training from HNI that turns strong individual contributors into managers who set clear expectations and lead with confidence.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8254 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-first-time-managers",
    load: async () => (await import("./signature/tracks")).SignatureFirstTimeManagers,
  },
  "signatureprograms/first-time-supervisors": {
    title: "Supervisory Skills Training for New Supervisors | HNI",
    description:
      "Supervisory skills training for first-time supervisors. Build the confidence to set expectations, uphold standards and lead a team with HNI.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8369 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-first-time-supervisors",
    load: async () => (await import("./signature/tracks")).SignatureFirstTimeSupervisors,
  },
  "signatureprograms/fresh-graduates-development": {
    title: "Graduate Development Program in UAE | HNI",
    description:
      "HNI's graduate development program helps fresh graduates build the workplace skills, mindset and confidence to perform from day one.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8349 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-fresh-graduates-development",
    load: async () => (await import("./signature/development")).SignatureFreshGraduatesDevelopment,
  },
  "signatureprograms/hni-connect-communication-skills": {
    title: "Communication Skills Course in UAE | HNI Connect",
    description:
      "HNI Connect is a communication skills course that helps teams build understanding, influence decisions and create stronger workplace connections.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-20954 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-hni-connect-communication-skills",
    load: async () => (await import("./signature/workshops")).SignatureHniConnectCommunicationSkills,
  },
  "signatureprograms/job-readiness-program": {
    title: "Job Readiness Program for Graduates | HNI",
    description:
      "HNI's Job Readiness Program equips graduates and job seekers with the skills and confidence to stand out in today's competitive job market.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8376 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-job-readiness-program",
    load: async () => (await import("./signature/tracks")).SignatureJobReadinessProgram,
  },
  "signatureprograms/leadership-development": {
    title: "Leadership Development Program in UAE | HNI",
    description:
      "A leadership development program that turns capable managers into leaders your organization can rely on, blending digital learning and workshops.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8205 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-leadership-development",
    load: async () => (await import("./signature/development")).SignatureLeadershipDevelopment,
  },
  "signatureprograms/leadership-with-ai": {
    title: "AI Leadership Training | Leadership with AI | HNI",
    description:
      "Leadership with AI: HNI's AI leadership training for GCC middle managers, building the confidence to lead teams in an AI-driven business.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8262 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-leadership-with-ai",
    load: async () => (await import("./signature/tracks")).SignatureLeadershipWithAi,
  },
  "signatureprograms/masterclass-train-the-trainer": {
    title: "Train the Trainer Course | TOT Masterclass | HNI",
    description:
      "HNI's TOT Masterclass is a train the trainer course that builds the skills trainers need to turn subject expertise into real learning.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21070 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-masterclass-train-the-trainer",
    load: async () => (await import("./signature/tracks")).SignatureMasterclassTrainTheTrainer,
  },
  "signatureprograms/page/2": {
    title: "HNI Signature Tracks | Leadership Development Programs UAE",
    description:
      "Explore HNI Signature Tracks: leadership development programs and skill-building journeys designed for organizations across the UAE and GCC.",
    className:
      "archive paged post-type-archive post-type-archive-signatureprograms paged-2 post-type-paged-2 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).SignaturePage2,
  },
  "signatureprograms/page/3": {
    title: "HNI Signature Tracks | Leadership Development Programs UAE",
    description:
      "Explore HNI Signature Tracks: leadership development programs and skill-building journeys designed for organizations across the UAE and GCC.",
    className:
      "archive paged post-type-archive post-type-archive-signatureprograms paged-3 post-type-paged-3 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).SignaturePage3,
  },
  "signatureprograms/performance-management-masterclass": {
    title: "Performance Management Training Masterclass | HNI",
    description:
      "Performance management training from HNI: a practical approach to goal-setting, feedback and performance conversations all year round.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21042 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-performance-management-masterclass",
    load: async () => (await import("./signature/tracks")).SignaturePerformanceManagementMasterclass,
  },
  "signatureprograms/project-management-masterclass": {
    title: "Project Management Course | PM Masterclass | HNI",
    description:
      "HNI's Project Management Masterclass is a project management course giving professionals practical tools to plan, run and deliver every project.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21064 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-project-management-masterclass",
    load: async () => (await import("./signature/tracks")).SignatureProjectManagementMasterclass,
  },
  "signatureprograms/sell-smart-sales-skills": {
    title: "Sales Training Program | Sell Smart | HNI",
    description:
      "Sell Smart is HNI's sales training program. Learn to uncover what customers really need, build trust in every conversation and win more business.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21055 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-sell-smart-sales-skills",
    load: async () => (await import("./signature/workshops")).SignatureSellSmartSalesSkills,
  },
  "signatureprograms/strategix-strategic-planning": {
    title: "Strategic Planning Course | Strategix | HNI",
    description:
      "Strategix is HNI's strategic planning course, helping professionals turn strategic thinking into clear priorities, practical plans and action.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21034 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-strategix-strategic-planning",
    load: async () => (await import("./signature/tracks")).SignatureStrategixStrategicPlanning,
  },
  "signatureprograms/the-coach-craft-coaching-skills": {
    title: "Coaching Skills Training | The Coach Craft | HNI",
    description:
      "The Coach Craft: coaching skills training that helps managers develop their teams through powerful questions and meaningful conversations.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21037 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-the-coach-craft-coaching-skills",
    load: async () => (await import("./signature/workshops")).SignatureTheCoachCraftCoachingSkills,
  },
  "signatureprograms/the-deal-makers-negotiation-skills": {
    title: "Negotiation Skills Course | The Deal Makers | HNI",
    description:
      "The Deal Makers is HNI's negotiation skills course. Learn to negotiate with confidence, protect your interests and reach agreements that last.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21060 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-the-deal-makers-negotiation-skills",
    load: async () => (await import("./signature/workshops")).SignatureTheDealMakersNegotiationSkills,
  },
  "signatureprograms/the-leaderverse-leadership-skills": {
    title: "Leadership Course | The Leaderverse | HNI",
    description:
      "The Leaderverse is a leadership course from HNI that gives professionals a practical framework to adapt their leadership style to any situation.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21031 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-the-leaderverse-leadership-skills",
    load: async () => (await import("./signature/workshops")).SignatureTheLeaderverseLeadershipSkills,
  },
  "signatureprograms/the-power-of-we-teamwork": {
    title: "Teamwork Training | The Power of We | HNI",
    description:
      "The Power of We: teamwork training that builds trust, improves collaboration and helps your teams perform better together. Delivered by HNI.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21021 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-the-power-of-we-teamwork",
    load: async () => (await import("./signature/tracks")).SignatureThePowerOfWeTeamwork,
  },
  "signatureprograms/the-service-code-customer-service-skills": {
    title: "Customer Service Training | The Service Code | HNI",
    description:
      "The Service Code is HNI's customer service training, turning everyday customer interactions into experiences that build trust and loyalty.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21049 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-the-service-code-customer-service-skills",
    load: async () => (await import("./signature/workshops")).SignatureTheServiceCodeCustomerServiceSkills,
  },
  "signatureprograms/the-shift-change-management-leading-change": {
    title: "Change Management Training | The Shift | HNI",
    description:
      "The Shift: change management training that equips your teams to navigate transitions, embrace new ways of working and keep performance on track.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21024 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-the-shift-change-management-leading-change",
    load: async () => (await import("./signature/tracks")).SignatureTheShiftChangeManagementLeadingChange,
  },
  "signatureprograms/the-solutionist-problem-solving-decision-making": {
    title: "Problem Solving Training | The Solutionist | HNI",
    description:
      "The Solutionist: problem solving training and decision-making tools your teams can apply to everyday business challenges. Delivered by HNI.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21010 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-the-solutionist-problem-solving-decision-making",
    load: async () => (await import("./signature/tracks")).SignatureTheSolutionistProblemSolvingDecisionMaking,
  },
  "signatureprograms/the-spark-creativity-innovation": {
    title: "Creativity & Innovation Training | The Spark | HNI",
    description:
      "The Spark: creativity and innovation training that gives your teams practical creative thinking skills to generate better ideas.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21004 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-the-spark-creativity-innovation",
    load: async () => (await import("./signature/tracks")).SignatureTheSparkCreativityInnovation,
  },
  "signatureprograms/time-wise-time-management": {
    title: "Time Management Training | Time Wise | HNI",
    description:
      "Time Wise is HNI's time management training, giving your people practical tools to prioritize better, manage their workload and stay focused.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21018 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-time-wise-time-management",
    load: async () => (await import("./signature/tracks")).SignatureTimeWiseTimeManagement,
  },
  "signatureprograms/voice-up-presentation-skills": {
    title: "Presentation Skills Training | Voice Up | HNI",
    description:
      "Voice Up: presentation skills training that builds the clarity, presence and confidence to deliver ideas that move people to action.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-20994 single-format-standard full blog-1 ui-responsive",
    styles: "signatureprograms-voice-up-presentation-skills",
    load: async () => (await import("./signature/workshops")).SignatureVoiceUpPresentationSkills,
  },
  "thank-you": {
    title: "Thank You - HNI UAE",
    description: "",
    className: "site-singular page-template-default page page-id-24548 full blog-1 ui-responsive",
    styles: "thank-you",
    load: async () => (await import("./contact")).ThankYou,
  },
  "training-programs": {
    title: "Corporate Training Courses in Dubai & UAE | HNI",
    description:
      "Browse HNI's corporate training courses in Dubai and across the UAE: leadership, AI, business skills, project management and more.",
    className: "archive post-type-archive post-type-archive-trainingprograms full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingPrograms,
  },
  "training-programs/advanced-level": {
    title: "Advanced Level Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-advanced-level term-471 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsAdvancedLevel,
  },
  "training-programs/basic-level": {
    title: "Basic Level Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-basic-level term-472 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBasicLevel,
  },
  "training-programs/business-skills": {
    title: "Business Skills Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-business-skills term-479 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBusinessSkills,
  },
  "training-programs/business-skills/administration-skills": {
    title: "Administration Skills Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-administration-skills term-488 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBusinessSkillsAdministrationSkills,
  },
  "training-programs/business-skills/business-skills": {
    title: "Business Skills Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-business-skills term-479 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBusinessSkillsBusinessSkills,
  },
  "training-programs/business-skills/business-skills/page/2": {
    title: "Business Skills Archives - Page 2 of 2 - HNI UAE",
    description: "",
    className: "archive paged tax-training-programs term-business-skills term-479 paged-2 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBusinessSkillsBusinessSkillsPage2,
  },
  "training-programs/business-skills/customer-service": {
    title: "Customer Service Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-customer-service term-492 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBusinessSkillsCustomerService,
  },
  "training-programs/business-skills/ms-office": {
    title: "Ms Office Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-ms-office term-495 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBusinessSkillsMsOffice,
  },
  "training-programs/business-skills/page/2": {
    title: "Business Skills Archives - Page 2 of 2 - HNI UAE",
    description: "",
    className: "archive paged tax-training-programs term-business-skills term-479 paged-2 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBusinessSkillsPage2,
  },
  "training-programs/business-skills/sales-marketing": {
    title: "Sales & Marketing Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-sales-marketing term-494 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsBusinessSkillsSalesMarketing,
  },
  "training-programs/intermediate-level": {
    title: "Intermediate Level Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-intermediate-level term-473 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsIntermediateLevel,
  },
  "training-programs/management-leadership": {
    title: "Management & Leadership Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-management-leadership term-475 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadership,
  },
  "training-programs/management-leadership/human-resource": {
    title: "Human Resource Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-human-resource term-480 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadershipHumanResource,
  },
  "training-programs/management-leadership/leadership-management": {
    title: "Leadership & Management Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-leadership-management term-481 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadershipLeadershipManagement,
  },
  "training-programs/management-leadership/operational-excellence": {
    title: "Operational Excellence Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-operational-excellence term-482 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadershipOperationalExcellence,
  },
  "training-programs/management-leadership/page/2": {
    title: "Management & Leadership Archives - Page 2 of 3 - HNI UAE",
    description: "",
    className:
      "archive paged tax-training-programs term-management-leadership term-475 paged-2 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadershipPage2,
  },
  "training-programs/management-leadership/page/3": {
    title: "Management & Leadership Archives - Page 3 of 3 - HNI UAE",
    description: "",
    className:
      "archive paged tax-training-programs term-management-leadership term-475 paged-3 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadershipPage3,
  },
  "training-programs/management-leadership/procurement-management": {
    title: "Procurement Management Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-procurement-management term-483 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadershipProcurementManagement,
  },
  "training-programs/management-leadership/project-management": {
    title: "Project Management Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-project-management term-484 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadershipProjectManagement,
  },
  "training-programs/management-leadership/team-development": {
    title: "Team Development Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-team-development term-485 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsManagementLeadershipTeamDevelopment,
  },
  "training-programs/professional-development": {
    title: "Professional Development Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-professional-development term-476 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsProfessionalDevelopment,
  },
  "training-programs/professional-development/digital-awareness": {
    title: "Digital Awareness Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-digital-awareness term-486 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsProfessionalDevelopmentDigitalAwareness,
  },
  "training-programs/professional-development/interpersonal-skills": {
    title: "Interpersonal Skills Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-interpersonal-skills term-487 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsProfessionalDevelopmentInterpersonalSkills,
  },
  "training-programs/professional-development/page/2": {
    title: "Professional Development Archives - Page 2 of 2 - HNI UAE",
    description: "",
    className:
      "archive paged tax-training-programs term-professional-development term-476 paged-2 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsProfessionalDevelopmentPage2,
  },
  "training-programs/professional-development/quality-management": {
    title: "Quality Management Archives - HNI UAE",
    description: "",
    className: "archive tax-training-programs term-quality-management term-489 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsProfessionalDevelopmentQualityManagement,
  },
  "training-programs/workshops": {
    title: "Workshops Archives - HNI UAE",
    description:
      "Hands-on corporate workshops by HNI in the UAE, including AI programs at basic, intermediate and advanced levels. Explore the workshops for your team.",
    className: "archive tax-training-programs term-workshops term-477 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsWorkshops,
  },
  "training-programs/workshops/ai-programs": {
    title: "AI Programs Archives - HNI UAE",
    description:
      "AI training programs for UAE teams, from basic AI awareness to advanced use cases. Explore HNI's AI workshops by level and plan training for your organisation.",
    className: "archive tax-training-programs term-ai-programs term-478 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsWorkshopsAiPrograms,
  },
  "training-programs/workshops/ai-programs/page/2": {
    title: "AI Programs Archives - Page 2 of 2 - HNI UAE",
    description:
      "AI training programs for UAE teams, from basic AI awareness to advanced use cases. Explore HNI's AI workshops by level and plan training for your organisation.",
    className: "archive paged tax-training-programs term-ai-programs term-478 paged-2 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsWorkshopsAiProgramsPage2,
  },
  "training-programs/workshops/page/2": {
    title: "Workshops Archives - Page 2 of 2 - HNI UAE",
    description:
      "Hands-on corporate workshops by HNI in the UAE, including AI programs at basic, intermediate and advanced levels. Explore the workshops for your team.",
    className: "archive paged tax-training-programs term-workshops term-477 paged-2 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).TrainingProgramsWorkshopsPage2,
  },
  trainingprograms: {
    title: "Corporate Training Courses in Dubai & UAE | HNI",
    description:
      "Browse HNI's corporate training courses in Dubai and across the UAE: leadership, AI, business skills, project management and more.",
    className: "archive post-type-archive post-type-archive-trainingprograms full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).Course,
  },
  "trainingprograms/accountability-and-agility": {
    title: "Accountability and Agility Training | HNI",
    description:
      "Accountability training that builds a culture where people take ownership of their work, follow through on commitments and adapt to change.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8159 full blog-1 ui-responsive",
    styles: "trainingprograms-accountability-and-agility",
    load: async () => (await import("./training/interpersonal-skills")).CourseAccountabilityAndAgility,
  },
  "trainingprograms/administration-skills": {
    title: "Office Administration Courses in UAE | HNI",
    description:
      "Explore HNI's office administration courses and administration management programs, tailored for organizations across the UAE and GCC.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11125 full blog-1 ui-responsive",
    styles: "trainingprograms-administration-skills",
    load: async () => (await import("./training/overview")).CourseAdministrationSkills,
  },
  "trainingprograms/advance-ms-excel": {
    title: "Advanced Excel Course in Dubai & UAE | HNI",
    description:
      "Advanced Excel course from HNI. Build the skills to analyze data, streamline complex tasks and create more efficient, accurate spreadsheets.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7836 full blog-1 ui-responsive",
    styles: "trainingprograms-advance-ms-excel",
    load: async () => (await import("./training/ms-office")).CourseAdvanceMsExcel,
  },
  "trainingprograms/agile-mindset": {
    title: "Agile Mindset Training for Teams | HNI",
    description:
      "Agile mindset training that helps your teams stay open to new ideas, respond calmly to changing conditions and work with flexibility.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8225 full blog-1 ui-responsive",
    styles: "trainingprograms-agile-mindset",
    load: async () => (await import("./training/interpersonal-skills")).CourseAgileMindset,
  },
  "trainingprograms/agile-project-management": {
    title: "Agile Project Management Course | HNI",
    description:
      "Agile project management course from HNI covering core concepts, roles and how to run projects the agile way. Practical and workplace-focused.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8147 full blog-1 ui-responsive",
    styles: "trainingprograms-agile-project-management",
    load: async () => (await import("./training/project-management")).CourseAgileProjectManagement,
  },
  "trainingprograms/ai-champion-masterclass": {
    title: "AI Champion Masterclass | AI Training | HNI",
    description:
      "AI Champion Masterclass: turn your organization's informal AI go-to person into a defined role with the skills to support colleagues.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20952 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-champion-masterclass",
    load: async () => (await import("./training/advanced-level")).CourseAiChampionMasterclass,
  },
  "trainingprograms/ai-for-everyone": {
    title: "AI for Everyone | AI Training for Employees | HNI",
    description:
      "AI for Everyone is hands-on AI training that closes the AI confidence gap and gives every employee in your GCC workforce a solid start.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20882 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-for-everyone",
    load: async () => (await import("./training/basic-level")).CourseAiForEveryone,
  },
  "trainingprograms/ai-for-hr": {
    title: "AI for HR Course | AI in Hiring | HNI",
    description:
      "AI for HR: help your HR team use AI to support hiring decisions while spotting potential bias. Practical AI training for HR teams in the GCC.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20928 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-for-hr",
    load: async () => (await import("./training/intermediate-level")).CourseAiForHr,
  },
  "trainingprograms/ai-for-leaders": {
    title: "AI for Leaders | AI Course for Business Leaders | HNI",
    description:
      "AI for Leaders: build the leadership capability to make confident AI decisions, align teams and move from experiments to real adoption.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20906 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-for-leaders",
    load: async () => (await import("./training/basic-level")).CourseAiForLeaders,
  },
  "trainingprograms/ai-for-productivity": {
    title: "AI for Productivity Training | HNI",
    description:
      "AI for Productivity training helps your teams use everyday AI tools to streamline daily tasks, cut wasted time and work more productively.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20896 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-for-productivity",
    load: async () => (await import("./training/basic-level")).CourseAiForProductivity,
  },
  "trainingprograms/ai-in-big-data-analytics": {
    title: "AI in Big Data Analytics Course | HNI",
    description:
      "AI in Big Data Analytics: a big data analytics course on building machine learning pipelines that meet GCC data requirements.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20947 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-in-big-data-analytics",
    load: async () => (await import("./training/advanced-level")).CourseAiInBigDataAnalytics,
  },
  "trainingprograms/ai-risk-bias-model-governance": {
    title: "AI Risk, Bias & Model Governance Training | HNI",
    description:
      "AI Risk, Bias & Model Governance training: build the oversight your AI models need to hold up under a GCC regulator's audit.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20950 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-risk-bias-model-governance",
    load: async () => (await import("./training/advanced-level")).CourseAiRiskBiasModelGovernance,
  },
  "trainingprograms/ai-skills-for-business": {
    title: "AI Skills for Business | AI for Business Course | HNI",
    description:
      "AI Skills for Business: an AI for business course that takes your workforce from AI-generated drafts to polished, business-ready output.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20901 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-skills-for-business",
    load: async () => (await import("./training/basic-level")).CourseAiSkillsForBusiness,
  },
  "trainingprograms/ai-strategy-for-boards-c-suite": {
    title: "AI Strategy Course for Boards & C-Suite | HNI",
    description:
      "AI Strategy for Boards & C-Suite: an AI strategy course built around the questions boards and executives actually have to answer.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20943 full blog-1 ui-responsive",
    styles: "trainingprograms-ai-strategy-for-boards-c-suite",
    load: async () => (await import("./training/advanced-level")).CourseAiStrategyForBoardsCSuite,
  },
  "trainingprograms/artificial-intelligence-in-marketing-and-events": {
    title: "AI in Marketing and Events Course | HNI",
    description:
      "AI in Marketing and Events: equip your teams to use AI for faster content and planning without losing brand voice or cultural fit.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20937 full blog-1 ui-responsive",
    styles: "trainingprograms-artificial-intelligence-in-marketing-and-events",
    load: async () =>
      (await import("./training/intermediate-level")).CourseArtificialIntelligenceInMarketingAndEvents,
  },
  "trainingprograms/be-the-coach": {
    title: "Coaching and Mentoring Training | Be The Coach | HNI",
    description:
      "Be The Coach: coaching and mentoring training that builds the skills managers need to guide their people and give feedback that lands.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7684 full blog-1 ui-responsive",
    styles: "trainingprograms-be-the-coach",
    load: async () => (await import("./training/human-resource")).CourseBeTheCoach,
  },
  "trainingprograms/bpmn-2-0-for-process-automation": {
    title: "BPMN 2.0 Training for Process Automation | HNI",
    description:
      "BPMN 2.0 training for process automation. Learn to model processes with notation that holds up when it meets real automation.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20945 full blog-1 ui-responsive",
    styles: "trainingprograms-bpmn-2-0-for-process-automation",
    load: async () => (await import("./training/advanced-level")).CourseBpmn20ForProcessAutomation,
  },
  "trainingprograms/build-a-collaborative-team": {
    title: "Build a Collaborative Team | Team Training | HNI",
    description:
      "Build a Collaborative Team: help managers build teams that work well together, with clear roles, strong trust and real collaboration.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7789 full blog-1 ui-responsive",
    styles: "trainingprograms-build-a-collaborative-team",
    load: async () => (await import("./training/leadership-management")).CourseBuildACollaborativeTeam,
  },
  "trainingprograms/business-acumen": {
    title: "Business Acumen Training for Professionals | HNI",
    description:
      "Business acumen training that helps professionals see the bigger picture, understand how the business works and make better decisions.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7645 full blog-1 ui-responsive",
    styles: "trainingprograms-business-acumen",
    load: async () => (await import("./training/business-skills")).CourseBusinessAcumen,
  },
  "trainingprograms/business-coping-with-change": {
    title: "Coping With Change at Work | Business Training | HNI",
    description:
      "Business Coping With Change: help your people understand their reactions to change, move past resistance and stay effective at work.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8086 full blog-1 ui-responsive",
    styles: "trainingprograms-business-coping-with-change",
    load: async () => (await import("./training/interpersonal-skills")).CourseBusinessCopingWithChange,
  },
  "trainingprograms/business-etiquette": {
    title: "Business Etiquette Training in UAE | HNI",
    description:
      "Business etiquette training that develops the professional communication, conduct and interpersonal skills to represent your organization.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7695 full blog-1 ui-responsive",
    styles: "trainingprograms-business-etiquette",
    load: async () => (await import("./training/administration-skills")).CourseBusinessEtiquette,
  },
  "trainingprograms/business-process-reengineering": {
    title: "Business Process Reengineering Training | HNI",
    description:
      "Business process reengineering training: learn to redesign processes, remove unnecessary complexity and improve efficiency.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8081 full blog-1 ui-responsive",
    styles: "trainingprograms-business-process-reengineering",
    load: async () => (await import("./training/management-leadership")).CourseBusinessProcessReengineering,
  },
  "trainingprograms/business-skills": {
    title: "Business Skills Courses in UAE | HNI",
    description:
      "Explore HNI's business skills courses: practical training programs that build the core capabilities professionals need, across the UAE and GCC.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11129 full blog-1 ui-responsive",
    styles: "trainingprograms-business-skills",
    load: async () => (await import("./training/overview")).CourseBusinessSkills,
  },
  "trainingprograms/business-writing": {
    title: "Business Writing Course in UAE | HNI",
    description:
      "Business writing course from HNI. Build clear, professional writing skills that help your teams communicate ideas, information and decisions.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7702 full blog-1 ui-responsive",
    styles: "trainingprograms-business-writing",
    load: async () => (await import("./training/administration-skills")).CourseBusinessWriting,
  },
  "trainingprograms/career-development-and-succession-planning": {
    title: "Succession Planning & Career Development Training | HNI",
    description:
      "Career development and succession planning training: build a clear approach to developing your people so critical roles are always covered.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7512 full blog-1 ui-responsive",
    styles: "trainingprograms-career-development-and-succession-planning",
    load: async () =>
      (await import("./training/human-resource")).CourseCareerDevelopmentAndSuccessionPlanning,
  },
  "trainingprograms/collaboration-and-teamwork": {
    title: "Collaboration and Teamwork Training | HNI",
    description:
      "Collaboration and Teamwork training that helps teams break down silos, build trust across departments and work together more effectively.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8150 full blog-1 ui-responsive",
    styles: "trainingprograms-collaboration-and-teamwork",
    load: async () => (await import("./training/interpersonal-skills")).CourseCollaborationAndTeamwork,
  },
  "trainingprograms/conflict-handling-master": {
    title: "Conflict Resolution Training | Conflict Handling | HNI",
    description:
      "Conflict Handling Master: conflict resolution training to address conflict early, choose the right resolution style and move forward.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8123 full blog-1 ui-responsive",
    styles: "trainingprograms-conflict-handling-master",
    load: async () => (await import("./training/overview")).CourseConflictHandlingMaster,
  },
  "trainingprograms/contract-management": {
    title: "Contract Management Training in UAE | HNI",
    description:
      "Contract management training from HNI. Build the skills to manage contracts across their full lifecycle, starting from supplier selection.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8090 full blog-1 ui-responsive",
    styles: "trainingprograms-contract-management",
    load: async () => (await import("./training/management-leadership")).CourseContractManagement,
  },
  "trainingprograms/contract-negotiation": {
    title: "Contract Negotiation Course | HNI",
    description:
      "Contract negotiation course for procurement teams. Develop the negotiation skills to prepare properly and reach stronger agreements.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8109 full blog-1 ui-responsive",
    styles: "trainingprograms-contract-negotiation",
    load: async () => (await import("./training/management-leadership")).CourseContractNegotiation,
  },
  "trainingprograms/creativity-and-innovation": {
    title: "Creativity and Innovation Training | HNI",
    description:
      "Creativity and innovation training that helps your teams think beyond familiar approaches, develop fresh ideas and put them into practice.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7674 full blog-1 ui-responsive",
    styles: "trainingprograms-creativity-and-innovation",
    load: async () => (await import("./training/business-skills")).CourseCreativityAndInnovation,
  },
  "trainingprograms/crisis-management": {
    title: "Crisis Management Course in UAE | HNI",
    description:
      "Crisis management course from HNI. Prepare your organization to respond to a crisis with a clear plan and controlled communication.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7952 full blog-1 ui-responsive",
    styles: "trainingprograms-crisis-management",
    load: async () => (await import("./training/leadership-management")).CourseCrisisManagement,
  },
  "trainingprograms/critical-and-analytical-thinking": {
    title: "Critical & Analytical Thinking Training | HNI",
    description:
      "Critical thinking training that develops the ability to assess information objectively, question assumptions and make well-reasoned decisions.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7734 full blog-1 ui-responsive",
    styles: "trainingprograms-critical-and-analytical-thinking",
    load: async () => (await import("./training/business-skills")).CourseCriticalAndAnalyticalThinking,
  },
  "trainingprograms/customer-experience": {
    title: "Customer Experience Training in UAE | HNI",
    description:
      "Customer experience training that helps your teams design end-to-end customer journeys and move beyond basic service.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7779 full blog-1 ui-responsive",
    styles: "trainingprograms-customer-experience",
    load: async () => (await import("./training/customer-service")).CourseCustomerExperience,
  },
  "trainingprograms/data-analysis-ai-integration": {
    title: "Data Analysis Course with AI Integration | HNI",
    description:
      "Data Analysis & AI Integration: a data analysis course that takes teams from raw data to reliable insights faster, with AI used responsibly.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20939 full blog-1 ui-responsive",
    styles: "trainingprograms-data-analysis-ai-integration",
    load: async () => (await import("./training/intermediate-level")).CourseDataAnalysisAiIntegration,
  },
  "trainingprograms/data-driven-decision-making": {
    title: "Data Driven Decision Making Course | HNI",
    description:
      "Data driven decision making course: help your teams read data properly, separate signal from noise and base everyday decisions on evidence.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7890 full blog-1 ui-responsive",
    styles: "trainingprograms-data-driven-decision-making",
    load: async () => (await import("./training/leadership-management")).CourseDataDrivenDecisionMaking,
  },
  "trainingprograms/delegation-and-empowerment": {
    title: "Delegation and Empowerment Training | HNI",
    description:
      "Delegation and Empowerment training that helps managers delegate with confidence and choose the right person for each task.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7931 full blog-1 ui-responsive",
    styles: "trainingprograms-delegation-and-empowerment",
    load: async () => (await import("./training/leadership-management")).CourseDelegationAndEmpowerment,
  },
  "trainingprograms/design-thinking": {
    title: "Design Thinking Course in UAE | HNI",
    description:
      "Design thinking course from HNI. Equip your teams to understand real user needs, explore better ideas and turn them into workable solutions.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7553 full blog-1 ui-responsive",
    styles: "trainingprograms-design-thinking",
    load: async () => (await import("./training/business-skills")).CourseDesignThinking,
  },
  "trainingprograms/digital-awareness": {
    title: "Digital Skills Training in UAE | HNI",
    description:
      "Explore HNI's digital skills training: programs that build digital awareness and confidence with workplace technology across the UAE and GCC.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10923 full blog-1 ui-responsive",
    styles: "trainingprograms-digital-awareness",
    load: async () => (await import("./training/overview")).CourseDigitalAwareness,
  },
  "trainingprograms/digital-marketing": {
    title: "Digital Marketing Course in Dubai & UAE | HNI",
    description:
      "Digital marketing course from HNI. Build the digital marketing skills to reach the right audiences and run campaigns that deliver results.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7872 full blog-1 ui-responsive",
    styles: "trainingprograms-digital-marketing",
    load: async () => (await import("./training/business-skills")).CourseDigitalMarketing,
  },
  "trainingprograms/driving-an-agile-organization": {
    title: "Driving an Agile Organization | Agility Training | HNI",
    description:
      "Driving an Agile Organization: help your organization work in a more agile way, with faster decisions and teams that adapt to change.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7967 full blog-1 ui-responsive",
    styles: "trainingprograms-driving-an-agile-organization",
    load: async () => (await import("./training/management-leadership")).CourseDrivingAnAgileOrganization,
  },
  "trainingprograms/effective-communication": {
    title: "Effective Communication Training | HNI",
    description:
      "Effective communication training that builds the skills your teams need to express ideas clearly, listen well and work better together.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7756 full blog-1 ui-responsive",
    styles: "trainingprograms-effective-communication",
    load: async () => (await import("./training/interpersonal-skills")).CourseEffectiveCommunication,
  },
  "trainingprograms/effective-meetings": {
    title: "Effective Meetings Training | HNI",
    description:
      "Effective Meetings training: help your teams run more focused meetings, communicate clearly and make decisions efficiently.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7728 full blog-1 ui-responsive",
    styles: "trainingprograms-effective-meetings",
    load: async () => (await import("./training/administration-skills")).CourseEffectiveMeetings,
  },
  "trainingprograms/emotional-intelligence": {
    title: "Emotional Intelligence Course in UAE | HNI",
    description:
      "Emotional intelligence course that helps your teams understand their own emotions, read others accurately and build stronger relationships.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8062 full blog-1 ui-responsive",
    styles: "trainingprograms-emotional-intelligence",
    load: async () => (await import("./training/interpersonal-skills")).CourseEmotionalIntelligence,
  },
  "trainingprograms/emotionally-intelligent-leader": {
    title: "Emotional Intelligence for Leaders | HNI",
    description:
      "Emotional intelligence for leaders: help your leaders understand and manage emotions, read their teams accurately and lead with empathy.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7722 full blog-1 ui-responsive",
    styles: "trainingprograms-emotionally-intelligent-leader",
    load: async () => (await import("./training/leadership-management")).CourseEmotionallyIntelligentLeader,
  },
  "trainingprograms/feasibility-study": {
    title: "Feasibility Study Course | HNI",
    description:
      "Feasibility study course from HNI. Build the skills to assess whether a project is worth doing, starting with market and technical analysis.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7960 full blog-1 ui-responsive",
    styles: "trainingprograms-feasibility-study",
    load: async () => (await import("./training/management-leadership")).CourseFeasibilityStudy,
  },
  "trainingprograms/hni-ai-programs": {
    title: "AI Courses in Dubai & UAE | AI Training | HNI",
    description:
      "AI training built for the way GCC organizations actually work. Explore HNI's AI courses in Dubai and the UAE for every level of your workforce.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20837 full blog-1 ui-responsive",
    styles: "trainingprograms-hni-ai-programs",
    load: async () => (await import("./training/overview")).CourseHniAiPrograms,
  },
  "trainingprograms/human-ai-collaboration": {
    title: "Human-AI Collaboration Training | HNI",
    description:
      "Human-AI Collaboration: turn AI into a practical partner by helping your teams decide what to automate and what stays with people.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20923 full blog-1 ui-responsive",
    styles: "trainingprograms-human-ai-collaboration",
    load: async () => (await import("./training/intermediate-level")).CourseHumanAiCollaboration,
  },
  "trainingprograms/human-resource": {
    title: "HR Courses in Dubai & UAE | HNI",
    description:
      "Explore HNI's HR courses in Dubai and across the UAE: human resource training programs tailored to your organization's people and goals.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10829 full blog-1 ui-responsive",
    styles: "trainingprograms-human-resource",
    load: async () => (await import("./training/overview")).CourseHumanResource,
  },
  "trainingprograms/impressive-presenter": {
    title: "Presentation Training | Impressive Presenter | HNI",
    description:
      "Impressive Presenter: presentation training that develops the confidence and skills to communicate ideas clearly and engage any audience.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7884 full blog-1 ui-responsive",
    styles: "trainingprograms-impressive-presenter",
    load: async () => (await import("./training/interpersonal-skills")).CourseImpressivePresenter,
  },
  "trainingprograms/instructional-design-content-development": {
    title: "Instructional Design Course | HNI",
    description:
      "Instructional design course from HNI. Develop the skills to build training content with clear objectives and engaging learning activities.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7632 full blog-1 ui-responsive",
    styles: "trainingprograms-instructional-design-content-development",
    load: async () => (await import("./training/human-resource")).CourseInstructionalDesignContentDevelopment,
  },
  "trainingprograms/intermediate-ms-excel": {
    title: "Intermediate Excel Course in Dubai & UAE | HNI",
    description:
      "Intermediate Excel course in Dubai and the UAE. Strengthen your skills to work more confidently with data, formulas and functions.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7854 full blog-1 ui-responsive",
    styles: "trainingprograms-intermediate-ms-excel",
    load: async () => (await import("./training/business-skills")).CourseIntermediateMsExcel,
  },
  "trainingprograms/interpersonal-skills": {
    title: "Soft Skills Training in UAE | Interpersonal Skills | HNI",
    description:
      "Explore HNI's soft skills training: interpersonal skills programs that help teams across the UAE communicate, collaborate and perform.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10932 full blog-1 ui-responsive",
    styles: "trainingprograms-interpersonal-skills",
    load: async () => (await import("./training/overview")).CourseInterpersonalSkills,
  },
  "trainingprograms/intro-to-claude": {
    title: "Intro to Claude | Claude AI Training | HNI",
    description:
      "Intro to Claude: give your teams a practical way to use Claude for reviewing, analyzing and working with long, complex documents.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20908 full blog-1 ui-responsive",
    styles: "trainingprograms-intro-to-claude",
    load: async () => (await import("./training/basic-level")).CourseIntroToClaude,
  },
  "trainingprograms/intro-to-digital-transformation": {
    title: "Digital Transformation Training | Intro Course | HNI",
    description:
      "Intro to Digital Transformation training: give your teams a clear view of what digital transformation involves and the technology behind it.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7905 full blog-1 ui-responsive",
    styles: "trainingprograms-intro-to-digital-transformation",
    load: async () => (await import("./training/digital-awareness")).CourseIntroToDigitalTransformation,
  },
  "trainingprograms/introduction-to-ai-in-financial-services": {
    title: "AI in Financial Services | Intro Course | HNI",
    description:
      "Introduction to AI in Financial Services: practical AI skills for financial teams working with sensitive, regulated data in the GCC.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20935 full blog-1 ui-responsive",
    styles: "trainingprograms-introduction-to-ai-in-financial-services",
    load: async () =>
      (await import("./training/intermediate-level")).CourseIntroductionToAiInFinancialServices,
  },
  "trainingprograms/key-account-management": {
    title: "Key Account Management Training | HNI",
    description:
      "Key account management training that develops the skills to manage high-value accounts and strengthen long-term client relationships.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7866 full blog-1 ui-responsive",
    styles: "trainingprograms-key-account-management",
    load: async () => (await import("./training/business-skills")).CourseKeyAccountManagement,
  },
  "trainingprograms/lead-the-change": {
    title: "Lead The Change | Change Leadership Training | HNI",
    description:
      "Lead The Change: equip your leaders to guide people through organizational change, handle resistance and keep teams engaged.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7922 full blog-1 ui-responsive",
    styles: "trainingprograms-lead-the-change",
    load: async () => (await import("./training/leadership-management")).CourseLeadTheChange,
  },
  "trainingprograms/leadership-management": {
    title: "Leadership Courses in Dubai & UAE | HNI",
    description:
      "Explore HNI's leadership courses in Dubai and across the UAE: leadership and management training for every level of your organization.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10845 full blog-1 ui-responsive",
    styles: "trainingprograms-leadership-management",
    load: async () => (await import("./training/overview")).CourseLeadershipManagement,
  },
  "trainingprograms/leadership-skills": {
    title: "Leadership Training in Dubai & UAE | HNI",
    description:
      "Leadership training in Dubai and the UAE. Build the core leadership skills managers need to adapt their style, delegate and develop teams.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7691 full blog-1 ui-responsive",
    styles: "trainingprograms-leadership-skills",
    load: async () => (await import("./training/leadership-management")).CourseLeadershipSkills,
  },
  "trainingprograms/leading-ai-change-management": {
    title: "Leading AI Change Management Training | HNI",
    description:
      "Leading AI Change Management: equip leaders with practical tools to understand resistance, communicate change and make AI adoption stick.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20941 full blog-1 ui-responsive",
    styles: "trainingprograms-leading-ai-change-management",
    load: async () => (await import("./training/intermediate-level")).CourseLeadingAiChangeManagement,
  },
  "trainingprograms/managing-difficult-conversations": {
    title: "Difficult Conversations Training for Managers | HNI",
    description:
      "Difficult conversations training that gives managers a practical way to handle the conversations they avoid and stay calm under pressure.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8108 full blog-1 ui-responsive",
    styles: "trainingprograms-managing-difficult-conversations",
    load: async () => (await import("./training/interpersonal-skills")).CourseManagingDifficultConversations,
  },
  "trainingprograms/motivating-and-influencing-others": {
    title: "Motivating and Influencing Others Training | HNI",
    description:
      "Motivating and Influencing Others: build the influencing and motivation skills that help professionals bring people with them.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7899 full blog-1 ui-responsive",
    styles: "trainingprograms-motivating-and-influencing-others",
    load: async () => (await import("./training/leadership-management")).CourseMotivatingAndInfluencingOthers,
  },
  "trainingprograms/ms-office": {
    title: "MS Office Courses in UAE | Excel & PowerPoint | HNI",
    description:
      "Explore HNI's MS Office courses in the UAE, including Excel and PowerPoint training that builds practical skills for everyday work.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11121 full blog-1 ui-responsive",
    styles: "trainingprograms-ms-office",
    load: async () => (await import("./training/overview")).CourseMsOffice,
  },
  "trainingprograms/ms-powerpoint": {
    title: "PowerPoint Training in UAE | HNI",
    description:
      "PowerPoint training from HNI. Build practical skills to create clear, engaging presentations and communicate your ideas with impact.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8341 full blog-1 ui-responsive",
    styles: "trainingprograms-ms-powerpoint",
    load: async () => (await import("./training/business-skills")).CourseMsPowerpoint,
  },
  "trainingprograms/office-management": {
    title: "Office Management Course in UAE | HNI",
    description:
      "Office management course that builds the practical skills office managers need to organize priorities and keep operations running smoothly.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7768 full blog-1 ui-responsive",
    styles: "trainingprograms-office-management",
    load: async () => (await import("./training/administration-skills")).CourseOfficeManagement,
  },
  "trainingprograms/operational-excellence-list": {
    title: "Operational Excellence & Operations Courses | HNI",
    description:
      "Explore HNI's operational excellence and operations management courses, promoting efficiency, quality and ongoing improvement.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10878 full blog-1 ui-responsive",
    styles: "trainingprograms-operational-excellence-list",
    load: async () => (await import("./training/overview")).CourseOperationalExcellenceList,
  },
  "trainingprograms/operational-excellence": {
    title: "Operational Excellence Course | HNI",
    description:
      "Operational excellence course from HNI. Build a practical understanding of how operations drive performance and where efficiency is won.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8064 full blog-1 ui-responsive",
    styles: "trainingprograms-operational-excellence",
    load: async () => (await import("./training/management-leadership")).CourseOperationalExcellence,
  },
  "trainingprograms/page/2": {
    title: "Corporate Training Courses in Dubai & UAE | HNI",
    description:
      "Browse HNI's corporate training courses in Dubai and across the UAE: leadership, AI, business skills, project management and more.",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-2 post-type-paged-2 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).CoursePage2,
  },
  "trainingprograms/page/3": {
    title: "Corporate Training Courses in Dubai & UAE | HNI",
    description:
      "Browse HNI's corporate training courses in Dubai and across the UAE: leadership, AI, business skills, project management and more.",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-3 post-type-paged-3 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).CoursePage3,
  },
  "trainingprograms/page/4": {
    title: "Corporate Training Courses in Dubai & UAE | HNI",
    description:
      "Browse HNI's corporate training courses in Dubai and across the UAE: leadership, AI, business skills, project management and more.",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-4 post-type-paged-4 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).CoursePage4,
  },
  "trainingprograms/page/5": {
    title: "Corporate Training Courses in Dubai & UAE | HNI",
    description:
      "Browse HNI's corporate training courses in Dubai and across the UAE: leadership, AI, business skills, project management and more.",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-5 post-type-paged-5 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).CoursePage5,
  },
  "trainingprograms/page/6": {
    title: "Corporate Training Courses in Dubai & UAE | HNI",
    description:
      "Browse HNI's corporate training courses in Dubai and across the UAE: leadership, AI, business skills, project management and more.",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-6 post-type-paged-6 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).CoursePage6,
  },
  "trainingprograms/page/7": {
    title: "Corporate Training Courses in Dubai & UAE | HNI",
    description:
      "Browse HNI's corporate training courses in Dubai and across the UAE: leadership, AI, business skills, project management and more.",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-7 post-type-paged-7 full blog-1 ui-responsive",
    styles: null,
    load: async () => (await import("./catalog")).CoursePage7,
  },
  "trainingprograms/performance-management": {
    title: "Performance Management Course for Managers | HNI",
    description:
      "Performance management course that gives managers a practical approach to setting clear goals and managing performance with confidence.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7578 full blog-1 ui-responsive",
    styles: "trainingprograms-performance-management",
    load: async () => (await import("./training/human-resource")).CoursePerformanceManagement,
  },
  "trainingprograms/personal-branding": {
    title: "Personal Branding Course | HNI",
    description:
      "Personal branding course that helps professionals define how they want to be known and build a credible personal brand.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7818 full blog-1 ui-responsive",
    styles: "trainingprograms-personal-branding",
    load: async () => (await import("./training/leadership-management")).CoursePersonalBranding,
  },
  "trainingprograms/power-bi": {
    title: "Power BI Course in Dubai & UAE | HNI",
    description:
      "Power BI course from HNI. Build practical Power BI skills to connect your data sources, shape and model data, and report with confidence.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7842 full blog-1 ui-responsive",
    styles: "trainingprograms-power-bi",
    load: async () => (await import("./training/digital-awareness")).CoursePowerBi,
  },
  "trainingprograms/powerful-negotations": {
    title: "Negotiation Training | Powerful Negotiations | HNI",
    description:
      "Powerful Negotiations: practical negotiation training that helps your teams communicate confidently and reach better agreements.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7622 full blog-1 ui-responsive",
    styles: "trainingprograms-powerful-negotations",
    load: async () => (await import("./training/business-skills")).CoursePowerfulNegotations,
  },
  "trainingprograms/problem-solving-and-decision-making": {
    title: "Problem Solving and Decision Making Course | HNI",
    description:
      "Problem solving and decision making course that develops the structured thinking to get to the root of a problem and weigh the options.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7812 full blog-1 ui-responsive",
    styles: "trainingprograms-problem-solving-and-decision-making",
    load: async () => (await import("./training/interpersonal-skills")).CourseProblemSolvingAndDecisionMaking,
  },
  "trainingprograms/process-management": {
    title: "Business Process Management Course | HNI",
    description:
      "Business process management course: build a clear, efficient approach to managing business processes and improving how work gets done.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8321 full blog-1 ui-responsive",
    styles: "trainingprograms-process-management",
    load: async () => (await import("./training/professional-development")).CourseProcessManagement,
  },
  "trainingprograms/procurement-management": {
    title: "Procurement Courses in UAE | HNI",
    description:
      "Explore HNI's procurement courses in the UAE: training in strategic sourcing and managing supplier relationships for maximum impact.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10896 full blog-1 ui-responsive",
    styles: "trainingprograms-procurement-management",
    load: async () => (await import("./training/overview")).CourseProcurementManagement,
  },
  "trainingprograms/product-management": {
    title: "Product Management Course in UAE | HNI",
    description:
      "Product management course from HNI. Develop the skills product managers need to shape a product from idea to launch and beyond.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8162 full blog-1 ui-responsive",
    styles: "trainingprograms-product-management",
    load: async () => (await import("./training/management-leadership")).CourseProductManagement,
  },
  "trainingprograms/project-management-fundamentals": {
    title: "Project Management Fundamentals Course | HNI",
    description:
      "Project Management Fundamentals: a project management basics course on how to plan, run and control a project from start to finish.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8130 full blog-1 ui-responsive",
    styles: "project-management",
    load: async () => (await import("./training/management-leadership")).CourseProjectManagementFundamentals,
  },
  "trainingprograms/project-management-professional-pmp": {
    title: "PMP Course in Dubai & UAE | HNI",
    description:
      "PMP course in Dubai and the UAE from HNI. Build professional-level project management capability across the PMI process groups.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8138 full blog-1 ui-responsive",
    styles: "trainingprograms-project-management-professional-pmp",
    load: async () =>
      (await import("./training/management-leadership")).CourseProjectManagementProfessionalPmp,
  },
  "trainingprograms/project-management": {
    title: "Project Management Courses in UAE | HNI",
    description:
      "Explore HNI's project management courses in the UAE, guiding every stage from concept to completion with clarity and purpose.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10905 full blog-1 ui-responsive",
    styles: "trainingprograms-project-management",
    load: async () => (await import("./training/overview")).CourseProjectManagement,
  },
  "trainingprograms/prompt-engineering": {
    title: "Prompt Engineering Course | HNI",
    description:
      "Prompt engineering course from HNI. Build the practical prompting skills your teams need to get more accurate, useful results from AI.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20918 full blog-1 ui-responsive",
    styles: "trainingprograms-prompt-engineering",
    load: async () => (await import("./training/intermediate-level")).CoursePromptEngineering,
  },
  "trainingprograms/public-speaking": {
    title: "Public Speaking Course in Dubai & UAE | HNI",
    description:
      "Public speaking course from HNI. Build the confidence and delivery skills to structure a talk clearly and hold an audience.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8181 full blog-1 ui-responsive",
    styles: "trainingprograms-public-speaking",
    load: async () => (await import("./training/interpersonal-skills")).CoursePublicSpeaking,
  },
  "trainingprograms/quality-control-management": {
    title: "Quality Control Course | HNI",
    description:
      "Quality control course that equips your teams with the knowledge and practical skills to strengthen quality across your operations.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8334 full blog-1 ui-responsive",
    styles: "trainingprograms-quality-control-management",
    load: async () => (await import("./training/professional-development")).CourseQualityControlManagement,
  },
  "trainingprograms/quality-management": {
    title: "Quality Management Courses in UAE | HNI",
    description:
      "Explore HNI's quality management courses in the UAE: training programs tailored to your organization's quality standards and goals.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11096 full blog-1 ui-responsive",
    styles: "trainingprograms-quality-management",
    load: async () => (await import("./training/overview")).CourseQualityManagement,
  },
  "trainingprograms/report-writing": {
    title: "Report Writing Course in UAE | HNI",
    description:
      "Report writing course from HNI. Develop the skills to organize information clearly and present findings effectively in every report.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7711 full blog-1 ui-responsive",
    styles: "trainingprograms-report-writing",
    load: async () => (await import("./training/business-skills")).CourseReportWriting,
  },
  "trainingprograms/resilience": {
    title: "Resilience Training for Teams | HNI",
    description:
      "Resilience training that helps your people recover from setbacks faster, stay steady under pressure and keep performing through change.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8199 full blog-1 ui-responsive",
    styles: "trainingprograms-resilience",
    load: async () => (await import("./training/interpersonal-skills")).CourseResilience,
  },
  "trainingprograms/resilient-leader": {
    title: "Resilient Leadership Training | HNI",
    description:
      "Resilient leadership training that helps your leaders stay steady under pressure, recover quickly from setbacks and keep teams moving.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7946 full blog-1 ui-responsive",
    styles: "trainingprograms-resilient-leader",
    load: async () => (await import("./training/leadership-management")).CourseResilientLeader,
  },
  "trainingprograms/risk-management": {
    title: "Risk Management Course in UAE | HNI",
    description:
      "Risk management course from HNI. Build practical risk management skills to identify potential risks, assess their impact and respond.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7740 full blog-1 ui-responsive",
    styles: "trainingprograms-risk-management",
    load: async () => (await import("./training/business-skills")).CourseRiskManagement,
  },
  "trainingprograms/sales-marketing": {
    title: "Sales and Marketing Courses in UAE | HNI",
    description:
      "Explore HNI's sales and marketing courses in the UAE: training programs that sharpen your team's selling, marketing and customer skills.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11105 full blog-1 ui-responsive",
    styles: "trainingprograms-sales-marketing",
    load: async () => (await import("./training/overview")).CourseSalesMarketing,
  },
  "trainingprograms/six-sigma-green-belt": {
    title: "Six Sigma Green Belt Training in UAE | HNI",
    description:
      "Six Sigma Green Belt training from HNI. Develop advanced process improvement skills to reduce variation and solve complex quality problems.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8314 full blog-1 ui-responsive",
    styles: "trainingprograms-six-sigma-green-belt",
    load: async () => (await import("./training/professional-development")).CourseSixSigmaGreenBelt,
  },
  "trainingprograms/six-sigma-yellow-belt": {
    title: "Six Sigma Yellow Belt Training in UAE | HNI",
    description:
      "Six Sigma Yellow Belt training from HNI. Build practical process improvement skills to identify inefficiencies and reduce errors.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8270 full blog-1 ui-responsive",
    styles: "trainingprograms-six-sigma-yellow-belt",
    load: async () => (await import("./training/professional-development")).CourseSixSigmaYellowBelt,
  },
  "trainingprograms/strategic-thinking-and-planning": {
    title: "Strategic Thinking and Planning Training | HNI",
    description:
      "Strategic thinking training that builds the skills to read the bigger picture, set a clear direction and plan how to get there.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7938 full blog-1 ui-responsive",
    styles: "trainingprograms-strategic-thinking-and-planning",
    load: async () => (await import("./training/leadership-management")).CourseStrategicThinkingAndPlanning,
  },
  "trainingprograms/stress-management": {
    title: "Stress Management Course | HNI",
    description:
      "Stress management course that helps your people recognize what drives their stress and apply practical techniques to manage it.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8098 full blog-1 ui-responsive",
    styles: "trainingprograms-stress-management",
    load: async () => (await import("./training/interpersonal-skills")).CourseStressManagement,
  },
  "trainingprograms/team-collaboration": {
    title: "Team Development Programs in UAE | HNI",
    description:
      "Explore HNI's team development programs: training that helps teams grow stronger, collaborate better and achieve more together.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10915 full blog-1 ui-responsive",
    styles: "trainingprograms-team-collaboration",
    load: async () => (await import("./training/overview")).CourseTeamCollaboration,
  },
  "trainingprograms/team-conflict-management": {
    title: "Team Conflict Management Training | HNI",
    description:
      "Team conflict management training that equips team leaders to surface tension early and manage disagreements fairly.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8182 full blog-1 ui-responsive",
    styles: "trainingprograms-team-conflict-management",
    load: async () => (await import("./training/management-leadership")).CourseTeamConflictManagement,
  },
  "trainingprograms/the-digital-savvy": {
    title: "The Digital Savvy | Digital Skills Course | HNI",
    description:
      "The Digital Savvy: a digital skills course that helps your teams keep pace with workplace technology and adopt new tools with confidence.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7997 full blog-1 ui-responsive",
    styles: "trainingprograms-the-digital-savvy",
    load: async () => (await import("./training/digital-awareness")).CourseTheDigitalSavvy,
  },
  "trainingprograms/the-goal-scorer": {
    title: "The Goal Scorer | Goal Setting Training | HNI",
    description:
      "The Goal Scorer: goal setting training that helps your teams turn ambitious goals into clear actions and focused priorities.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7602 full blog-1 ui-responsive",
    styles: "trainingprograms-the-goal-scorer",
    load: async () => (await import("./training/business-skills")).CourseTheGoalScorer,
  },
  "trainingprograms/the-professional-planning": {
    title: "The Professional Planning | Planning Skills | HNI",
    description:
      "The Professional Planning: build practical planning skills that help professionals set clear priorities and organize their work.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7595 full blog-1 ui-responsive",
    styles: "trainingprograms-the-professional-planning",
    load: async () => (await import("./training/business-skills")).CourseTheProfessionalPlanning,
  },
  "trainingprograms/the-sales-achiever": {
    title: "Sales Training in Dubai & UAE | The Sales Achiever | HNI",
    description:
      "The Sales Achiever: sales training in Dubai and the UAE that equips your sales team to build stronger customer relationships.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7860 full blog-1 ui-responsive",
    styles: "trainingprograms-the-sales-achiever",
    load: async () => (await import("./training/business-skills")).CourseTheSalesAchiever,
  },
  "trainingprograms/train-the-trainer": {
    title: "Train the Trainer Program in UAE | HNI",
    description:
      "Train the Trainer program from HNI. Equip your trainers with adult learning principles, delivery methods and facilitation skills.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7599 full blog-1 ui-responsive",
    styles: "trainingprograms-train-the-trainer",
    load: async () => (await import("./training/human-resource")).CourseTrainTheTrainer,
  },
};
