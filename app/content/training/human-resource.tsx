import { Column, ContainerRow, ExpertLink, Partners } from "@/app/components/Sections";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
import {
  CourseHero,
  CourseDetails,
  CourseModules,
  Accordion,
  ProgramBreadcrumb,
  Topics,
} from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function CourseBeTheCoach() {
  return (
    <PageFrame
      title="Be The Coach"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7684 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-human-resource training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-6b1a59e"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Be The Coach"}
          description={
            "Build the coaching and mentoring skills managers need to guide their people, give feedback that lands, and lift performance across the team."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Identify key success factors for effective management using coaching techniques.",
            <>
              Develop a clear set of guidelines and principles for a successful coach/mentor relationship.
              <br />
            </>,
            <>
              Use effective coaching tools to help you provide effective support for the coachee/mentee.
              <br />
            </>,
            <>
              Give constructive and effective feedback for coaches/mentees development.
              <br />
            </>,
            <>
              Lead, coach and manage each team member to improve overall performance.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-94ca153" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: What Is Coaching?",
                content: (
                  <Topics
                    items={[
                      "Defining coaching and mentoring, and understanding the difference.",
                      <>
                        Characteristics of an effective coach.
                        <br />
                      </>,
                      <>
                        Mindset of a coach.
                        <br />
                      </>,
                      <>
                        The coaching skill set.
                        <br />
                      </>,
                      "Building rapport & gaining trust.",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : Background to Coaching and Mentoring in Business",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The rise of coaching and mentoring in business.</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Theory X and Theory Y for coaching and mentoring.
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          How coaching and mentoring can help trigger and improve performance.
                        </span>
                      </li>
                      <li></li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Fundamentals of Coaching and Mentoring For Higher Employee Performance",
                content: (
                  <Topics
                    items={[
                      <>
                        Roles and responsibilities in the coaching or mentoring relationship.
                        <br />
                      </>,
                      <>
                        Mind frames of a mentor/Coach.
                        <br />
                      </>,
                      <>
                        Impact of employee expectations.
                        <br />
                      </>,
                      <>
                        Overcoming roadblocks to success.
                        <br />
                      </>,
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4 : The Key Coaching and Mentoring Models Technique",
                content: (
                  <Topics
                    items={[
                      <>
                        The OSKAR Mentoring Model.
                        <br />
                      </>,
                      "Coaching for performance: “The GROW” model.",
                      <>
                        Creating the vision and discovering values.
                        <br />
                      </>,
                      "The power of questions.",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5 : Coaching-Based Performance",
                content: (
                  <Topics
                    items={[
                      "Introducing the principles to your team members.",
                      <>
                        The importance of agreeing on SMART objectives.
                        <br />
                      </>,
                      "Quantitative and qualitative objectives.",
                      <>
                        Providing feedback.
                        <br />
                      </>,
                      <>
                        Positive reinforcement.
                        <br />
                      </>,
                      <>
                        Developmental feedback.
                        <br />
                      </>,
                    ]}
                  />
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseCareerDevelopmentAndSuccessionPlanning() {
  return (
    <PageFrame
      title="Career Development and Succession Planning"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7512 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-human-resource training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-2ba386a"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Career Development and Succession Planning"}
          description={
            "Build a clear approach to developing your people and planning succession, so critical roles are always covered by ready, capable talent."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Identify the importance of succession planning.
              <br />
            </>,
            <>
              Comprehend the process of succession planning.
              <br />
            </>,
            <>
              Design and introduce an effective succession management system.
              <br />
            </>,
            <>
              Categorize the talent pool using “Nine-Box” succession planning grid.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-0ccb6c1" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction to Succession Planning",
                content: (
                  <Topics
                    items={[
                      <>
                        What is succession planning?
                        <br />
                      </>,
                      <>
                        Major reasons why succession planning is important
                        <br />
                      </>,
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Key Aspects of an Effective Succession Management System",
                content: (
                  <Topics
                    items={[
                      "Formal",
                      "Systematic",
                      "Tailored",
                      <>
                        Experientially Based
                        <br />
                      </>,
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Succession Management Process",
                content: (
                  <Topics
                    items={[
                      "Preparation",
                      <>
                        Planning
                        <br />
                      </>,
                      "Development",
                    ]}
                  />
                ),
              },
              {
                title: "Module 4: Succession Management",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li className="tw:list-[none]!">
                        <ul className="boxFaq-list">
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">
                              Continuum of succession processes
                              <br />
                            </span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">
                              Key questions impacting the design of the succession management system
                              <br />
                            </span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">
                              An effective succession management system
                              <br />
                            </span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">“Nine-Box” succession planning grid</span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">Categorize performance</span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">Categorize potential</span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">
                              Categorize the talent pool into your Nine-Box
                              <br />
                            </span>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 5: Efficiency Vs. Effectiveness",
                content: (
                  <Topics
                    items={[
                      <>
                        The characteristic of efficient and effective employee
                        <br />
                      </>,
                      <>
                        Definition of achievement of work performance
                        <br />
                      </>,
                      "The Effect of efficiency and effectiveness at work",
                    ]}
                  />
                ),
              },
              { title: "Module 6 : Negotiation Practice Game", content: "" },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseInstructionalDesignContentDevelopment() {
  return (
    <PageFrame
      title="Instructional Design &amp; Content Development"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7632 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-human-resource training-programs-management-leadership"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-2d025ef site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal as="div" className="site-u-heading design-eec740c design-3ab3ada" data-appear-animation="fadeIn">
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Instructional Design &amp; Content Development</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Develop the instructional design skills to build training content with clear objectives, proven models,
                and measurable learning outcomes.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <ExpertLink delay="500" />
              </div>
            </Column>
            <Column className="col-md-6" />
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row design-1128450 section-row-has-fill design-f46b441">
          <Column className="col-md-3">
            <div className="site-sicon-box design-9a6a3e5 style_1 default-icon">
              <div className="site-sicon-default">
                <Reveal
                  as="div"
                  className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-light-color)]! tw:[background:var(--site-primary-light-5)]! tw:text-[32px]!"
                  data-appear-animation="fadeInDown"
                >
                  <i className="fas fa-desktop" />
                </Reveal>
              </div>
              <div className="site-sicon-header">
                <h3 className="site-sicon-title">In-Person/Online</h3>
              </div>
            </div>
            <div className="site-sicon-box design-9a6a3e5 style_1 default-icon">
              <div className="site-sicon-default">
                <Reveal
                  as="div"
                  className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-light-color)]! tw:[background:var(--site-primary-light-5)]! tw:text-[32px]!"
                  data-appear-animation="fadeInDown"
                >
                  <i className="site-icon-clock" />
                </Reveal>
              </div>
              <div className="site-sicon-header">
                <h3 className="site-sicon-title">5 Days</h3>
              </div>
            </div>
            <div className="site-sicon-box design-9a6a3e5 style_1 default-icon">
              <div className="site-sicon-default">
                <Reveal
                  as="div"
                  className="site-just-icon-wrapper site-icon circle tw:[color:var(--site-light-color)]! tw:[background:var(--site-primary-light-5)]! tw:text-[32px]!"
                  data-appear-animation="fadeInDown"
                >
                  <i className="far fa-comments" />
                </Reveal>
              </div>
              <div className="site-sicon-header">
                <h3 className="site-sicon-title">English/Arabic</h3>
              </div>
            </div>
          </Column>
          <Column className="col-md-9 tw:pr-[50px]! tw:pl-[50px]!">
            <Reveal
              as="div"
              className="site-u-heading design-e15ae12 design-3ab3ada"
              data-appear-animation="fadeInDown"
            >
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-secondary-color)]!">Learning Objectives</h2>
              </div>
            </Reveal>
            <ul className="site-info-list design-a7eb36a">
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Practice instructional design process using the ADDIE Model.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Write learning objectives to reflect specific job requirements based on Bloom’s Taxonomy
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Design a training framework to ensure effective content instructional design.
                  <br />
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Practice Gange &amp; ROPES models in designing the program.
                  <br />
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Apply training methods that can be used for each event.
                  <br />
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Use the Kirkpatrick Evaluation model.
                  <br />
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Develop an evaluation plan.
                  <br />
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Identify tools &amp; methods of eLearning.
                  <br />
                </div>
              </li>
            </ul>
          </Column>
        </div>
        <CourseModules banner="design-b2c58ed" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module1: Introduction to Instructional Design",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Instructional design definition
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The role of instructional designer
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Adult learning theory
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Formal and informal learning
                          <br />
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          Learning pyramid
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Instructional design process (ADDIE Model)
                          <br />
                        </span>
                      </li>
                      <li></li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2: Analysis Phase",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The steps and methods to conduct a basic needs analysis for training.
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Describe levels of training needs assessment (TNA)
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Differentiate between reactive &amp; proactive TNA
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Data collection techniques
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Learning objectives reflecting specific job requirements</span>
                      </li>
                    </ul>
                    <ul className="boxFaq-list">
                      <li className="tw:list-[none]!"></li>
                    </ul>
                    <ul className="boxFaq-list">
                      <li className="tw:list-[none]!"></li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Design & Development",
                content: (
                  <Topics
                    items={[
                      <>
                        Design training framework
                        <br />
                      </>,
                      <>
                        The levels of objectives
                        <br />
                      </>,
                      <>
                        Use Bloom’s Taxonomy of learning domains
                        <br />
                      </>,
                      "Apply action verbs for Bloom’s Taxonomy",
                      <>
                        Describe the nine conditions of learning (Gagne’s Model)
                        <br />
                      </>,
                      <>
                        ROPES Model
                        <br />
                      </>,
                      <>
                        Training methodologies
                        <br />
                      </>,
                      "Create a lesson plan, PPT, facilitator, and participant Guides",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Implementation",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Create a checklist for the implementation phase</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The role of the instructional designer as a project manager
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Apply different training methods
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The factors that affect the training method selection
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Review lesson plan, PPT, facilitator, and participant guides
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Gamification principles in learning settings</span>
                      </li>
                      <li></li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5: Evaluation",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Evaluation plan objectives</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The need for developing a training evaluation</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The four levels of evaluation (Kirkpatrick Evaluation model)
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Use a variety of tools to assess different levels of evaluation
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Develop an evaluation plan</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Differentiate between formative &amp; summative evaluation
                        </span>
                      </li>
                      <li></li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6: Instructional Design for E-Learning",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Instructional design for eLearning
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Synchronous &amp; asynchronous learning</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Definition of virtual learning</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The components of eLearning</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Key components of virtual classroom
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Tools &amp; methods of eLearning
                          <br />
                        </span>
                      </li>
                      <li></li>
                    </ul>
                  </>
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <div
          data-full-width="true"
          className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox tw:bg-[#f7f8f8]! site_stretch_css stretch_row_content_no_spaces_css section-row-has-fill section-row-no-padding site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-lg-12 design-09cb6e3">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:pr-[10%]! tw:pl-[10%]!"
                data-appear-animation="fadeInUp"
              >
                <Column>
                  <Reveal
                    as="h2"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="100"
                    className="ui-custom_heading ui-do_custom_heading tw:mb-[-3px]! text-uppercase heading-primary tw:text-[1.2em]! tw:text-[#969696]! tw:text-center! tw:font-normal! tw:tracking-[2.5px]!"
                  >
                    HNI Partners
                  </Reveal>
                  <Reveal
                    as="div"
                    className="site-u-heading design-a077afb design-39713dd"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:mb-[24px]!">Our Partners</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[25px]! tw:mb-[25px]! block-content_element align_center divider-icon-sm divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[70%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                  <Reveal
                    as="div"
                    className="site-u-heading design-f577d8a design-39713dd tw:mb-[40px]!"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-sub-heading">
                      We are proud to collaborate with leading organizations that share
                      <br />
                      our commitment to excellence and growth.
                    </div>
                  </Reveal>
                </Column>
              </Reveal>
              <div className="section-row layout-row inner-row row logo-scrol tw:mb-[40px]! tw:pr-[5%]! tw:pl-[5%]!">
                <Column>
                  <Carousel
                    className="site-gallery has-ccols ccols-2 has-ccols-spacing ccols-md-3 ccols-lg-4 design-cbd1ee2 site-carousel owl-carousel align-items-center site-ig-effect-4 gallary-width"
                    options={{ autoplayTimeout: 5000, items: 4, xl: 4, lg: 4, md: 3, sm: 2, xs: 2, margin: 15 }}
                  >
                    <figure>
                      <Image
                        decoding="async"
                        width={250}
                        height={106}
                        src="/media/2025/03/11.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        decoding="async"
                        width={250}
                        height={106}
                        src="/media/2025/03/CIPD-logo-1.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        decoding="async"
                        width={250}
                        height={106}
                        src="/media/2025/03/ISO-9001-1.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={250}
                        height={106}
                        src="/media/2025/03/Phoenix-2-1.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={250}
                        height={106}
                        src="/media/2025/03/Six-Seconds-Logo-1.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={232}
                        height={229}
                        src="/media/2026/10/image-6.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={1229}
                        height={479}
                        src="/media/2026/10/image-4.png"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 1229px) 100vw, 1229px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={500}
                        height={250}
                        src="/media/2026/10/image-2.png"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 500px) 100vw, 500px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={397}
                        height={364}
                        src="/media/2026/10/CPD-Member-logo.jpg"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 397px) 100vw, 397px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={900}
                        height={900}
                        src="/media/2026/10/PMI-authorized-training-partner.png"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 900px) 100vw, 900px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={1080}
                        height={492}
                        src="/media/2026/10/image-1.jpg"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 1080px) 100vw, 1080px"
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={363}
                        height={139}
                        src="/media/2026/10/images.png"
                        className="attachment-full size-full"
                        alt=""
                      />
                    </figure>
                    <figure>
                      <Image
                        loading="lazy"
                        decoding="async"
                        width={891}
                        height={450}
                        src="/media/2026/10/image.png"
                        className="attachment-full size-full"
                        alt=""
                        sizes="auto, (max-width: 891px) 100vw, 891px"
                      />
                    </figure>
                  </Carousel>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CoursePerformanceManagement() {
  return (
    <PageFrame
      title="Performance Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7578 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-human-resource training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-b5fe37b"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Performance Management"}
          description={
            "Build a practical performance management approach that helps managers set clear expectations, review progress fairly, and turn feedback into better results."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Explain various approaches to managing performance.
              <br />
            </>,
            <>
              Use learned tools and techniques to improve performance and productivity.
              <br />
            </>,
            <>
              Design a team performance management model, aligned with the organizational strategy.
              <br />
            </>,
            <>
              Select the right approach to measure and review performance.
              <br />
            </>,
            <>
              Use coaching to improve and inspire your team for optimum performance.
              <br />
            </>,
            <>
              Provide ongoing feedback and job evaluations to address motivation.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-e5a2f89" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Performance Management Basics",
                content: (
                  <Topics
                    items={[
                      <>
                        What is performance management?
                        <br />
                      </>,
                      "How does performance management work",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Conducting A Job Analysis",
                content: (
                  <Topics
                    items={[
                      "Behavioral competencies",
                      <>
                        Technical competencies
                        <br />
                      </>,
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Establishing and Setting Performance Goals",
                content: (
                  <Topics
                    items={[
                      <>
                        KRA’s
                        <br />
                      </>,
                      "KPI’s",
                      "SMART objectives",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Performance Management Methods",
                content: (
                  <Topics
                    items={[
                      <>
                        360 Degree feedback
                        <br />
                      </>,
                      <>
                        Graphic scales
                        <br />
                      </>,
                      "Ranking",
                      "Ranking",
                      "Forced distribution",
                      <>
                        Critical incidents
                        <br />
                      </>,
                      <>
                        Management by objectives (MBO)
                        <br />
                      </>,
                      <>
                        Behaviorally anchored rating scales (BARS)
                        <br />
                      </>,
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Ideal Versus Actual Performance Management System",
                content: <Topics items={["Performance management process – steps"]} />,
              },
              {
                title: "Module 6 : Performance Management Cycle",
                content: (
                  <Topics
                    items={[
                      "Performance management cycle",
                      "Performance appraisal scoring matrix",
                      <>
                        Performance cycle exercises
                        <br />
                      </>,
                    ]}
                  />
                ),
              },
              {
                title: "Module 7 : Performance Into Results",
                content: (
                  <Topics
                    items={[
                      "Taking actions that lead to the achievement of set performance targets.",
                      "Dealing with conflict during performance management/appraisals",
                      "Addressing issues related to poor performance.",
                      "Keeping track of outcomes against their own standards",
                      "Create a culture of performance development",
                    ]}
                  />
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseTrainTheTrainer() {
  return (
    <PageFrame
      title="Train The Trainer"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7599 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-human-resource training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-e043dcb"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Train The Trainer"}
          description={
            "Equip your trainers with the adult learning principles, delivery methods, and facilitation skills needed to run training that people actually apply."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              List various adult learning principles and their implications on the delivery of training.
              <br />
            </>,
            <>
              Identify and develop skills required in successful trainers.
              <br />
            </>,
            "Examine training methods and determine the most appropriate one for their training workshops.",
            <>
              Differentiate negotiation styles and mental models, analyze their own and their partner’s behavior in
              negotiations.
              <br />
            </>,
            <>
              Implement training models in the design and delivery of training programs
              <br />
            </>,
            <>
              Plan and deliver a training session relevant to their areas of expertise.
              <br />
            </>,
            <>
              Promote learner participation and involvement using effective questioning techniques in a training
              session.
              <br />
            </>,
            <>
              Familiarity with recognized success measures to assess effective learning.
              <br />
            </>,
            <>
              Define effective feedback.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-1a23b65" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Adult Learning and Learning Styles",
                content: (
                  <Topics
                    items={[
                      "Assumptions and principles of adult learning",
                      "Adults’ motivation to learn",
                      "Audience analysis",
                      "Roles of a traine",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Characteristics of A Good Trainer",
                content: (
                  <Topics
                    items={[
                      <>
                        Your image
                        <br />
                      </>,
                      <>
                        Asking the right questions
                        <br />
                      </>,
                      <>
                        Building rapport with participants
                        <br />
                      </>,
                      <>
                        Your listening skills
                        <br />
                      </>,
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Facilitation Skills",
                content: (
                  <Topics
                    items={[
                      <>
                        Dos and don’ts of successful trainers
                        <br />
                      </>,
                      <>
                        Common facilitation techniques
                        <br />
                      </>,
                      <>
                        Your role as a facilitator
                        <br />
                      </>,
                      <>
                        The assertive or the aggressive trainer
                        <br />
                      </>,
                      "Types of trainers",
                      <>
                        Use of opening and influencing skills
                        <br />
                      </>,
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Training Methods, Activities and Exercises",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Advantages and disadvantages of different methods</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Guidelines for choosing a training method</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">ROPES Model</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">Types of interactive activities</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">General guidelines on developing activities</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The element of creativity</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Examples of icebreakers, energizers and review activities
                          <br />
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5: Designing Training Programs",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          ADDIE Model
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Characteristics of an effective training program
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Main elements of program design
                          <br />
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          Preparing an outline for a training session
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Skeleton of a key point
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Developing your opening</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Tips for a memorable ending</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          Blueprint for a training session
                          <br />
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6: Presenting and Delivering Effective Training",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Tools available to trainers
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Training facility set-up
                          <br />
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Control of body language
                          <br />
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">Kirkpatrick evaluation model</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Ways to get attention and maintain interest: the main Tabascos
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Coping with problem participants</span>
                      </li>
                    </ul>
                  </>
                ),
              },
              { title: "Module 7: Application & Action Planning", content: "" },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
