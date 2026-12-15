import { Column, ContainerRow, ExpertLink, Partners } from "@/app/components/Sections";
import Reveal from "@/app/components/Reveal";
import {
  CourseHero,
  CourseDetails,
  CourseModules,
  Accordion,
  ProgramBreadcrumb,
  Topics,
} from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function CourseBusinessEtiquette() {
  return (
    <PageFrame
      title="Business Etiquette"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7695 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-administration-skills training-programs-business-skills"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-67eda2f"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Business Etiquette"}
          description={
            "Develop the professional communication, conduct, and interpersonal skills needed to represent yourself and your organization with confidence in any business setting."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Make introductions and present self effectively.",
            <>
              Develop the good business manners that open doors.
              <br />
            </>,
            "Refine personal appearance and professional image to build trust and credibility.",
            "Determine workplace and phone calls etiquette.",
            "Examine the importance of e-mail etiquette.",
            "Identify how to avoid common e-mailing pitfalls and mistakes.",
            <>
              Master business communication etiquette.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-0ed290d" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction to Business Etiquette",
                content: (
                  <Topics
                    items={[
                      "Definition",
                      "Etiquette awareness",
                      "Importance of business etiquette",
                      "Pillars of business etiquette",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : First Encounter Etiquette",
                content: (
                  <Topics
                    items={[
                      "Making a great first impression",
                      "Self-introduction and introducing others professionally",
                      "Remembering names",
                      "Chit-Chat (4 levels of conversation)",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Communication Etiquette",
                content: (
                  <Topics
                    items={["Body language basics", "Active listening skills", "Attitude and perception by others"]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4 : Workplace Etiquette",
                content: <Topics items={["Office etiquette", "Personal space and privacy"]} />,
              },
              {
                title: "Module 5 : Phone Calls Etiquette",
                content: <Topics items={["Phone and cell phone do’s and don’ts", "Hold and transfers"]} />,
              },
              {
                title: "Module 6 : Meeting Etiquette",
                content: <Topics items={["Before meeting", "During meeting", "After meeting"]} />,
              },
              {
                title: "Module 7 : Dressing for Success",
                content: (
                  <Topics
                    items={[
                      "Guidelines for appropriate business attire",
                      "Maintaining a consistent image",
                      "Interpreting the dress codes",
                    ]}
                  />
                ),
              },
              {
                title: "Module 8 : Email Etiquette",
                content: (
                  <Topics
                    items={[
                      "Common mistakes in writing and replying to e-mails",
                      "E-mailing management vs. E-mailing co-workers",
                      "Managing e-mail attachments",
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

export function CourseBusinessWriting() {
  return (
    <PageFrame
      title="Business Writing"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7702 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-administration-skills training-programs-business-skills"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-2a32825"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Business Writing"}
          description={
            "Build clear, professional writing skills that help your teams communicate ideas, information, and decisions effectively across everyday business situations."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Implement the fundamental pillars of business writing for achieving better results.",
            "Practice basic techniques for writing effective emails, letters and memos.",
            "Demonstrate professionalism by writing in a clear, specific and positive manner.",
            "Deliver solid conclusions through organized structure and flow.",
            "Implement practical and modern methods for powerful business writing.",
          ]}
        />
        <CourseModules banner="design-b7a2286" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Business Writing Essentials",
                content: (
                  <Topics
                    items={[
                      "Using the words",
                      "Structuring sentences",
                      "Arranging paragraphs",
                      "Using English grammar",
                      "Organizing parts of speech",
                      "Using punctuation and capitalization",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : Prewriting Techniques",
                content: (
                  <Topics
                    items={[
                      "Free writing",
                      "Brainstorming",
                      "Clustering or mapping",
                      "Cubing",
                      "Outlining",
                      "Recursive process",
                      "Sample e-mails analysis",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Drafting",
                content: (
                  <Topics
                    items={[
                      "Use the rhetorical triangle",
                      "Determine voice, language level and tone",
                      "Organize the ideas",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4 : Proofreading and Editing",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Search for errors both grammatical and typographical</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Eliminate unnecessary words
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Read text aloud
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Revise for cohesion
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Sample B. paragraph analysis
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Writing for your Audience",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Determine the target audience</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Use language the audience will understand
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Adopt a pleasant tone and create a positive environment in the reader’s mind
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Group discussion
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : Reports That Work",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Plan and prepare more effective reports</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Report structure, logical flow and professional look
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Visual support materials
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Writing an effective investment summary
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Set and measure company standards for business documents
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Write clear minutes and agendas
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 7 : E-mail Etiquette",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The value of e-mail in today’s business world</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Barriers to business communication and how to overcome them
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Guidelines to writing an effective e-mail
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          E-mailing management vs. E-mailing co-workers
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Managing e-mail attachments
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Common mistakes in writing and replying to e-mails
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Writing e-mails effectively
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Bad habits
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Making the most of e-mails
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          E-mail follow-up on a meeting
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              { title: "Module 8 : Writing Letters and Memos", content: "" },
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

export function CourseEffectiveMeetings() {
  return (
    <PageFrame
      title="Effective Meetings"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7728 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-administration-skills training-programs-business-skills"
      single
    >
      <div className="sections">
        <Reveal
          as="div"
          className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-5221008 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441"
          data-appear-animation="fadeIn"
        >
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Effective Meetings</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Help your teams run more focused meetings, communicate clearly, make decisions efficiently, and leave
                with clear next steps.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <ExpertLink delay="500" />
              </div>
            </Column>
            <Column className="col-md-6" />
          </ContainerRow>
        </Reveal>
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Plan & prepare yourself and others for meetings.",
            "Create clear & concise meeting agendas.",
            "Respond appropriately when discussion goes off track in a meeting.",
            "Practice how to incorporate digital tools for remote participants.",
            "Develop and practice techniques for handling counterproductive behavior.",
            "Use digital tools that can help create an open and safe forum for discussion.",
            "Recognize statements that represent best practices for intervening in a meeting.",
          ]}
        />
        <CourseModules banner="design-9ad7a91" title={"Modules"}>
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
                        <span className="tw:text-white!">Group meetings vs. One-on-One meetings</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          What makes meetings productive
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The six principles of successful meetings
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Frequency and style of meetings
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Points to consider for online meetings
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Before Meeting",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Determining whether a meeting is necessary</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Scheduling the meeting
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Choosing the meeting facilitator
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Creating a meeting agenda
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Preparing the training moment
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Coming prepared to the meeting
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Starting the Meeting",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Using meeting time wisely</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Opening a meeting on a positive note
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Sharing a brief training moment
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Following-up on previous commitments
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : During the Meeting",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Running meetings in better directions</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Kicking off meetings the right way
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Facilitating decision making in meetings
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Keeping meetings on track and on time
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          When to intervene at meetings
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Closing the meeting
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Stop Wasting Times in Meeting",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Setting a purpose</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Moving things forward
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Rules of effective meetings
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : After the Meeting",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Completing action items</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Following-up on action items delegated to others
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 7 : Using Technology in Meeting",
                content: <Topics items={["OneNote 360", "Klaxoon", "Google Keep", "Poll Everywhere"]} />,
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

export function CourseOfficeManagement() {
  return (
    <PageFrame
      title="Office Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7768 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-administration-skills"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-c277be8"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Office Management"}
          description={
            "Build the practical skills office managers need to organize priorities, run smooth administrative processes, and keep the workplace running efficiently."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Identify the role of office managers and the main responsibilities.",
            "Use several tools to plan, manage time and priorities.",
            "Practice planning office requirements.",
            "Prepare effective meeting documentation.",
            "Discuss administrative processes and procedures.",
            "Present the information/reports in several formats.",
            "Recognize the impact of stakeholders and manage their communication.",
            "Identify different behavioral styles for better communication.",
          ]}
        />
        <CourseModules banner="design-cb689e8" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction",
                content: (
                  <Topics
                    items={[
                      "Role of the Office Manager – Multiple Hats",
                      "Professional Traits and Qualities",
                      "Overview of Operational and Management Functions",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : Administrator",
                content: (
                  <Topics
                    items={[
                      "Office Supplies Inventory Management",
                      "Office Budget and Expenditure",
                      "Creating and Maintaining Databases",
                      "Travel Arrangements",
                      "Effective Meeting Documents Handling",
                      "Meeting Agenda",
                      "Minutes of Meeting",
                      "Action Plans and Follow-Ups",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : The Host",
                content: <Topics items={["Greeting Guests", "Telephone Etiquette"]} />,
                compact: true,
              },
              {
                title: "Module 4 : The Planner",
                content: (
                  <Topics
                    items={[
                      "Designing and Implementing Filing Systems (Document Control)",
                      "The Document Planning and Generation Process",
                      "Being a Time-Intelligent Person",
                      "Prioritizing Tasks",
                      "Schedules, Calendars, and Appointments",
                      "Planning Tools",
                      "Gantt Chart",
                      "Mind Map",
                      "Decision-Making Tools",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5 : The Connector",
                content: (
                  <Topics
                    items={[
                      "Connecting Departments to Ensure Smooth Operations (HR – IT – Purchasing)",
                      "Developing a Personal Chain of Work Connections",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6 : Business Writing",
                content: <Topics items={["Presentations", "Reports", "Netiquette Fundamentals"]} />,
              },
              {
                title: "Module 7 : Communicator",
                content: (
                  <Topics
                    items={[
                      "Behavioral Styles",
                      "Emotional Intelligence",
                      "Stakeholders and Adherence to Policies",
                      "Creating a Professional Image",
                      "Assertiveness and Conflict Handling",
                      "Getting the Best Use of Technology",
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
