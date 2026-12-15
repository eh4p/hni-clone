import { Column, ContainerRow, ExpertLink, Partners } from "@/app/components/Sections";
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

export function CourseBuildACollaborativeTeam() {
  return (
    <PageFrame
      title="Build a Collaborative Team"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7789 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership training-programs-team-development"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-d7ba98f site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal as="div" className="site-u-heading design-eec740c design-3ab3ada" data-appear-animation="fadeIn">
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Build a Collaborative Team</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Help managers build teams that work well together, with clear roles, strong trust, and the collaboration
                habits that lift overall productivity.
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
              Acquire key competencies to build and empower your team.
              <br />
            </>,
            <>
              Allocate team roles according to different types of team members.
              <br />
            </>,
            <>
              Discover how teams develop over time according to Tuckman’s Model.
              <br />
            </>,
            <>
              Identify different personality types and team roles and how to build rapport with team members.
              <br />
            </>,
            <>
              Boost team productivity by building and promoting trust as a key pillar of team strength.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-75bac7c" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Building a Team",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Understanding team dynamics</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The 5 behaviors of cohesive teams</span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">Result</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Accountability</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Commitment</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Conflict</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Trust</span>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2: Different Roles in The Team",
                content: (
                  <Topics
                    items={[
                      "Belbin team Roles – the different types of team members.",
                      "Grouping team members by role.",
                      "Forming a balanced team based on the team roles.",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Building Teams and Cultures",
                content: (
                  <Topics
                    items={[
                      "The Tuckman’s model in team development stages.",
                      "Hiring and training new employees.",
                      "Establishing the right climate.",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Setting Performance Goals",
                content: (
                  <Topics
                    items={[
                      "Understanding organizational vision and strategy.",
                      "Finding or building the common vision.",
                      "The team charter.",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Commitment and Common Purpose",
                content: (
                  <Topics
                    items={[
                      "Humanizing teams.",
                      "Levels of commitment.",
                      "Teams and the hierarchy of needs.",
                      "Sources of common purpose.",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Finding Motivation",
                content: (
                  <Topics
                    items={[
                      "Understanding motivators.",
                      "Helping employees find meaning in their jobs.",
                      "Herzberg’s Hygiene theory.",
                      "The art of appreciation.",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7: The Ethos of an Empowering Leader",
                content: (
                  <Topics
                    items={[
                      "Sharing goals and direction.",
                      "Building trust.",
                      "Availing information.",
                      "Delegating.",
                      "Appreciating and giving feedback.",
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

export function CourseCrisisManagement() {
  return (
    <PageFrame
      title="Crisis Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7952 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership training-programs-operational-excellence"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-095a146"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Crisis Management"}
          description={
            "Prepare your organization to respond to a crisis with a clear plan, controlled communication, and a practical path back to normal operations."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Conduct a crisis audit and manage risks",
            "Explain the benefits of business recovery and continuity planning.",
            "Explore ways to establish the means for business continuity.",
            <>
              Apply the crisis management process and use effective crisis communication.
              <br />
            </>,
            "Identify the role of an emergency operations center.",
            "Master techniques to help your organization recover from a crisis.",
          ]}
        />
        <CourseModules banner="design-1ac08ab" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module1: Crisis Management Basics",
                content: (
                  <Topics
                    items={[
                      "What is crisis management?",
                      "Why is crisis management important?",
                      "Identifying a crisis",
                      "Crisis stages",
                      "The crisis management team",
                      "The role of the crisis manager",
                      "The psychology of Crisis management decisions",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Conducting the Crisis Audit",
                content: (
                  <Topics
                    items={[
                      "Why audit?",
                      "Understanding mission-critical activities",
                      "Threats & risks facing your organization",
                      "Using a risk matrix",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Performing a Risk Level Analysis",
                content: (
                  <Topics
                    items={[
                      "Business impact assessments and risk analysis",
                      "The four categories",
                      "Risk mitigations that are cost effective",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Developing a Response Process",
                content: (
                  <Topics
                    items={[
                      "Crisis management policy",
                      "Crisis management organization",
                      "Crisis response process",
                      "Dos and don’ts, hints and tips for successfully managing a crisis",
                      "Checklists of things to remember",
                      "Emergency response scenarios",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Establishing an Emergency Operations Center",
                content: <Topics items={["EOC considerations", "The EOC and the crisis management team"]} />,
              },
              { title: "Module 6: Crisis Communication", content: "" },
              {
                title: "Module 7: Building Business Continuity and Recovery",
                content: (
                  <Topics
                    items={[
                      "Business continuity strategies",
                      "The role of disaster recovery in crisis management",
                      "Planning for disaster recovery and business continuity",
                      "Damage control",
                      "Essential crisis plan elements",
                      "Maintaining and testing plans",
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
          intro={"Programs that pair well with Crisis Management."}
          links={[{ href: "/trainingprograms/resilient-leader/", label: "Resilient Leader Program" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseDataDrivenDecisionMaking() {
  return (
    <PageFrame
      title="Data Driven Decision Making"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7890 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-b48b255 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal as="div" className="site-u-heading design-eec740c design-3ab3ada" data-appear-animation="fadeIn">
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Data Driven Decision Making</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Help your teams read data properly, separate signal from noise, and base everyday business decisions on
                evidence instead of assumptions.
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
            "Define what negotiation is, what its features are, and why we need it.",
            "Break down complex problems and situations into smaller, manageable components.",
            "Visualize data.",
            "Evaluate and makes decisions in accordance with data analysis",
            "Demonstrate knowledge of the benefits and risks of a chosen decision by setting up or recommending plans to mitigate or strengthen decisions.",
            "Implement a data-driven decision-making project.",
          ]}
        />
        <CourseModules banner="design-944aa24" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction",
                content: (
                  <Topics
                    items={[
                      "Understand the context",
                      "Win-Win decisions",
                      "Problem-solving model overview",
                      "Decision-making process",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Information Gathering",
                content: (
                  <Topics
                    items={[
                      "Types of information",
                      "Methods of gathering information",
                      "Key questions to ask",
                      "Data interpretation",
                      "Bad data",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Defining the Problem/Situation Analysis",
                content: <Topics items={["Developing a problem statement"]} />,
                compact: true,
              },
              {
                title: "Module 4: Impact of Data Analysis and Visualization",
                content: (
                  <Topics
                    items={[
                      "Distinguishing between symptoms and causes",
                      "Fishbone diagram / “Ishikawa Diagram”",
                      "Possible causes – interrelationship diagrams",
                    ]}
                  />
                ),
              },
              { title: "Module 5: Data Driven Process Improvement", content: "" },
              { title: "Module 6: Data Focused Vs Outcome Driven", content: "" },
              {
                title: "Module 7: Create Alternative Solutions",
                content: (
                  <>
                    <ul>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The Thinking mechanism, group thinking, brainstorming, brainwriting, affinity diagrams, the
                          six thinking hats, the wheel of multiple perspectives, concept fans, and nominal grouping
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              { title: "Module 8: Enhanced Decision-Making Strategy", content: "" },
              {
                title: "Module 9: Evaluating Options and Decision Making",
                content: (
                  <Topics
                    items={[
                      "Deciding how to decide",
                      "Grid analysis (weighted worksheet)",
                      "The Decision Matrix",
                      "Paired comparison analysis",
                      "The morphological Matrix",
                      "Force field analysis",
                    ]}
                  />
                ),
              },
              { title: "Module 10: Planning, Implementation, Monitoring and Evaluating", content: "" },
              { title: "Module 11: Data-Driven Decision-Making Project", content: "" },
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

export function CourseDelegationAndEmpowerment() {
  return (
    <PageFrame
      title="Delegation and Empowerment"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7931 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-8c05db8"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Delegation and Empowerment"}
          description={
            "Help managers delegate with confidence, choose the right person for each task, and empower their teams without losing control of the outcome."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Define explore the value of delegation and its effect on your career success as a leader.",
            "Recognize the barriers to successful delegation.",
            "Explain the step in effective delegation.",
            "Learn how to choose the right person to delegate to.",
            "Delegate the correct level of authority.",
            "Monitor delegated tasks.",
            "Utilize delegation for the right reasons",
            "Provide constructive feedback for continuous improvement.",
          ]}
        />
        <CourseModules banner="design-8676a28" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Delegation",
                content: (
                  <Topics
                    items={[
                      "What is delegation?",
                      "Why is delegation important?",
                      "Manage a delegation meeting",
                      "The delegation processes",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Delegating the Task",
                content: (
                  <Topics
                    items={[
                      "Break down the delegated task",
                      "Delegation Stages",
                      "Use the suitable templates",
                      "Describe Goals",
                      "Delegation assignment checklist",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Select The Right Person",
                content: (
                  <Topics
                    items={[
                      "The right person for the task",
                      "The right amount of authority",
                      "Give a clear timeline",
                      "The value of questions",
                      "Empowerment practices",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Monitoring Delegation",
                content: (
                  <Topics items={["Measure progress", "Monitoring the delegated task", "Evaluate the delegation"]} />
                ),
              },
              { title: "Module 5: Feedback", content: <Topics items={["SBI model", "Constructive feedback"]} /> },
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

export function CourseEmotionallyIntelligentLeader() {
  return (
    <PageFrame
      title="Emotionally Intelligent Leader"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7722 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-74c4089"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Emotionally Intelligent Leader"}
          description={
            "Help your leaders understand and manage emotions, read their teams accurately, and lead with the self-awareness that drives stronger performance."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Outline the key pillars that make up an emotionally intelligent leader.
              <br />
            </>,
            <>
              Recognize the impact of EQ on the organizations.
              <br />
            </>,
            <>
              Identify the impact of emotions on individual performance.
              <br />
            </>,
            <>
              Define Emotional Self-Expression as a component of EQ.
              <br />
            </>,
            <>
              Identify social awareness as a component of EQ.
              <br />
            </>,
            <>
              Explain the role of EQ in managing stress at work.
              <br />
            </>,
            <>
              Analyze different personality profile.
              <br />
            </>,
            <>
              Demonstrate strategies to enhance EQ in teams.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-d9a671f" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              { title: "Module 1 : Essential Characteristics of a Great Leader", content: "", compact: true },
              {
                title: "Module 2: Emotional Intelligence For Leaders Overview",
                content: (
                  <Topics
                    items={[
                      "Why EQ is significant in organizations",
                      "Understanding emotions",
                      "What is emotional intelligence",
                      "EQ-I Model",
                      "Emotionally intelligent leader",
                      "Self-Awareness and Self-Actualization",
                      "Self-Awareness Activities",
                      "Emotional self-expression in organizations",
                      "Personality profiles",
                      "Social awareness and building relationships",
                      "The role of empathy in organizations",
                      "Effective use of EQ techniques and tactics",
                      "Dealing with difficult colleagues",
                      "EQ and responding to stress",
                      "Reacting to tough situations",
                      "EQ and decision making",
                      "Impulse control in organizations",
                      "EQ and managing performance",
                      "Helps teams to enhance their EQ",
                      "The highly emotionally intelligent leader",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Emotionally Intelligent Leader."}
          links={[{ href: "/trainingprograms/emotional-intelligence/", label: "Emotional Intelligence Training" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseLeadTheChange() {
  return (
    <PageFrame
      title="Lead The Change"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7922 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-67b1f3c"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Lead The Change"}
          description={
            "Equip your leaders to guide people through organizational change, handle resistance openly, and keep teams steady and productive throughout."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Define types and reasons of organizational changes",
            "Dealing with challenges that may occur as a result of changes",
            "Lead an effective process to benefit from change within your organization",
            "Assess and categorize risks that may occur during change using risk matrix",
            "Using different strategies to deal with resistance to change.",
            "Develop resilience through change.",
            "Use effective communication to encourage employees being a part of the change.",
            "Track and evaluate the change and its impact on the organization.",
          ]}
        />
        <CourseModules banner="design-1c16ce3" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Change: The Inevitable Reality",
                content: (
                  <Topics
                    items={[
                      "Change Management Concept",
                      "Organizational change",
                      "Reasons and common areas of change",
                      "What makes change so challenging?",
                      "Why change fails?",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Assess The Situation",
                content: (
                  <Topics
                    items={[
                      "Rate your managing change skills",
                      "Ensure change fundamentals are in place",
                      "Change management basic models",
                      "Lewin’s three-stage",
                      "Model of change",
                      "Bridges transition model.",
                      "Adkar model.",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: PME Three Phases of Leading Change (Prepare-Make-Endure)",
                content: "",
                compact: true,
              },
              {
                title: "Module 4: Prepare Change",
                content: (
                  <Topics
                    items={[
                      "What does success mean to the organization?",
                      "What should people do differently based on the change?",
                      "What are the core roles to achieve success?",
                      "The Impact of Change on Groups",
                      "Departmental readiness",
                      "The 5 stages of adoption",
                      "Identifying the risks- probability and impact matrix",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Make The Change",
                content: (
                  <Topics
                    items={[
                      "Create change management plans for stakeholders",
                      "Setting a clear vision for the future",
                      "Communicating details, reasons, and benefits of change",
                      "Encouraging employees to sharetheir inputs",
                      "Track progress",
                      "What modifications do we need to make?",
                      "Avoiding common mistakes",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Individuals’ Reactions to Organizational Changes",
                content: (
                  <Topics
                    items={[
                      "Kubler-Ross’s change curve model",
                      "Transitioning between stages of change",
                      "Coaching people through the change curve",
                      "Dealing with denial and confusion as a result of changes",
                      "Resisting changes",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7: Evaluate The Results",
                content: (
                  <>
                    <ul>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Build capacity for continuous change and development</span>
                      </li>
                    </ul>
                  </>
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Lead The Change."}
          links={[{ href: "/trainingprograms/business-coping-with-change/", label: "Business Coping with Change" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseLeadershipSkills() {
  return (
    <PageFrame
      title="Leadership Skills"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7691 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-6c4e8c2 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <div className="site-u-heading design-eec740c design-3ab3ada">
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Leadership Skills</h1>
                </div>
              </div>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Build the core leadership skills managers need to adapt their style, delegate with confidence, and bring
                out the best in every team member.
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
              Get a better knowledge of the duties that come with being a leader.
              <br />
            </>,
            <>
              Identify the situational leadership model and its impact on team members.
              <br />
            </>,
            <>
              Identify, improve, and learn to implement an appropriate style of leadership.
              <br />
            </>,
            <>
              Develop skills necessary to thrive as a leader in this new era.
              <br />
            </>,
            <>
              Use delegation and motivation techniques to engage the team members
              <br /> Practice coaching skills.
            </>,
          ]}
        />
        <CourseModules banner="design-be58d5e" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module1: Introduction",
                content: (
                  <Topics
                    items={[
                      "Define leadership",
                      "The 5 levels of leadership",
                      "The 4 types of leadership styles",
                      "Developmental needs & levels",
                      "Style of leader vs. Readiness of followers",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Introduction to Emotional Intelligence for Leaders",
                content: (
                  <Topics items={["Self awareness", "Johari window", "Personality types", "Social awareness"]} />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Hersey- Blanchard Situational Leadership Model",
                content: <Topics items={["Persuasion & Influence", "Listening", "Questioning", "Reframing"]} />,
                compact: true,
              },
              { title: "Module 4: Building Functional & Effective Teams", content: "" },
              {
                title: "Module 5: Delegation & Motivation",
                content: <Topics items={["Levels of delegation", "How to delegate"]} />,
              },
              {
                title: "Module 6: Data Driven Decision Making",
                content: (
                  <Topics
                    items={[
                      "Analytical and creative problem solving",
                      "Problem-solving vs decision making",
                      "Elements of creative thinking",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7: Coaching",
                content: (
                  <Topics
                    items={[
                      "Purposes of coaching",
                      "Skill/will matrix",
                      "The leader coaching role",
                      "Coaching competencies",
                      "The coaching conversation continuum",
                      "The GROW model",
                      "The coaching journey",
                      "Benefits of setting clear goals",
                      "Barriers to effective coaching",
                      "SBI feedback model",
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

export function CourseMotivatingAndInfluencingOthers() {
  return (
    <PageFrame
      title="Motivating and Influencing Others"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7899 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row overlay bgCover HeaderServ design-71891e2 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal as="div" className="site-u-heading design-eec740c design-3ab3ada" data-appear-animation="fadeIn">
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Motivating and Influencing Others</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Build the influencing and motivation skills that help professionals bring people on board, energize
                their teams, and get results through others.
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
            "Build a positive team culture for team members.",
            "Apply theories of motivation in the workplace.",
            "Relate between motivation and team performance.",
            "Implement best practices for influencing and motivating peers, managers, subordinates, customers and other stakeholders.",
            "Develop the motivation and skills to promote effective communication and enhance productivity.",
          ]}
        />
        <CourseModules banner="design-0bbe2a6" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Building a Positive Team Culture",
                content: (
                  <Topics
                    items={[
                      "Leadership in a multicultural environment",
                      "Hofstede cultural dimensions",
                      "The six dimensions",
                      "Building trust",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Motivation",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">What is motivation?</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Types of motivators</span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">Intrinsic</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Extrinsic</span>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Motivation drivers</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">What happens when motivation is lost?</span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Motivation in Workplace",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Motivation theories:</span>
                        <i className="site-info-icon fas fa-check" />
                        <ul>
                          <li>
                            <span className="tw:text-white!">Maslow’s needs theory</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Herzberg’s motivation-hygiene theory</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">McClelland’s need theory</span>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Aspects and strategies of motivation in the workplace</span>
                        <i className="site-info-icon fas fa-check" />
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4: Making Your Leadership Techniques More Influential",
                content: (
                  <Topics
                    items={[
                      "Flexibility and effective strategies of persuasion",
                      "The 4MAT strategy of positive influence",
                      "Assertiveness and aggressiveness in the workplace",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Motivating Your Team",
                content: (
                  <Topics
                    items={[
                      "Commonalities between Herzberg’s motivational theory and Maslow’s",
                      "Hierarchy of needs",
                      "Vroom expectancy theory",
                      "Other motivational factors and tools.",
                      "Using situational leadership as a motivation tool",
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

export function CoursePersonalBranding() {
  return (
    <PageFrame
      title="Personal Branding"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7818 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-a668085 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Personal Branding</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Help professionals define how they want to be known, build a credible personal brand, and present
                themselves consistently at work.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <ExpertLink />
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
              Define what personal Branding is about.
              <br />
            </>,
            <>
              Summarize the importance of your personal brand and its impact on business.
              <br />
            </>,
            <>
              Build a strong personal brand.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-93483d0" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              { title: "Module 1: Importance of Impressions", content: "", compact: true },
              { title: "Module 2 : What's a Personal Brand?", content: "", active: true, compact: true },
              { title: "Module 3 : Character Ethics VS. Personality Ethics", content: "", compact: true },
              { title: "Module 4 : Principles & Values", content: <Topics items={["Value survey"]} /> },
              {
                title: "Module 5 : Your Personal Brand",
                content: (
                  <Topics
                    items={[
                      "What words would you use to describe each person?",
                      "What do you think their values are?",
                      "What job do you think they do?",
                      "Do you like them?",
                    ]}
                  />
                ),
              },
              { title: "Module 6 : Importance of a Personal Brand", content: "" },
              {
                title: "Module 7 : Attributes of Personal Branding",
                content: (
                  <Topics
                    items={["Positioning yourself", "Building your reputation", "Crafting your elevator pitch"]}
                  />
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Personal Branding."}
          links={[{ href: "/trainingprograms/digital-marketing/", label: "Digital Marketing Training" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseResilientLeader() {
  return (
    <PageFrame
      title="Resilient Leader"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7946 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-b64a996"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Resilient Leader"}
          description={
            "Help your leaders stay steady under pressure, recover quickly from setbacks, and keep their teams focused through demanding periods."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Define what is leadership and what is the skill set of an effective leader.",
            "Differentiate between leadership and management.",
            "Discuss resilience types and their impact on leaders.",
            "Identify the four pillars of the resilient leadership model.",
            "Use growth mindset in leading collaborative team.",
            "Apply on taking initiatives in the workplace.",
          ]}
        />
        <CourseModules banner="design-51194e2" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction to Leadership",
                content: (
                  <Topics
                    items={[
                      "Introduction to leadership",
                      "Management role in the organization, responsibilities, authority and accountability",
                      "Difference between leadership and management",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Essentials of Management and Leadership",
                content: <Topics items={["Traits needed in a leader", "What are management skills?"]} />,
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Resilience Types",
                content: <Topics items={["Physical, mental, emotional, and social"]} />,
                compact: true,
              },
              {
                title: "Module 4: Leadership in the 21st Century",
                content: (
                  <Topics
                    items={[
                      "The 10 most important skills for leaders in the 21st century",
                      "Resilient leadership model",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Pillar 1: Assess & Reflect",
                content: <Topics items={["Leadership effectiveness assessment"]} />,
              },
              {
                title: "Module 6: Pillar 2: Continuous Learning & Growth",
                content: <Topics items={["The fixed mindset Vs the growth mindset", "Taking initiative"]} />,
              },
              {
                title: "Module 7 : Pillar 3: Be Purpose-Driven",
                content: <Topics items={["Setting goals & plans", "Smart objective VR"]} />,
              },
              {
                title: "Module 8: Pillar 4: Cultivate Relationships",
                content: (
                  <Topics
                    items={["X&Y activity", "Tuckman’s stages of team development", "Building a collaborative team"]}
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

export function CourseStrategicThinkingAndPlanning() {
  return (
    <PageFrame
      title="Strategic Thinking And Planning"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7938 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-leadership-management training-programs-management-leadership training-programs-operational-excellence"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-efb954f"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Strategic Thinking And Planning"}
          description={
            "Build the strategic thinking skills to read the bigger picture, set a clear direction, and translate long-term plans into practical action."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Identify the basic strategic management concepts and terminology.",
            "Formulate strategic plans to help organization advance and grow.",
            "Detect the strengths, weaknesses opportunities and threats (SWOT) that drive strategy.",
            "Identify strategies to better position your organization for long-term competitive advantage.",
            "Distinguish between different types and levels of strategy and strategy implementation.",
            "Translate strategy into action.",
            "Execute strategy and deliver results through people and processes.",
            "Establish strategic planning, monitoring and controlling mechanisms that ensure positive results.",
          ]}
        />
        <CourseModules banner="design-86c42ce" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Strategic Thinking",
                content: (
                  <Topics
                    items={[
                      "Strategic thinking vs. strategic planning & “helicopter view”",
                      "Elements for strategic success",
                      "Recognizing the need for change",
                      "Benefits of strategic management",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Formulating Strategy",
                content: (
                  <Topics
                    items={[
                      "Vision and mission statements",
                      "Organizational core values",
                      "Planning: strategic, tactical, and operational",
                      "The strategic planning and control process",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Company Analysis (Internal and External Assessment)",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Tools &amp; techniques for internal analysis
                          <br />
                        </span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">The SWOT analysis</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Balanced scorecard</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Value chain analysis</span>
                          </li>
                        </ul>
                      </li>
                      <li className="tw:list-[none]!"></li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4: Tools & Techniques for External Analysis",
                content: (
                  <Topics
                    items={[
                      "PEST/PESTLE analysis",
                      "Competitive advantage / unique selling points",
                      "The extended boston consulting growth share matrix",
                      "Porter’s five competitive forces",
                      "Growth drivers",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5 : Coaching-Based Performance",
                content: (
                  <Topics
                    items={[
                      "Monitoring the strategic plan implementation",
                      "Developing control systems and performance measures",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Setting Strategic Objectives",
                content: (
                  <Topics
                    items={[
                      "SMART(ER) objectives and goals",
                      "Criteria of effective action plans",
                      "Linking goals, strategies, action plans, and budgets",
                    ]}
                  />
                ),
              },
              { title: "Module 7: Communicating The Strategic Plan", content: "" },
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
