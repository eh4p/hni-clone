import { Column, ContainerRow, ExpertLink, Partners, ClientQuote } from "@/app/components/Sections";
import Link from "next/link";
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
import { PageFrame } from "@/app/components/PageFrame";

export function CourseBusinessAcumen() {
  return (
    <PageFrame
      title="Business Acumen"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7645 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-e1df4d2 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Business Acumen</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Build the business understanding professionals need to see the bigger picture, make better decisions,
                and connect their work to the organization’s goals.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <ExpertLink delay="500" />
              </div>
            </Column>
            <Column className="col-md-6" />
          </ContainerRow>
        </div>
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Use the 5 Business Drivers to understand how your company makes money.
              <br />
            </>,
            <>
              Develop a working knowledge of financial statements and strategy.
              <br />
            </>,
            <>
              Align individual and team decisions with executive initiatives.
              <br />
            </>,
            <>
              Improve engagement by helping employees recognize the importance of their role.
              <br />
            </>,
            <>
              Identify 2-3 business priorities and develop a personal action plan to drive results.
              <br />
            </>,
            <>
              Define and explain business acumen.
              <br />
            </>,
            <>
              Describe different types of growth horizons.
              <br />
            </>,
            <>
              Explain the leadership and management perspective on change.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-3b9f095" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Your Business Model",
                content: (
                  <Topics
                    items={[
                      "Define your products & Services",
                      "Build your offerings",
                      "Price strategy",
                      "Growth strategy",
                      "Defining negotiation",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : Financial Acumen",
                content: (
                  <>
                    <p>
                      <span className="tw:text-white!">
                        Includes a comprehensive understanding of what drives profitability and cash flow
                      </span>
                    </p>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Understand profit &amp; loss</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Know your performance levers</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Assess trends</span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Market Orientation",
                content: (
                  <Topics
                    items={[
                      "Identifying and analyzing customers from the financial point of view",
                      "Market analysis and Forecast",
                      "Identifying competitors and your competitive devices",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: 'Module 4 : Strategic or "Helicopter" Perspective',
                content: (
                  <Topics
                    items={[
                      "Assess the competitive environment",
                      "Define how you’ll compete and win",
                      "Evaluate your initiative pipeline",
                      "Set priorities",
                    ]}
                  />
                ),
              },
              { title: "Module 5 : Know your Operations", content: "" },
              { title: "Module 6 : Understanding, Planning and Managing Change", content: "" },
              { title: "Module 7 : Change and Change Management", content: "" },
              {
                title: "Module 8 : Defining Organizational Change",
                content: <Topics items={["Nature of organizational change", "Reasons and challenges"]} />,
              },
              {
                title: "Module 9 : Typology of Organizational Change",
                content: <Topics items={["Adaptive", "Innovative", "Radical"]} />,
              },
              {
                title: "Module 10 : Diagnosign the Intensity of Change",
                content: <Topics items={["Change equation", "Importance of frameworks", "Connectivity of change"]} />,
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

export function CourseCreativityAndInnovation() {
  return (
    <PageFrame
      title="Creativity and Innovation"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7674 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-be7c17e site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Creativity and Innovation</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Help your teams think beyond familiar approaches, develop fresh ideas, and turn creative thinking into
                practical solutions that move the business forward.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <Link
                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                  href="/get-in-touch/"
                >
                  <span className="btn-text" data-text="Talk To Our Expert">
                    Talk To Our Expert
                  </span>
                  <i className="ui-btn3-icon fas fa-arrow-right" />
                </Link>
              </div>
            </Column>
            <Column className="col-md-6" />
          </ContainerRow>
        </div>
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Assess own potentiality for creativity and innovation.",
            <>
              Gain practical tools for incorporating creative thinking into day-to-day processes.
              <br />
            </>,
            "Explain the impact of creativity and innovation on business.",
            <>
              Implementing innovation process checklist.
              <br />
            </>,
            "Generate & source ideas.",
            <>
              Implement creative ideas.
              <br />
            </>,
            <>
              Design own mind map.
              <br />
            </>,
            <>
              Risk matrix for innovation for managers.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-c4db191" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Overview: The What and Why",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Why is innovation important?</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Types of innovation
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Models of innovation
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Demystifying Creativity",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Understanding creativity</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The importance of creative thinking
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Characteristics of a creative thinker
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          How to step into a new space of thinking
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Types of Thinking",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Left brain/right brain orientation</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Critical vs. Creative Thinking
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Thinking strategies
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Holistic thinking
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Assessment: What’s your thinking style? (Harvard business review)
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Identifying Creativity Styles",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Adaptors &amp; innovators &amp; characteristics of each type
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The concept of convergency and divergency
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The difference between intelligence and creativity
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Convergency: Intelligence
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Multiple intelligences
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Creativity dimensions (fluency, flexibility, elaboration, originality)
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Different creativity levels and styles
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Barries for Creativity: Paradox of Structure",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">How different styles perceive structure</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Reflecting structure in organizations to enable ultimate creativity initiatives
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Creativity enablers and limiters
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : Strategies for Individual Creative Thinking",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Mind mapping</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Outside the box vs. There’s no box
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Paradigm shift: Getting others’ point of view
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Free association: How to be more creative
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 7 : Teams That Encourage Creativity",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Building a creative team</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Identifying creativity styles
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Challenges for team creativity
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Enablers for team creativity
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 8 : Strategies for Group Creative Thinking",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Apply collaborative decision making</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Generating ideas: Brainstorming
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Generating ideas: Brain-writing
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Organizing ideas: Affinity diagrams
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The wheel of multiple perspectives
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Value differences
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Leverage creative collaboration
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 9 : Building Creativity Cultures",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Norms and behaviors that encourage creativity</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Team creativity and innovation action plan
                        </span>
                      </li>
                    </ul>
                  </>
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

export function CourseCriticalAndAnalyticalThinking() {
  return (
    <PageFrame
      title="Critical And Analytical Thinking"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7734 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-management-leadership training-programs-operational-excellence"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-40b5bb0"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Critical And Analytical Thinking"}
          description={
            "Develop the ability to assess information objectively, question assumptions, and make well-reasoned decisions in complex business situations."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Identify critical thinking and its process.
              <br />
            </>,
            <>
              What are the different standards of critical thinking.
              <br />
            </>,
            <>
              Analytical Skills and Data Analysis.
              <br />
            </>,
            <>
              Exploring the planning phase.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-8c28cbb" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Definition of Critical Thinking",
                content: (
                  <Topics
                    items={[
                      "What is critical thinking?",
                      "The importance of critical thinking",
                      "Common critical thinking styles",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : The Structure of Reasoning",
                content: (
                  <Topics
                    items={[
                      "Purpose",
                      "Point of view",
                      "Assumptions",
                      "Implications and consequences",
                      "Data, facts, and experience",
                      "Inferences",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : The Critical Thinking Process",
                content: (
                  <Topics
                    items={[
                      "The critical thinking model",
                      "The standards of critical thinking",
                      "Identifying the issues",
                      "Clarifying the issues and arguments",
                      "Establishing context",
                      "Checking credibility and consistency",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4 : Standards of Critical Thinking",
                content: (
                  <Topics
                    items={[
                      "Clarity",
                      "Relevance",
                      "Logic",
                      "Accuracy",
                      "Ethics of critical thinkers",
                      "Depth",
                      "Significance",
                      "Precision",
                      "Breadth",
                      "Fairness",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5 : Analytical Skills and Data Analysis",
                content: (
                  <Topics
                    items={[
                      "Identifying core analytical skills.",
                      "Describing the steps in the analytical process: plan, analyze, conclude.",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6 : The Planning Phase",
                content: (
                  <Topics
                    items={[
                      "Defining the purpose of the analysis.",
                      "Improving your analytical skills by clarifying relevant issues and questions.",
                      "Why, who, options, benefits and risks.",
                      "Identifying issues that are essential for a comprehensive understanding.",
                      "Deciding on an approach for an analysis project.",
                      "Creating a data collection plan for obtaining information.",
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

export function CourseDesignThinking() {
  return (
    <PageFrame
      title="Design Thinking"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7553 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-management-leadership training-programs-operational-excellence"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-1d1446e"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Design Thinking"}
          description={
            "Equip your teams to understand real user needs, explore better ideas, and turn creative thinking into practical solutions."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Identify the concepts of design thinking approaches.",
            <>
              Create design thinking teams and conduct design thinking sessions.
              <br />
            </>,
            <>
              Apply both critical thinking and design thinking in parallel to solve problems.
              <br />
            </>,
            <>
              Apply some design thinking concepts to their daily work.
              <br />
            </>,
            <>
              Use a problem resolution approach that incorporates empathy, ideation, prototyping, and testing in a fun
              and challenging atmosphere.
              <br />
            </>,
            <>
              Apply design thinking to real business problems and produce innovative, user-focused solutions.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-137f0b5" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction To Design Thinking",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">What is design thinking?</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Design thinking – the essentials</span>
                        <ul>
                          <li className="tw:list-[none]!">
                            <ul>
                              <li>
                                <span className="tw:text-white!">System thinking</span>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Agile methodology</span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">The design thinking process</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Empathizing with your users</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Defining the problem and interpreting the results</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Ideating</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Prototyping</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Testing</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Design </span>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Empathy and The People Factor",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Empathy in design thinking</span>
                        <ul>
                          <li className="tw:list-[none]!">
                            <ul>
                              <li className="tw:list-[none]!">
                                <ul>
                                  <li>
                                    <span className="tw:text-white!">The empathic approach</span>
                                  </li>
                                  <li>
                                    <span className="tw:text-white!">
                                      Improving designs by empathizing with target audience
                                    </span>
                                  </li>
                                  <li>
                                    <span className="tw:text-white!">
                                      Context mapping – probing, designing, and using
                                    </span>
                                  </li>
                                </ul>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The interview:
                        </span>
                        <ul>
                          <li className="tw:list-[none]!">
                            <ul>
                              <li>
                                <span className="tw:text-white!">Guidelines to conduct user interviews</span>
                              </li>
                              <li>
                                <span className="tw:text-white!">The need to question everything</span>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Defining and Designing The Challenge",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        Defining the problem
                      </li>
                      <ul>
                        <li className="tw:list-[none]!">
                          <ul>
                            <li>
                              <span className="tw:text-white!">Synthesizing information</span>
                            </li>
                            <li>
                              <span className="tw:text-white!">Synthesizing and making sense of the information</span>
                            </li>
                            <li>
                              <span className="tw:text-white!">
                                The role of affinity diagrams – grouping ideas and facts
                              </span>
                            </li>
                          </ul>
                        </li>
                      </ul>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Empathy mapping</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Creating the point of view</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Stakeholder mapping</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Defining the challenge</span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Ideating",
                content: (
                  <Topics
                    items={[
                      "Overview of ‘ideation’",
                      "Ideation techniques",
                      "Designing user experience",
                      "Selecting the best idea",
                      "Overcoming barriers",
                      "Capturing reflections and feedback",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5 : Prototyping and Testing",
                content: (
                  <Topics
                    items={[
                      "Overview and use case for prototyping",
                      "Prototyping process defined",
                      "Pitfalls and risks to avoid",
                      "Prototyping methods and good practices",
                      "Evaluating the prototype",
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

export function CourseDigitalMarketing() {
  return (
    <PageFrame
      title="Digital Marketing"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7872 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-sales-marketing"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-ba6f7df"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Digital Marketing"}
          description={
            "Build the digital marketing skills needed to reach the right audiences, create effective campaigns, and turn online activity into meaningful business results."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Identify social media marketing and how to execute a smart and effective campaign to raise awareness
              through various social media and digital marketing platforms.
              <br />
            </>,
            <>
              Exploring content marketing.
              <br />
            </>,
            <>
              Recognize various channels and activities necessary to plan, implement and manage a practical digital
              marketing strategy for your business.
              <br />
            </>,
            <>
              Relate your online marketing goals to your company goals.
              <br />
            </>,
            <>
              Know-how of analyzing online data, social media and online marketing, SEO, mobile solutions and develop
              skill-set to understand the dynamics of how online marketing works.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-dfa5dc0" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Overview of Digital Marketing and Social Media",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Social media marketing</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          How to execute a smart and effective campaign through various social media and digital
                          marketing platforms
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Content marketing
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The channels and activities necessary to plan, implement and manage a practical digital
                          marketing strategy for the business
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Relating online marketing goals to company goals
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The know-how of analyzing online data, social media and online marketing, SEO, mobile
                          solutions and developing the skill set to understand how online marketing works
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Lead generation through search engine optimization (SEO) using Google and related analytical
                          tools
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The latest and most popular social media platforms that will impact your business
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Focus and Practical SEO",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Introduction to SEO</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          On-Page and Off-Page SEO
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          SEO tools
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Digital marketing case studies
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The Big 3: Facebook | Twitter | LinkedIn | Instagram + Live Streaming
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Content marketing &amp; social media
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Analytics &amp; social media monitoring: When you need to look and listen to the data
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Content marketing tools
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Lead generation on social media
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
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

export function CourseIntermediateMsExcel() {
  return (
    <PageFrame
      title="Intermediate Ms Excel"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7854 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-ms-office"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-9a9b774"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Intermediate Ms Excel"}
          description={
            "Strengthen your Excel skills to work more confidently with data, formulas, functions, and everyday spreadsheet tasks."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Apply key Excel functions and formulas.",
            <>
              Change and customize the workbook appearance to optimize spreadsheets.
              <br />
            </>,
            <>
              Manage spreadsheets using filter and sort table data capabilities.
              <br />
            </>,
            <>
              Re-order and summarize data effectively.
              <br />
            </>,
            <>
              Use data from multiple sources.
              <br />
            </>,
            <>
              Perform data visualization using basic charts.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-76f5958" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Performing Calculations, Funtions and Formulas",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Selecting and naming ranges</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using AutoCalculate
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using functions and formulas
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using AutoSum and AutoFill
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using Date &amp; Time functions
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using text functions
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using the IF function
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Managing Workbook Information",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Managing information</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Clearing information
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Deleting and inserting ranges
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Moving and copying information
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Copying formulas
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Understanding relative, absolute, and mixed formulas
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Creating absolute and mixed references
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Copying values only
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using AutoComplete
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Working With Multiple Worksheets and Workbooks",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Working across worksheets &amp; workbooks</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Working with multiple-sheet formulas
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Consolidating information
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Linking information between workbooks
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Working with large worksheets
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Working With Data in Lists",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Understanding data lists</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Creating and removing subtotals
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using data validation
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Restricting cells to numbers/dates/times
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Restricting cells to a list of values
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Converting, sorting, filtering, and managing lists
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Using Illustations in Excel",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Working with Clip Art</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using shapes
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Working with icons
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Working with SmartArt
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : Working With Charts: Create and Modify Charts",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Creating different charts</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Modifying titles and labels
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Modifying Axes, Gridlines, and Legends
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Working with data tables
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Changing the data range
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Working with data series
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Deleting a chart
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 7 : Conditional Formatting",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Highlight cells rules</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Top/Bottom rules
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Data bars, color scales, and icon sets
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Adding your own formatting rules manually
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Showing only one icon
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Showing data bars and icons outside cells
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Representing trends with icon sets
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Building a Legend for your conditional formatting
                        </span>
                      </li>
                    </ul>
                  </>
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

export function CourseKeyAccountManagement() {
  return (
    <PageFrame
      title="Key Account Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7866 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-sales-marketing"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-a13105d"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Key Account Management"}
          description={
            "Develop the skills to manage high-value accounts, strengthen client relationships, and turn key customers into long-term business partnerships."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Identify the dynamics of account management, clients’ needs and buying behaviors.
              <br />
            </>,
            <>
              Plan and analyze a process to manage your key accounts successfully.
              <br />
            </>,
            <>
              Implement ways to create, build and maintain positive working relationships with your customers.
              <br />
            </>,
            <>
              Maintain customers’ account, maximize loyalty &amp; engagement, and increase revenue.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-fe352dc" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction to Key Account Management (KMA)",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Overview and definition</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Ways to influence your distributors
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          How is account management measured?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          20/80 rule
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Understanding Your Customers (Distributors)",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Who are your customers?</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Defining customer needs and expectations
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Identifying customer needs and expectations
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Analyzing Your Key Accounts",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Studying GAP analysis</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          SWOT analysis
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          PESTLE analysis
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Helping your accounts buy
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Consultative selling
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Generating an improvement plan for your distributors to enhance sales
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Client Consultaion",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Preparing for meetings</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Most important factors to discuss in a meeting
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Making the most of these meetings
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Account Management = Relationship Management",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Planning and mapping your accounts</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Building rapport
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Listening and questioning
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : Customer Engagement Programs",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Importance of building customer relationships and increasing customer loyalty
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Objectives of engagement programs
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Types of customer engagement programs
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Reviewing activities for existing customer engagement Programs
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 7 : After Sales Services",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">What are the types of after-sales services?</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Importance of after-sales services
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Value added in after-sales services
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Factors related to after-sales services
                        </span>
                      </li>
                    </ul>
                  </>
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

export function CourseMsPowerpoint() {
  return (
    <PageFrame
      title="Ms Powerpoint"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8341 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-ms-office"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-23ea34b"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Ms Powerpoint"}
          description={
            "Build practical PowerPoint skills to create clear, engaging presentations and communicate your ideas with confidence."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Identify the basic strategic management concepts and terminology.
              <br />
            </>,
            <>
              Formulate strategic plans to help organization advance and grow.
              <br />
            </>,
            <>
              Detect the strengths, weaknesses opportunities and threats (SWOT) that drive strategy.
              <br />
            </>,
            <>
              Identify strategies to better position your organization for long-term competitive advantage.
              <br />
            </>,
            <>
              Distinguish between different types and levels of strategy and strategy implementation.
              <br />
            </>,
            <>
              Translate strategy into action.
              <br />
            </>,
            <>
              Execute strategy and deliver results through people and processes.
              <br />
            </>,
            <>
              Establish strategic planning, monitoring and controlling mechanisms that ensure positive results.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-74b41cc" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Organizing Presentation Content",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Managing slide master and layouts</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Templates and themes
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Customizing your own theme and setting it as the default
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2: Introduction to Infographic",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Primitive and old ways used to present data</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          New trends in designing posters full of data and information
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Displaying 90% of your data in one infographic poster
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Converting statistics and data into infographics
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Comparison between the old way and the new infographic approach
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          How to research statistical data and information
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          What colors should I choose?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          How to choose my topic
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Advanced Diagrams and Charts in PowerPoint",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Creating different types of diagrams</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Creating and editing flowcharts using shapes
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Editing flowchart shapes and connectors
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Creating different types of charts
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Editing and formatting charts
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using images in chart columns or rows
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4: Advanced Visual Elements",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">3D models</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Icons
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Stock images, videos, and illustrations
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using external visual resources
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5: Setting up a Slide Show",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Planning your presentation</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Rehearsing timings
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using a consistent design scheme and adequate color contrast
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Embedding fonts in a presentation
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Saving as a video format
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using PowerPoint designer
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Working collaboratively on your presentations
                        </span>
                      </li>
                    </ul>
                  </>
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

export function CoursePowerfulNegotations() {
  return (
    <PageFrame
      title="Powerful Negotations"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7622 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-management-leadership training-programs-procurement-management training-programs-project-management training-programs-sales-marketing"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-b75703e"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Powerful Negotiations"}
          description={
            "Develop practical negotiation skills that help your teams communicate confidently, find common ground, and reach stronger outcomes in business discussions."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Define what negotiation is, what its features are, and why we need it.",
            "Describe what BATNA-WATNA-ZOPA concepts are, and their importance in becoming powerful negotiators.",
            "Identify the 5 negotiation styles in relation to Thomas Kilmann conflict resolution model.",
            "Differentiate and switch between the 5 different negotiation styles.",
            "Prepare and plan for a powerful negotiation following a 6-step structured process.",
            "Equip yourself with a skillset for negotiating powerfully and handling difficult negotiators.",
            "Practice and role play different situations for negotiation.",
          ]}
        />
        <CourseModules banner="design-6f9a0d4" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Negotiation Basics",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Defining negotiation</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Why negotiation
                        </span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">Negotiation benefits</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Negotiation barriers</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Negotiation enablers</span>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          How negotiation
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Negotiation key concepts
                        </span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">Develop powerful BATNAs</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Identify your WAP, ZOPA</span>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : The Negotiation Process",
                content: (
                  <Topics items={["The phases of negotiation process", "Good negotiation vs bad negotiation"]} />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Negotiation Key Skills",
                content: <Topics items={["Persuasion & Influence", "Listening", "Questioning", "Reframing"]} />,
                compact: true,
              },
              {
                title: "Module 4 : The Negotiation Outcomes & Styles",
                content: (
                  <Topics
                    items={[
                      "Negotiation outcomes assessment",
                      "Conflict resolution model",
                      "The different negotiation styles",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5 : Negotiating With Difficult People",
                content: (
                  <Topics
                    items={["Who are difficult people?", "Challenges of difficult people", "Dealing with challenges"]}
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
        <ClientQuote fullWidth />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseReportWriting() {
  return (
    <PageFrame
      title="Report Writing"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7711 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-e8c61c2 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Report Writing</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Develop the skills to organize information clearly, present findings effectively, and write reports that
                support informed business decisions.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <Link
                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                  href="/get-in-touch/"
                >
                  <span className="btn-text" data-text="Talk To Our Expert">
                    Talk To Our Expert
                  </span>
                  <i className="ui-btn3-icon fas fa-arrow-right" />
                </Link>
              </div>
            </Column>
            <Column className="col-md-6" />
          </ContainerRow>
        </div>
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Present technical documentation in a report for a variety of situations and audiences.",
            <>
              Gather data efficiently and select the relevant information for your readers.
              <br />
            </>,
            <>
              Choose words that support your message and do not distract your reader.
              <br />
            </>,
            <>
              Assess the best places to use graphics and choose the right image to support your content.
              <br />
            </>,
            <>
              Learn proofreading tricks to avoid typical business writing mistakes.
              <br />
            </>,
            <>
              Organize ideas using different tools into a clear, logical structure before beginning to write.
              <br />
            </>,
            "Practice and role play different situations for negotiation.",
          ]}
        />
        <CourseModules banner="design-9e99b8e" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              { title: "Module 1: Overview of Technical and Business Writing", content: "", compact: true },
              {
                title: "Module 2 : Attributes of Technical Communication",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Technical subject</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Purpose and objective
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Conveys information, facts and data
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Impersonal and concise writing in technical fields
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Suitable writing style and format for technical environments
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using references
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Define the Audience / Recipients",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Determining your audience and choice of words and style</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Familiarity
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Education level
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Receptiveness
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Audience types and level of expertise
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              { title: "Module 4 : Establish your Pupose and the Delivery Medium", content: "" },
              {
                title: "Module 5 : Organize the Structure",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Planning your writing</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Develop a timeline
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Create a statement of purpose
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Decide on an organizational style to arrange your ideas
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Compose an outline to express your ideas
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : Report Writing Techniques: During Stage: Producing a stunning Report",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">A style guide to good report writing</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Technical report style
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Achieving a good style
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Choosing your words carefully
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Principles for effective report writing
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Charting and visualization techniques
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              { title: "Module 7 : Editing & Proofreading: Post-Stage", content: "" },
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

export function CourseRiskManagement() {
  return (
    <PageFrame
      title="Risk Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7740 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-e7b02a2 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Risk Management</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Build practical risk management skills to identify potential risks, assess their impact, and take
                informed action before they disrupt your organization’s goals.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <Link
                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                  href="/get-in-touch/"
                >
                  <span className="btn-text" data-text="Talk To Our Expert">
                    Talk To Our Expert
                  </span>
                  <i className="ui-btn3-icon fas fa-arrow-right" />
                </Link>
              </div>
            </Column>
            <Column className="col-md-6" />
          </ContainerRow>
        </div>
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Recognize the importance of implementing a risk management strategy.
              <br />
            </>,
            <>
              Explain framework &amp; process for the management of risk.
              <br />
            </>,
            <>
              Explore methods used to plan and implement risk management actions.
              <br />
            </>,
            <>
              Practice the use of risk management tools and techniques.
              <br />
            </>,
            <>
              Identify how to use risk management to ensure compliance with corporate policies and governmental
              regulations.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-e0cdd24" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Understanding Risk Management",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The need for risk management and its benefits to the business
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Importance of the effective identification, assessment &amp; management of risk
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Definition of a risk
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Difference between risks, issues and assumptions
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Requirements for effective risk management
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Barriers to effective risk management and how to address them
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Five Elements of Risk Management",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Scope and intensity of risk management</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Degree of risk tolerance considered acceptable to the organization
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The risk management process
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Roles &amp; responsibilities in risk management
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Documents and products used in risk management
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Identifying All Credible Risks",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Types &amp; categories of risks present in specific business areas
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Methods of capturing the relevant risks and how to use them
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Describing risks to enable effective risk analysis
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Identifying the causes of risks
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Classifying identified risks to aid analysis
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Identifying residual risk that remains after existing business controls have been taken into
                          account
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Assessment of Identified Risks",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Three business reasons for analyzing risk</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Risk analysis to convert risk statements into decision-making information
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Risk analysis process
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Establishing criteria for determining probability &amp; severity of impact for risk assessment
                          consistency
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The risk assessment matrix
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Determining overall risk level: High, medium or low
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Action Planning",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Risk management action planning, focusing on high-level risks
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The five major types of actions for managing risks
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Examples of the five major types of actions for managing risks
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : Using a Risk Register",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Purpose of recording risk details in a risk register</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Details to include in the risk register
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Importance of allocating an owner for each risk
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Responsibilities of the risk owner and the support they require
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using the risk register for monitoring and controlling risks
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 7 : Updating the Risk Register Risk Monitoring & Control",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The steps and actions involved in monitoring and controlling risk
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Limit testing method to monitor and control medium- and low-level risks
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Frequency of monitoring &amp; controlling risks
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Communicating risk monitoring results with key staff &amp; stakeholders
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Managing stakeholders’ perceptions
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Tracking changes in risks
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 8: Closure of Management of Each Risk",
                content: (
                  <>
                    <ul>
                      <li>
                        <span className="tw:text-white!">
                          Recording of closure or passing of risk on the Risk Register
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          Recording of action taken to mitigate and manage the risk
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 9 : Capturing Lessons Learned From Risk Management For Use in Future Risk Management",
                content: "",
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Risk Management."}
          links={[{ href: "/trainingprograms/feasibility-study/", label: "Feasibility Study Course" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseTheGoalScorer() {
  return (
    <PageFrame
      title="The Goal Scorer"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7602 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-87037cf site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">The Goal Scorer</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Help your teams turn ambitious goals into clear actions, focused priorities, and measurable results.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <Link
                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                  href="/get-in-touch/"
                >
                  <span className="btn-text" data-text="Talk To Our Expert">
                    Talk To Our Expert
                  </span>
                  <i className="ui-btn3-icon fas fa-arrow-right" />
                </Link>
              </div>
            </Column>
            <Column className="col-md-6" />
          </ContainerRow>
        </div>
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Identify the difference between goal and an aspiration vision.",
            "Discover the psychology of goal setting and how it helps in achieving results.",
            "Develop awareness of the importance of setting SMART goals.",
            "Master the use of SMARTER goals and objectives.",
            "Better organize time and prioritize goals to achieve tasks.",
          ]}
        />
        <CourseModules banner="design-3d618c9" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Values, attitude, behavior and perception</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          What is Goal Setting?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Importance of Goal Setting
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Goals and Objectives",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">SMART vs. SMARTER goals and objectives</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Objectives as outcomes, not process
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Objectives as results of an activity
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Characteristics of appropriate goals and objectives
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Setting challenging but achievable goals and objectives
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          SMART objectives VR activity
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Aligning Goals With Corporate Strategy",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Identifying the corporate goals and strategy</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Short-, medium-, and long-term planning
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Positioning yourself against corporate strategy
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Dealing with competing interests
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Enacting Effective Work Strategies",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Avoid procrastination</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Planning wisely
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Criteria of effective action plans
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Prioritizing your goals
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Revising goals as needs change
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Measuring & Assessing Goals Outcomes",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Evaluating self and team performance</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          SWOT analysis
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Measuring success with indicators
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The personal development plan with SMART objectives
                        </span>
                      </li>
                    </ul>
                  </>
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

export function CourseTheProfessionalPlanning() {
  return (
    <PageFrame
      title="The Professional Planning"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7595 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-75ca2b3 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">The Professional Planning</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Build practical planning skills that help professionals set clear priorities, organize their work, and
                turn goals into focused, achievable plans.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <Link
                  className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up ui-btn3-icon-right hover-icon-right btn btn-md btn-primary tw:text-[0.75rem]! tw:font-medium! tw:[padding:1rem_2rem]!"
                  href="/get-in-touch/"
                >
                  <span className="btn-text" data-text="Talk To Our Expert">
                    Talk To Our Expert
                  </span>
                  <i className="ui-btn3-icon fas fa-arrow-right" />
                </Link>
              </div>
            </Column>
            <Column className="col-md-6" />
          </ContainerRow>
        </div>
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Apply the right skills necessary to complete work effectively and efficiently.",
            "Plan and schedule work-related tasks by using basic project planning tools.",
            "Integrate proven time management techniques into your daily life.",
            "Master the use of SMART Vs. SMARTER goals and objectives.",
            "Learn how to proactively schedule tasks, construct weekly plans and daily to-do lists.",
          ]}
        />
        <CourseModules banner="design-18293c7" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Essentials of Planning & Organizing",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Defining planning</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Importance of planning and its role in increasing productivity
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Definition of efficiency and effectiveness at work
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Achieving your Goals, Start of Planning Process",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Goals vs. Objectives</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          S.M.A.R.T.E.R. goals
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          80/20 rule
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Revising goals as needs change
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Planning Tools",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Criteria of effective action plans</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Developing an action plan
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Developing a Gantt chart
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Managing your Time Effectively",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Why time management skills?</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Identifying time wasters
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Eliminating time wasters
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Setting Priorities",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Eisenhower matrix</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Eat the Frog
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : Executing and Reviewing",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Parkinson’s law</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Pomodoro technique
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 7 : Managing your Personal Working Space",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Using calendars, lists, personal organizers, weekly and monthly planners
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Staying on top of meetings and appointments
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Meeting notes
                        </span>
                      </li>
                    </ul>
                  </>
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

export function CourseTheSalesAchiever() {
  return (
    <PageFrame
      title="The Sales Achiever"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7860 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-business-skills training-programs-sales-marketing"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-4988c97"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"The Sales Achiever"}
          description={
            "Equip your sales team with practical skills to build stronger customer relationships, navigate objections, and turn opportunities into measurable results."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Increase productivity and achieve sales target through improving customers’ relations and understanding
              customers’ needs.
              <br />
            </>,
            <>
              Improve selling skills and create selling opportunities.
              <br />
            </>,
            <>
              Understand the buying motives of the potential customers.
              <br />
            </>,
            <>
              Interpret customer’s responses and build on them to close the deal.
              <br />
            </>,
            <>
              Identify your customers’ needs and buying criteria, even when they don’t want to tell you.
              <br />
            </>,
            <>
              Master prospecting and sales preparation.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-7662edf" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction to Sales Management",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Good selling vs. Great selling</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Knowledge, skills, and attitude
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Qualities of top salespeople
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Developing Your Selling Skills",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Effective communication</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Communication model
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Verbal and non-verbal signals
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Reading body language and facial expressions
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The four behavioral styles
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Identification of each style
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Adapting to each style
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Persuasion and influence skills
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Questioning skills
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Rapport building
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Customer Centered Approach",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Customer-Centred vs. Product-Centred</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Sales funnel: How does your customer buy?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Customers’ buying motives
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Differentiating needs and expectations
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Ways to approach new customers
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Customers’ responses
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Positive/Negative responses
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Sales Approach",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Pre-Stage: Prospecting and preparation</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Objectives setting plan
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Sales pitch flow
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          During stage
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Types of sales approaches
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Sales methodologies
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The four steps of the sales process
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Questioning techniques
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Open/Closed probes
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Forms of probing
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Open/Closed-Ended questions
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Closing stage
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Direct close
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Step-by-Step close
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Summary close
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Incentive close
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Post-Sale analysis
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Introduction to Cross Selling and Up Selling",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          What is the difference between cross-selling and up-selling?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Practical cross-selling and up-selling techniques
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Importance of cross-selling and up-selling
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : When is the Time to Up-Sell/Cross Sell",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">During the product offer?</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          During questioning?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          During the decision-making process?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          During cost calculation?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Upon making the decision?
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          During payment?
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 7 : Practical Cross/Up Selling Techniques",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Identifying the types of cross-selling and up-selling styles to use
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Listening for cross-selling and up-selling opportunities
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Creating desire and opportunities for cross-selling
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Making the transition conversationally to the offer
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Powerful language to grab interest
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Presenting the best-matched offers persuasively
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Upgrading products and services
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Matching benefits
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Gaining commitment and closing the sale
                        </span>
                      </li>
                    </ul>
                  </>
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
