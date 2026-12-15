import {
  Column,
  ContainerRow,
  SectionTitle,
  Divider,
  ExpertLink,
  CircleBackdrop,
  Partners,
  ClientQuote,
} from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import {
  CourseHero,
  CourseDetails,
  CourseModules,
  RelatedPrograms,
  Accordion,
  ProgramBreadcrumb,
  Topics,
} from "@/app/components/Programs";
import { ProgramCard } from "@/app/components/Catalog";
import { PageFrame } from "@/app/components/PageFrame";

export function CourseAdministrationSkills() {
  return (
    <PageFrame
      title="Administration Skills"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-11125 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-07a499e site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Administration Management</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white!"
                  >
                    Managing resources, people, and processes effectively
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramss982g">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/business-etiquette/" />
                  <ProgramCard href="/trainingprograms/business-writing/" />
                  <ProgramCard href="/trainingprograms/effective-meetings/" />
                  <ProgramCard href="/trainingprograms/office-management/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseBusinessSkills() {
  return (
    <PageFrame
      title="Business Skills"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-11129 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-44515b5 site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Business Skills</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white!"
                  >
                    Building competence in the modern workplace
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramss3oaq">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/design-thinking/" />
                  <ProgramCard href="/trainingprograms/the-professional-planning/" />
                  <ProgramCard href="/trainingprograms/the-goal-scorer/" />
                  <ProgramCard href="/trainingprograms/powerful-negotations/" />
                  <ProgramCard href="/trainingprograms/creativity-and-innovation/" />
                  <ProgramCard href="/trainingprograms/business-acumen/" />
                  <ProgramCard href="/trainingprograms/business-etiquette/" />
                  <ProgramCard href="/trainingprograms/business-writing/" />
                  <ProgramCard href="/trainingprograms/report-writing/" />
                  <ProgramCard href="/trainingprograms/effective-meetings/" />
                  <ProgramCard href="/trainingprograms/critical-and-analytical-thinking/" />
                  <ProgramCard href="/trainingprograms/risk-management/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseConflictHandlingMaster() {
  return (
    <PageFrame
      title="Conflict Handling Master"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8123 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-775cd52"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Conflict Handling Master"}
          description={
            "Develop the skills to address conflict early, choose the right resolution style, and turn disagreements into workable, lasting agreements."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Identify the conflict and what conflict resolution means.
              <br />
            </>,
            <>
              Familiarity with the phases of the conflict resolution process.
              <br />
            </>,
            <>
              Identify the five main styles of conflict resolution.
              <br />
            </>,
            <>
              Explore how Emotional Intelligence (EQ) is relevant to managing conflict.
              <br />
            </>,
            <>
              Define how to analyze your personal strengths &amp; weaknesses in Emotional Intelligence.
              <br />
            </>,
            <>
              Master communication tools such as the agreement frame and open questions.
              <br />
            </>,
            <>
              Define how to use conflict resolution tools to prevent conflict.
              <br />
            </>,
            <>
              Strategic Disputes Management.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-4441936" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Understanding the Nature of Conflicts",
                content: (
                  <Topics
                    items={[
                      "Understanding the Relevance of Emotions & Attitudes to Conflicts",
                      "Types of Conflicts (Are All Conflicts Bad?)",
                      "Psychological Difficulties and Triggers of Conflicts",
                      "Conflict Resilience Quotient (CRQ)",
                      "Conflict Dynamics Profile (CDP)",
                      "Team Conflict Competence Model",
                      "Organizational Conflict Management Competence Model",
                      "The Cost of Conflicts (Strategic Equations)",
                      "Discover Your Conflict Style (Thomas-Kilmann)",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Conflict Escalations and Forms",
                content: (
                  <Topics
                    items={[
                      "Friedrich Glasl’s Conflict Escalation Model",
                      "Intervention Forms and Their Impacts",
                      "Destructive Behaviors and Conflict Games",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Strategic Disputes Management",
                content: (
                  <Topics
                    items={[
                      "4 Constructive Conflict Engagement Behavioral Elements",
                      "Getting to the Root Cause",
                      "Generating Options",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Conflict Resolution Process",
                content: (
                  <Topics
                    items={[
                      "The 8-Step Method for Team Agreements",
                      "Formulas for a Preventive Conflict-Based Culture",
                      "Role of Emotional Intelligence in Conflict Resolution",
                      "Role of Communication in Conflict Management",
                      "Control Your Emotions Before They Control You",
                      "Focusing on Individual and Shared Needs",
                      "Stress and Anger Management Techniques",
                      "The Agreement Frame",
                    ]}
                  />
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Conflict Handling Master."}
          links={[{ href: "/trainingprograms/team-conflict-management/", label: "Team Conflict Management" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseDigitalAwareness() {
  return (
    <PageFrame
      title="Digital Awareness"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-10923 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-5b9ea24 site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Digital Awareness</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeIn"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Being Smart and Responsible in Today’s Connected Environment.
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramssbnh9">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/power-bi/" />
                  <ProgramCard href="/trainingprograms/intro-to-digital-transformation/" />
                  <ProgramCard href="/trainingprograms/the-digital-savvy/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseHniAiPrograms() {
  return (
    <PageFrame
      title="HNI AI Programs"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-20837 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-61b68eb site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">AI Training Built for the Way GCC Organizations Actually Work</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Build practical AI capabilities that help your workforce work smarter, adapt faster, and stay ready
                    for what’s next.
                    <br /> AI is no longer a future capability. It already lives inside the tools your teams open every
                    day: email, dashboards, CRMs, hiring pipelines. The organizations pulling ahead in the UAE, Saudi
                    Arabia, and across the GCC aren't the ones with the most AI tools. They're the ones whose people
                    know how to use them well, accurately and ethically, in a way that fits local regulatory and
                    cultural context. HNI designs AI training that meets your workforce where they are, from a
                    first-time ChatGPT user to a board member evaluating a major AI investment. Every program is
                    structured, outcome-based, and grounded in real GCC use cases, not generic slideware.
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-0099c55 ui-do_btn">
                    <ExpertLink delay="500" />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[80px]! tw:pb-[80px]! ui-column-gap-35 block-column-gap design-f46b441 tw:[--block-column-gap:35px]!">
          <Column className="col-md-4">
            <div className="site-sticky">
              <div className="section-row layout-row inner-row row tw:pt-[20px]! tw:pr-[15px]! tw:pb-[20px]! tw:pl-[15px]! tw:bg-[#333333]! tw:rounded-[25px]! section-row-has-fill section-row-o-content-middle section-row-flex">
                <Column className="col-md-4">
                  <div className="block-single_image block-content_element ui-align_left design-e88f857">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          decoding="async"
                          width={260}
                          height={182}
                          src="/media/2025/06/hni-svg.svg"
                          className="ui-single_image-img attachment-full"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </Column>
                <Column className="col-md-8">
                  <h4 className="ui-custom_heading ui-do_custom_heading m-b-none design-eed8184 align-left tw:[color:var(--site-light-color)]!">
                    HNI AI Programs
                  </h4>
                  <h4 className="ui-custom_heading ui-do_custom_heading font-weight-bold tw:mb-0! design-eed8184 align-left tw:text-[20px]! tw:[color:var(--site-light-color)]!">
                    <strong>
                      Choose the Right Level for Your Team
                      <br />
                    </strong>
                  </h4>
                </Column>
              </div>
            </div>
          </Column>
          <div className="IconServ column col-lg-8">
            <div className="column-content column-inner">
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox IconLeftBox design-bf20c0f style_1 default-icon flex-wrap">
                <div className="site-sicon-default">
                  <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                    <Image
                      decoding="async"
                      className="img-icon"
                      alt=""
                      src="/media/2025/03/hr.svg"
                      width={1}
                      height={1}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Basic Level</h3>
                  <p>
                    Builds confident everyday AI users. Designed for employees new to AI, with no coding and no jargon,
                    participants learn to write a working prompt, use tools like ChatGPT, Copilot, or Gemini, and apply
                    a simple check before trusting any output. Programs cover productivity, business communication,
                    leadership fundamentals, and an introduction to Claude, set in bilingual Arabic and English GCC
                    contexts.
                  </p>
                </div>
                <div className="site-sicon-description">
                  <Link
                    className="btn btn-link btn-outline-primary font-weight-semibold"
                    href="/training-programs/basic-level/"
                    target="_blank"
                    rel="noopener"
                  >
                    Learn More <i className="fas fa-angle-right ms-1" />
                  </Link>
                </div>
              </div>
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox IconLeftBox design-bf20c0f style_1 default-icon flex-wrap">
                <div className="site-sicon-default">
                  <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                    <Image
                      decoding="async"
                      className="img-icon"
                      alt=""
                      src="/media/2025/03/hr-3.svg"
                      width={1}
                      height={1}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Intermediate Level</h3>
                  <p>
                    turns AI into a function-specific skill, for professionals ready to apply it precisely inside HR,
                    finance, marketing, data, or change management. Participants master structured prompt engineering
                    and apply AI to real tasks: bias-checked CV screening, transaction anomaly detection, bilingual
                    campaign copy, and adoption planning for resistant teams
                  </p>
                </div>
                <div className="site-sicon-description">
                  <Link
                    className="btn btn-link btn-outline-primary font-weight-semibold"
                    href="/training-programs/intermediate-level/"
                    target="_blank"
                    rel="noopener"
                  >
                    Learn More <i className="fas fa-angle-right ms-1" />
                  </Link>
                </div>
              </div>
              <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox IconLeftBox design-bf20c0f style_1 default-icon flex-wrap">
                <div className="site-sicon-default">
                  <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                    <Image
                      loading="lazy"
                      decoding="async"
                      className="img-icon"
                      alt=""
                      src="/media/2025/03/national-development-2.svg"
                      width={1}
                      height={1}
                    />
                  </div>
                </div>
                <div className="site-sicon-header">
                  <h3 className="site-sicon-title tw:mb-[9px]!">Advanced Level</h3>
                  <p>
                    governs, automates, and leads AI at scale, for leaders and process owners responsible for the
                    organizational side of AI: strategy, risk, automation, and adoption. Participants work with
                    board-level investment frameworks, GCC regulatory guidance including TDRA, SDAIA, CBUAE, and SAMA,
                    BPMN 2.0 modelling, and structured model governance
                  </p>
                </div>
                <div className="site-sicon-description">
                  <Link
                    className="btn btn-link btn-outline-primary font-weight-semibold"
                    href="/training-programs/advanced-level/"
                    target="_blank"
                    rel="noopener"
                  >
                    Learn More <i className="fas fa-angle-right ms-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          data-full-width="true"
          className="section-row layout-row row top-row bgCover design-8826a25 section-row-has-fill section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="section-row layout-row inner-row row tw:m-0!">
              <Column className="col-md-6" />
              <div className="bgBlur column col-lg-6 design-ff4af61">
                <div className="column-content column-inner">
                  <SectionTitle>
                    <h2 className="tw:[color:var(--site-light-color)]!">
                      Why Organizations Choose HNI for AI Training
                    </h2>
                  </SectionTitle>
                  <Divider light className="tw:mb-[30px]!" />
                  <div className="block-text_column block-content_element design-a038920">
                    <div className="column-content">
                      <p>
                        HNI is built for the GCC, not adapted for it: every case study and regulation reference reflects
                        how AI is actually governed and adopted across the region. Our level structure means a call
                        center agent and a board member both train at the right depth, with a clear path to move up.
                        Programs are function-specific, not generic AI 101, so HR, finance, and marketing teams train on
                        the risks and tasks that matter to their role. Every program produces a real work output, a
                        prompt library, an adoption plan, a governance draft, not just notes from a lecture.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row tw:pt-[80px]! tw:pb-[80px]! tw:bg-[#ffffff]! site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill section-row-no-padding site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12 col-lg-6 design-9532a18">
              <div className="site-ultimate-content-box-container explore-feature-img">
                <div className="site-ultimate-content-box design-c2d2c60 has-content-pos justify-content-center">
                  <div className="section-row layout-row inner-row row rounded-circle overflow-hidden bgCover design-7ec133a no-padding section-row-has-fill">
                    <div className="rounded-circle overflow-hidden column col-lg-12 design-94667b2">
                      <div className="column-content column-inner">
                        <div className="block-single_image block-content_element ui-align_left tw:mb-0! tw:pt-[16.4%]! tw:pr-[16.4%]! tw:pb-[16.4%]! tw:pl-[16.4%]! tw:bg-[rgba(255,255,255,0.8)]! tw:bg-[rgb(255,255,255)]! rounded-circle overflow-hidden">
                          <div className="column-content">
                            <div className="ui-single_image-wrapper ui-box_circle">
                              <Image
                                decoding="async"
                                className="ui-single_image-img"
                                src="/media/2025/06/train-the-trainer2-1-1023x1023.webp"
                                width={1023}
                                height={1023}
                                alt="Leadership with AI"
                                loading="lazy"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CircleBackdrop />
                </div>
              </div>
            </Column>
            <Column className="col-md-12 col-lg-6">
              <SectionTitle>
                <h2>Frequently Asked Questions</h2>
              </SectionTitle>
              <Divider className="tw:mb-[50px]!" />
              <Accordion
                className="site-toggles block-content_element boxFaqMain"
                items={[
                  {
                    title: "Which level should my team start with?",
                    content: (
                      <>
                        <p>
                          If most participants use AI inconsistently, start at Basic Level. If your team already uses AI
                          and needs function-specific depth, choose Intermediate. Advanced fits leaders and governance
                          owners making organization-wide decisions
                        </p>
                      </>
                    ),
                    active: true,
                    compact: true,
                  },
                  {
                    title: "Do participants need a technical background?",
                    content: (
                      <>
                        <p>
                          None of the Basic or Intermediate programs require coding, and even Advanced programs are
                          designed for business and leadership audiences.
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "How long is each program?",
                    content: (
                      <>
                        <p>
                          Most run over three days, each building on the last with a practical output participants take
                          back to their role
                        </p>
                      </>
                    ),
                    compact: true,
                  },
                  {
                    title: "Can we combine programs across levels?",
                    content: (
                      <>
                        <p>
                          Yes. Many organizations pair a Basic Level foundation with function-specific Intermediate
                          programs and an Advanced program for leadership
                        </p>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row row top-row tw:m-0! tw:p-0! site_stretch_css stretch_row_content_no_spaces_css section-row-no-padding design-f46b441"
        >
          <Column>
            <div className="site-block">
              <div
                id="report_quote"
                className="section-row layout-row top-row z-indexUp design-129b1ff section section-default mt-0 section-no-borders section-row-has-fill site-inner-container design-f46b441"
              >
                <ContainerRow>
                  <div className="mb-3 mb-xl-0 column col-md-12">
                    <div className="column-content column-inner">
                      <div className="section-row layout-row inner-row row design-1586fc9 section-row-o-content-middle section-row-flex">
                        <Column className="col-md-8">
                          <h2 className="ui-custom_heading ui-do_custom_heading mb-0 align-left tw:text-[28px]! tw:text-white! tw:leading-[33px]!">
                            Trusted by<b> 2000+</b> L&amp;D Professionals
                          </h2>
                          <div className="block-text_column block-content_element design-9dda52b">
                            <div className="column-content">
                              <p>Empowering organizations with tailored learning and development solutions.</p>
                            </div>
                          </div>
                        </Column>
                        <Column className="col-md-4">
                          <div className="ui-btn3-container btn-style-1 mb-0 but-left ui-btn3-right ui-do_btn">
                            <Link
                              className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative ui-btn3-icon-right hover-icon-right btn btn-borders btn-md btn-light"
                              href="/get-in-touch/"
                            >
                              <span className="btn-text" data-text="Request a Proposal">
                                Request a Proposal
                              </span>
                              <i className="ui-btn3-icon fas fa-arrow-right" />
                            </Link>
                          </div>
                        </Column>
                      </div>
                    </div>
                  </div>
                </ContainerRow>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseHumanResource() {
  return (
    <PageFrame
      title="Human Resource"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-10829 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-b92ca7d site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Human Resource</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Connecting talent with opportunity to build a stronger future.
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <div className="justify-content-center column col-lg-12">
              <div className="column-content column-inner">
                <div className="site-posts-grid justify-content-center IconServ design-3bdade9 site-trainingprogramssx0su">
                  <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                    <ProgramCard href="/trainingprograms/be-the-coach/" />
                    <ProgramCard href="/trainingprograms/instructional-design-content-development/" />
                    <ProgramCard href="/trainingprograms/train-the-trainer/" />
                    <ProgramCard href="/trainingprograms/performance-management/" />
                    <ProgramCard href="/trainingprograms/career-development-and-succession-planning/" />
                  </div>
                </div>
              </div>
            </div>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row IconServ displayNone tw:pt-[50px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-12 tw:mt-[38px]!">
              <div className="section-row layout-row inner-row row justify-content-center IconServ section-row-o-equal-height section-row-flex">
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Train The Trainer</h3>
                        <p>Building Confident Trainers Who Make Learning Engaging and Impactful</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/train-the-trainer/"
                          target="_blank"
                          rel="noopener"
                        >
                          Learn More <i className="fas fa-angle-right ms-1" />
                        </Link>
                        <br />
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Be The Coach</h3>
                        <p>Be The Coach who inspires, empowers, and drives meaningful change in every team member</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/be-the-coach/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Performance Management</h3>
                        <p>Driving Results Through Continuous Feedback and Improvement</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/performance-management/"
                          target="_blank"
                          rel="noopener"
                        >
                          Learn More <i className="fas fa-angle-right ms-1" />
                        </Link>
                        <p />
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Career Development and Succession Planning</h3>
                        <p>Building Future Leaders Through Strategic Growth Paths</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/career-development-and-succession-planning/"
                        >
                          Learn More <i className="fas fa-angle-right ms-1" />
                        </Link>
                        <br />
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">
                          Instructional Design &amp; Content Development
                        </h3>
                        <p>Designing Structured, Effective, and Measurable Learning Journeys</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/instructional-design-content-development/"
                          target="_blank"
                          rel="noopener"
                        >
                          Learn More <i className="fas fa-angle-right ms-1" />
                        </Link>
                        <p />
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}

export function CourseInterpersonalSkills() {
  return (
    <PageFrame
      title="Interpersonal Skills"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-10932 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-641834c site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Interpersonal Skills</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    The ability to communicate and connect effectively with others
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramssz4qb">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/effective-communication/" />
                  <ProgramCard href="/trainingprograms/problem-solving-and-decision-making/" />
                  <ProgramCard href="/trainingprograms/impressive-presenter/" />
                  <ProgramCard href="/trainingprograms/emotional-intelligence/" />
                  <ProgramCard href="/trainingprograms/business-coping-with-change/" />
                  <ProgramCard href="/trainingprograms/stress-management/" />
                  <ProgramCard href="/trainingprograms/managing-difficult-conversations/" />
                  <ProgramCard href="/trainingprograms/collaboration-and-teamwork/" />
                  <ProgramCard href="/trainingprograms/accountability-and-agility/" />
                  <ProgramCard href="/trainingprograms/public-speaking/" />
                  <ProgramCard href="/trainingprograms/resilience/" />
                  <ProgramCard href="/trainingprograms/agile-mindset/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseLeadershipManagement() {
  return (
    <PageFrame
      title="Leadership &amp; Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-10845 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-cca00f0 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Leadership &amp; Management</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Balancing People, Process, and Purpose for Sustainable Success
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-3bdade9 site-trainingprogramssjvhv">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/performance-management/" />
                  <ProgramCard href="/trainingprograms/be-the-coach/" />
                  <ProgramCard href="/trainingprograms/business-acumen/" />
                  <ProgramCard href="/trainingprograms/leadership-skills/" />
                  <ProgramCard href="/trainingprograms/emotionally-intelligent-leader/" />
                  <ProgramCard href="/trainingprograms/build-a-collaborative-team/" />
                  <ProgramCard href="/trainingprograms/personal-branding/" />
                  <ProgramCard href="/trainingprograms/impressive-presenter/" />
                  <ProgramCard href="/trainingprograms/data-driven-decision-making/" />
                  <ProgramCard href="/trainingprograms/motivating-and-influencing-others/" />
                  <ProgramCard href="/trainingprograms/lead-the-change/" />
                  <ProgramCard href="/trainingprograms/delegation-and-empowerment/" />
                  <ProgramCard href="/trainingprograms/strategic-thinking-and-planning/" />
                  <ProgramCard href="/trainingprograms/resilient-leader/" />
                  <ProgramCard href="/trainingprograms/crisis-management/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row IconServ displayNone tw:pt-[50px]! tw:pb-[80px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-12 tw:mt-[38px]!">
              <div className="section-row layout-row inner-row row justify-content-center IconServ section-row-o-equal-height section-row-flex">
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Train The Trainer</h3>
                        <p>Building Confident Trainers Who Make Learning Engaging and Impactful</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/train-the-trainer/"
                          target="_blank"
                          rel="noopener"
                        >
                          Learn More <i className="fas fa-angle-right ms-1" />
                        </Link>
                        <br />
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Be The Coach</h3>
                        <p>Be The Coach who inspires, empowers, and drives meaningful change in every team member</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/be-the-coach/"
                        >
                          Learn More
                          <i className="fas fa-angle-right ms-1" />
                        </Link>
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Performance Management</h3>
                        <p>Driving Results Through Continuous Feedback and Improvement</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/performance-management/"
                          target="_blank"
                          rel="noopener"
                        >
                          Learn More <i className="fas fa-angle-right ms-1" />
                        </Link>
                        <p />
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">Career Development and Succession Planning</h3>
                        <p>Building Future Leaders Through Strategic Growth Paths</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/career-development-and-succession-planning/"
                        >
                          Learn More <i className="fas fa-angle-right ms-1" />
                        </Link>
                        <br />
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hni-card-container column col-lg-4">
                  <div className="column-content column-inner">
                    <div className="site-sicon-box tw:pt-[48px]! tw:pr-[25px]! tw:pb-[32px]! tw:pl-[25px]! tw:bg-[#f5f5f5]! tw:rounded-[30px]! svg-primary custom-icon-box custom-icon-box-1 overflow-hidden box-shadow-hover translate-top-10 rounded-2 position-relative hni-card ServgryBox design-761487e style_1 top-icon">
                      <div className="site-sicon-top">
                        <div className="site-just-icon-wrapper site-sicon-img site-u-circle tw:[background:var(--site-tertiary-color)]! tw:[font-size:var(--site-icon-img-width,48px)]! tw:mb-[26px]!">
                          <Image
                            loading="lazy"
                            decoding="async"
                            className="img-icon"
                            alt="Leadership Development"
                            src="/media/2025/03/Lead.svg"
                            width={1}
                            height={1}
                          />
                        </div>
                      </div>
                      <div className="site-sicon-header">
                        <h3 className="site-sicon-title tw:mb-[9px]!">
                          Instructional Design &amp; Content Development
                        </h3>
                        <p>Designing Structured, Effective, and Measurable Learning Journeys</p>
                      </div>
                      <div className="site-sicon-description">
                        <Link
                          className="btn btn-link btn-outline-primary font-weight-semibold"
                          href="/trainingprograms/instructional-design-content-development/"
                          target="_blank"
                          rel="noopener"
                        >
                          Learn More <i className="fas fa-angle-right ms-1" />
                        </Link>
                        <p />
                      </div>
                    </div>
                    <div className="block-raw_code block-raw_html block-content_element">
                      <div className="column-content">
                        <canvas className="hni-particle-canvas"></canvas>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}

export function CourseMsOffice() {
  return (
    <PageFrame
      title="Ms Office"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-11121 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-bb827ec site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Ms Office</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Essential tools for productivity and collaboration
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramsspqbw">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/advance-ms-excel/" />
                  <ProgramCard href="/trainingprograms/intermediate-ms-excel/" />
                  <ProgramCard href="/trainingprograms/ms-powerpoint/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseOperationalExcellenceList() {
  return (
    <PageFrame
      title="Operational Excellence list"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-10878 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-1e9dacc site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada design-2a17ff0"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Operational Excellence</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Promoting Efficiency, Quality, and Ongoing Improvement
                    <br /> Across All Areas of Operation
                  </Reveal>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                    <ExpertLink delay="500" />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramssz338">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/design-thinking/" />
                  <ProgramCard href="/trainingprograms/critical-and-analytical-thinking/" />
                  <ProgramCard href="/trainingprograms/strategic-thinking-and-planning/" />
                  <ProgramCard href="/trainingprograms/crisis-management/" />
                  <ProgramCard href="/trainingprograms/feasibility-study/" />
                  <ProgramCard href="/trainingprograms/driving-an-agile-organization/" />
                  <ProgramCard href="/trainingprograms/operational-excellence/" />
                  <ProgramCard href="/trainingprograms/business-process-reengineering/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseProcurementManagement() {
  return (
    <PageFrame
      title="Procurement Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-10896 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-745bb09 site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading design-eec740c design-3ab3ada design-7058480"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Procurement Management</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Strategically Sourcing and Managing Supplier Relationships
                    <br /> for Maximum Impact
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramssix5y">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/powerful-negotations/" />
                  <ProgramCard href="/trainingprograms/impressive-presenter/" />
                  <ProgramCard href="/trainingprograms/contract-management/" />
                  <ProgramCard href="/trainingprograms/contract-negotiation/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseProjectManagement() {
  return (
    <PageFrame
      title="project-management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-10905 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-6c4a17f site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Project Management</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Guiding Every Stage from Concept to Completion with Clarity and Purpose
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramsswqsh">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/agile-project-management/" />
                  <ProgramCard href="/trainingprograms/contract-negotiation/" />
                  <ProgramCard href="/trainingprograms/contract-management/" />
                  <ProgramCard href="/trainingprograms/impressive-presenter/" />
                  <ProgramCard href="/trainingprograms/powerful-negotations/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseQualityManagement() {
  return (
    <PageFrame
      title="Quality Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-11096 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-dc94d91 site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Quality Management</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Continuous Improvement for Sustainable Success
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! section-row-o-equal-height section-row-flex site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramsso8zt">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/business-process-reengineering/" />
                  <ProgramCard href="/trainingprograms/six-sigma-yellow-belt/" />
                  <ProgramCard href="/trainingprograms/six-sigma-green-belt/" />
                  <ProgramCard href="/trainingprograms/process-management/" />
                  <ProgramCard href="/trainingprograms/quality-control-management/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseSalesMarketing() {
  return (
    <PageFrame
      title="Sales &amp; Marketing"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-11105 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-f3be21a site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Sales &amp; Marketing</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Promoting products and building lasting relationships
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramssvj7t">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/powerful-negotations/" />
                  <ProgramCard href="/trainingprograms/the-sales-achiever/" />
                  <ProgramCard href="/trainingprograms/key-account-management/" />
                  <ProgramCard href="/trainingprograms/digital-marketing/" />
                  <ProgramCard href="/trainingprograms/impressive-presenter/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseTeamCollaboration() {
  return (
    <PageFrame
      title="Team &amp; Collaboration"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-10915 trainingprograms type-trainingprograms has-post-thumbnail hentry"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-5e2a7e1 site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Team Development</h1>
                    </div>
                  </Reveal>
                  <Reveal
                    as="p"
                    data-appear-animation="fadeInDown"
                    data-appear-animation-delay="500"
                    className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
                  >
                    Helping teams grow stronger, collaborate better,
                    <br /> and achieve more together.
                  </Reveal>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row m-b-xxl tw:pt-[80px]! tw:pb-[60px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid justify-content-center design-0824fee site-trainingprogramss6onx">
                <div className="posts-wrap trainingprogramss-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <ProgramCard href="/trainingprograms/build-a-collaborative-team/" />
                  <ProgramCard href="/trainingprograms/managing-difficult-conversations/" />
                  <ProgramCard href="/trainingprograms/collaboration-and-teamwork/" />
                  <ProgramCard href="/trainingprograms/team-conflict-management/" />
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
