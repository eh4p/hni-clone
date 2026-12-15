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

export function CourseAccountabilityAndAgility() {
  return (
    <PageFrame
      title="Accountability and Agility"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8159 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-31be45c"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Accountability and Agility"}
          description={
            "Build a culture where people take ownership of their work, follow through on commitments, and adapt quickly when priorities change."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Define personal accountability and what it means in the workplace.
              <br />
            </>,
            <>
              Discuss key elements for personal and corporate accountability.
              <br />
            </>,
            <>
              Identify strategies for improving the accountability.
              <br />
            </>,
            <>
              Plan how to take initiatives and respond proactively.
              <br />
            </>,
            <>
              Differentiate between accountability, ownership, and responsibility.
              <br />
            </>,
            <>
              Define agile mindset and its impact on accountability.
              <br />
            </>,
            <>
              Interpret the concept of “ VUCA world”.
              <br />
            </>,
            <>
              Discover how to be proactive and add to the circle of your control.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-2c05233" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Defining Accountability",
                content: (
                  <Topics
                    items={[
                      "Understanding Accountability",
                      "Accepting Accountability",
                      "From Accountable to Responsible",
                      "Modeling Behavior",
                      "Accountability Cycle",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: How to Become Accountable",
                content: (
                  <Topics
                    items={[
                      "Accountability, Ownership, and Responsibility",
                      "Holding Yourself Accountable",
                      "Characteristics of Accountable Employees",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Levels of Personal Accountability",
                content: (
                  <Topics
                    items={[
                      "The Accountability Continuum",
                      "The “Ladder of Accountability”: Where Do You Stand?",
                      "Climbing the Accountability Ladder",
                      "Benefits of Being Fully Accountable",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Area of concern and area of influence",
                content: (
                  <Topics
                    items={["Which Area Is the Main Focus?", "The Consequences of Not Determining Where You Stand"]}
                  />
                ),
              },
              {
                title: "Module 5: Accountability Challenges",
                content: <Topics items={["Signs of Lack of Accountability", "Authority Matrix", "Ownership Model"]} />,
              },
              {
                title: "Module 6 : Understanding Agility",
                content: <Topics items={["Introduction to Agile", "Agile vs. Traditional Approaches"]} />,
              },
              {
                title: "Module 7 : Vuka vs Bani",
                content: (
                  <Topics
                    items={[
                      "Understanding the Concept of the “VUCA World”",
                      "Embracing the Reality of Continuous Change",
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

export function CourseAgileMindset() {
  return (
    <PageFrame
      title="Agile Mindset"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8225 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <Reveal
          as="div"
          className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-f964d87 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441"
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
                  <h1 className="tw:text-white!">Agile Mindset</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Help your teams stay open to new ideas, respond calmly to changing conditions, and approach their work
                with flexibility instead of fixed thinking.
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
            <>
              Create alternative ideas or points of view.
              <br />
            </>,
            <>
              Explore how to responds openly to changing conditions.
              <br />
            </>,
            <>
              Remain calm when faced with challenging situations and under pressure.
              <br />
            </>,
            "Examine how to offer original ideas and innovative solutions.",
          ]}
        />
        <CourseModules banner="design-5c97a46" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: The Agile Mindset and Agility Thinking Introduction",
                content: <Topics items={["Adaptive Thinking"]} />,
                compact: true,
              },
              {
                title: "Module 2: Types of Thinking",
                content: (
                  <Topics
                    items={[
                      "Left Brain/Right Brain Orientation",
                      "Critical vs. Creative Thinking",
                      "The Concept of Convergency and Divergency",
                      "The Difference Between Intelligence and Creativity",
                      "Convergency: Intelligence",
                      "8 Multiple Intelligences (Innate)",
                      "Divergency: Creativity",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              { title: "Module 3: Creativity and Innovation Skills Assessment", content: "", compact: true },
              { title: "Module 4: Creativity Techniques", content: <Topics items={["Brainstorming"]} /> },
              {
                title: "Module 5: Identifying Creativity Styles",
                content: (
                  <Topics
                    items={[
                      "Assessment: What’s Your Thinking Style?",
                      "Adaptors & Innovators & Characteristics of Each Type",
                      "Creativity Dimensions (Fluency, Flexibility, Elaboration, Originality)",
                      "Exercise on Creativity Dimensions",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Barriers of Creativity: Paradox of Structure",
                content: (
                  <Topics
                    items={[
                      "How Different Styles Perceive Structure",
                      "Reflecting Structure in Organizations to Enable Ultimate Creativity Initiatives",
                      "Creativity Enablers and Limiters",
                      "Aspects of Creativity",
                      "Other Aspects Affecting Creativity",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7: Strategies For Individual Creative Thinking",
                content: (
                  <Topics
                    items={[
                      "Mind Mapping",
                      "Outside the Box vs. There’s No Box",
                      "Paradigm Shift: Getting Others’ Point of View",
                      "Free Association: How to Be More Creative",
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
          intro={"Programs that pair well with Agile Mindset."}
          links={[
            { href: "/trainingprograms/accountability-and-agility/", label: "Accountability and Agility Training" },
            { href: "/trainingprograms/agile-project-management/", label: "Agile Project Management Course" },
            { href: "/trainingprograms/driving-an-agile-organization/", label: "Driving an Agile Organization" },
          ]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseBusinessCopingWithChange() {
  return (
    <PageFrame
      title="Business Coping With Change"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8086 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-5bde523"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Business Coping With Change"}
          description={
            "Help your people understand their own reactions to change, move past resistance, and stay effective while the business around them shifts."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Explain the nature of change and its psychological effects on individuals.
              <br />
            </>,
            <>
              Recognizing the characteristics of a successful change agent.
              <br />
            </>,
            <>
              Identify reasons behind resistance to change.
              <br />
            </>,
            <>
              Discover different traits of change readiness while rating individual levels of readiness.
              <br />
            </>,
            <>
              Recognize mindset traps we fall into and how to be aware of them.
              <br />
            </>,
            <>
              Explore different strategies to deal with change during its different phases.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-bc57ce1" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Defining Change",
                content: (
                  <Topics
                    items={[
                      "The Human Reaction to Change",
                      "The Pace of Change",
                      "Resisting Change",
                      "Why Do People Resist Change?",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: The Change Curve",
                content: (
                  <Topics
                    items={[
                      "Stage 1: Status Quo",
                      "Stage 2: Disruption",
                      "Stage 3: Exploration",
                      "Stage 4: Rebuilding",
                      "How to Deal with Each Stage?",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Change Readiness Assessment",
                content: <Topics items={["Traits of Change Readiness"]} />,
                compact: true,
              },
              { title: "Module 4: Dealing With Change", content: "" },
              {
                title: "Module 5: Individuals’ Reactions to Changes",
                content: (
                  <Topics
                    items={[
                      "Dealing with Denial and Confusion as a Result of Change",
                      "Resisting Change",
                      "ABC Model",
                      "Capturing Negative Beliefs",
                      "Managing the Transition Stage",
                      "How to Deal with Resistance?",
                    ]}
                  />
                ),
              },
              { title: "Module 6: Defining Organizational Change", content: "" },
              {
                title: "Module 7: Typology of Organizational Change",
                content: <Topics items={["Adaptive", "Innovative", "Radical"]} />,
              },
              {
                title: "Module 8: Individuals’ reactions to organizational changes",
                content: (
                  <Topics
                    items={[
                      "The House of Change Model",
                      "Dealing with Denial and Confusion as a Result of Organizational Change",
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

export function CourseCollaborationAndTeamwork() {
  return (
    <PageFrame
      title="Collaboration and Teamwork"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8150 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-management-leadership training-programs-professional-development training-programs-team-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-90f6e6d"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Collaboration and Teamwork"}
          description={
            "Help teams break down silos, build trust across departments, and work together in a way that makes everyday collaboration simpler and faster."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Design a cohesive unit within the organization to create interdepartmental cooperation and trust.
              <br />
            </>,
            <>
              Identify each department and team member’s significant role, and how they affect each other.
              <br />
            </>,
            <>
              Recognize the impact of silo culture.
              <br />
            </>,
            <>
              Use various tools to turn it into a collaborative environment.
              <br />
            </>,
            <>
              Identify team development stages and how to get the best out of each stage.
              <br />
            </>,
            "Utilize communication tools to reach team engagement.",
          ]}
        />
        <CourseModules banner="design-41864e5" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: True Interdepartmental Collaboration",
                content: (
                  <Topics
                    items={[
                      "The silo mentality and how to be a silo buster",
                      "How do we change the silo culture?",
                      "Collaboration and its importance in today’s diverse globalized economy",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Collaborative Culture",
                content: (
                  <Topics
                    items={[
                      "Organizational values and personal alignment",
                      "The 3 domains of collaboration: head – heart – hands",
                      "The inside-out mindset: what does it mean?",
                      "Encouraging employees to “bring their brains to work”",
                      "Empowering yourself and your team",
                      "Open door policies – the way to the future",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Collaborative Team",
                content: <Topics items={["What is team", "Team vs group"]} />,
                compact: true,
              },
              {
                title: "Module 4: The 4 Stages of Team Development Stages",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Tuckman’s model behaviors and tasks</span>
                        <ul>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">Forming</span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">Storming</span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">Norming</span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">Performing</span>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5: Communication and Collaboration",
                content: (
                  <Topics
                    items={[
                      "Creating trust with open communication",
                      "What are your communication barriers?",
                      "What is your communication style with your team?",
                      "Get the best out of team members differences",
                      "The 3 elements of communication and high-performance team",
                      "Impact of effective listening",
                      "Ask the right question.",
                      "Goals and performance affect communication",
                      "Personalities and conflict",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Team Engagement",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Team roles</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Reducing social loafing</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">5 behaviors of a cohesive team</span>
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
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Build relationships</span>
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

export function CourseEffectiveCommunication() {
  return (
    <PageFrame
      title="Effective Communication"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7756 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-84815bf"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Effective Communication"}
          description={
            "Build the communication skills your teams need to express ideas clearly, listen with intent, and adapt their message to any audience."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Build and leverage your communication skills.
              <br />
            </>,
            <>
              Recognize the different personality types and emotional states and learn how to deal with each.
              <br />
            </>,
            <>
              Implement proven skills to communicate effectively and develop your network.
              <br />
            </>,
            <>
              Apply multiple intelligence while communicating.
              <br />
            </>,
            <>
              Practice listening and questioning skills to avoid misunderstanding.
              <br />
            </>,
            <>
              Analyze Mehrabian’s communication model.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-e7fff25" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Effective Communication",
                content: (
                  <Topics
                    items={[
                      "Interpersonal and Intrapersonal Communication",
                      "What Smart Professionals Know",
                      "Applying Multiple Intelligences While Communicating",
                      "Self-Awareness and the Importance of Internal Communication",
                      "Evaluating Your Personal Style and Development Areas",
                      "Flexibility — The Key to Successful Communication",
                      "Effective and Ineffective Communication",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : Values and Beliefs",
                content: (
                  <Topics
                    items={[
                      "How Do Values Affect Our Communication?",
                      "Self-Awareness: Being in the Know",
                      "Getting Out of Your Comfort Zone",
                      "The Communication Cycle",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Communication and Interpersonal Mastery",
                content: (
                  <Topics
                    items={[
                      "Understanding Different Personality Types",
                      "Practicing Communication with Different Types",
                      "Written Communication",
                      "Phone Communication",
                      "Face-to-Face Communication",
                      "Are We “Difficult” or “Different”?",
                      "How Different Types Get Hijacked",
                      "Respect and Different Perspectives",
                      "Empathy and Managing Communication Barriers",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4 : Strategies of A Skilled Communicator",
                content: (
                  <Topics
                    items={[
                      "Establishing Rapport by Matching and Mirroring",
                      "Tools for Active Listening",
                      "Communicating Through Silence",
                      "Mehrabian’s Communication Model",
                      "Verbal Communication",
                      "Non-Verbal Communication",
                      "Impact of Body Language and Understanding Roadblocks in Communication",
                      "Navigating Through Cultural Boundaries",
                      "Working Constructively with Emotions (The 4 Social Fears)",
                      "Assertiveness and Aggressiveness in the Workplace",
                      "Aligning Your Body Language with Your Message",
                      "The Dynamics of Constructive Feedback",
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

export function CourseEmotionalIntelligence() {
  return (
    <PageFrame
      title="Emotional Intelligence"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8062 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-e21ef75"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Emotional Intelligence"}
          description={
            "Help your teams understand their own emotions, read others accurately, and build the self-awareness that makes working relationships easier."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Define what emotional intelligence is, what it is not and why is it important for the workplace.
              <br />
            </>,
            <>
              Outline the key pillars that make up the emotional intelligence.
              <br />
            </>,
            <>
              Discover one’s level of emotional intelligence and identify the different social styles of colleagues for
              proper management and versatility.
              <br />
            </>,
            <>
              Practice different skills &amp; techniques for enhancing communication between teams and peers for
              emotional &amp; social management.
              <br />
            </>,
            <>
              Demonstrate the attributes of an emotionally intelligent individual in stressful &amp; conflicting
              situations that occur at workplaces.
              <br />
            </>,
            <>
              Compose an action plan for their further development of emotional intelligence competencies.
              <br />
            </>,
            <>
              Recognize how to leverage emotions and notice emotions in others.
              <br />
            </>,
            <>
              Take the organization one step ahead through better teamwork, greater self-control and having a more
              flexible and resilient environment.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-1bbf09e" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Emotional Intelligence Overview",
                content: (
                  <Topics
                    items={[
                      "Defining Emotional Intelligence",
                      "Emotional Awareness",
                      "Emotional Intelligence Pillars",
                      "Daniel Goleman’s Model",
                      "EI Self-Assessment and Understanding the Results",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Self Awareness",
                content: (
                  <Topics
                    items={[
                      "Discovering Our Social Style",
                      "Wheel of Emotions",
                      "Identifying Values and Dreams",
                      "Wheel of Life to Grow What We Treasure",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Self Soothing & Regulation",
                content: (
                  <Topics
                    items={[
                      "Self-Motivation and Inner Drive",
                      "Having Different Perspectives & Empathy",
                      "Circle of Control and Circle of Influence",
                      "Highlighting Your Strengths and Opportunities",
                      "How to Present Yourself with Confidence",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Social Awareness",
                content: (
                  <Topics
                    items={[
                      "Observing Different Styles",
                      "Being Agile and Having Empathy",
                      "Understanding Empathy and Its Impact on Relationships",
                      "Effective Communication Skills",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Relationship Management",
                content: (
                  <Topics
                    items={[
                      "Building Trust",
                      "Versatility with Different Social Styles",
                      "Giving and Accepting Feedback",
                      "How Do You Manage Your Emotions in the Workplace?",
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

export function CourseImpressivePresenter() {
  return (
    <PageFrame
      title="Impressive Presenter"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7884 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-leadership-management training-programs-management-leadership training-programs-procurement-management training-programs-professional-development training-programs-project-management training-programs-sales-marketing"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-34c9f21 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Impressive Presenter</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Develop the confidence and presentation skills to communicate ideas clearly, engage your audience, and
                deliver presentations that leave a lasting impression.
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
            "Prepare mentally and physically for stand-up presentations.",
            <>
              Use emotional intelligence to enhance presentations and public speaking.
              <br />
            </>,
            "Identify the 5 negotiation styles in relation to Thomas Kilmann conflict resolution model.",
            "Differentiate and switch between the 5 different negotiation styles.",
            "Prepare and plan for a powerful negotiation following a 6-step structured process.",
            "Equip yourself with a skillset for negotiating powerfully and handling difficult negotiators.",
            "Practice and role play different situations for negotiation.",
          ]}
        />
        <CourseModules banner="design-e18f6a3" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction",
                content: <Topics items={["Relevance of presentations to our careers", "Emotional intelligence"]} />,
                compact: true,
              },
              { title: "Module 2 : Presentation Skills", content: "", active: true, compact: true },
              { title: "Module 3 : Managing Meetings", content: "", compact: true },
              { title: "Module 4 : Closing and/or Achieving the Next Action Steps", content: "" },
              {
                title: "Module 5 : Be Prepared",
                content: (
                  <Topics
                    items={[
                      "EI (Be self aware)",
                      "Mindset",
                      "Knowing your objective(s)",
                      "Vocal warm-up techniques",
                      "Assembling pre-agreed benefits",
                      "Time management",
                      "Room set-up",
                      "Technical preparation",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6 : Analyzing Your Audience (Who Am I Speaking To?)",
                content: (
                  <Topics
                    items={[
                      "EI (Social awareness)",
                      "What do they want?",
                      "How will you transfer the message effectively to maximize influence?",
                      "Attendees learning styles and expectation",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7 : Presentation Skills Model (The Grand Entrance)",
                content: (
                  <Topics
                    items={[
                      "Defining the objectives",
                      "Grab attention",
                      "Using powerful openings",
                      "Cover key objectives/points",
                      "Linking from one point to the next",
                      "Use snooze busters",
                      "Summary of points",
                      "Actions to be taken (Lesson Learnt)",
                    ]}
                  />
                ),
              },
              {
                title: "Module 8 : Developing The Presentation Content",
                content: (
                  <Topics
                    items={[
                      "Writing the basic outline and objectives",
                      "Researching, writing, and editing",
                      "Mind mapping and brain storming",
                    ]}
                  />
                ),
              },
              {
                title: "Module 9 : How To Get and Keep People's Attention",
                content: (
                  <Topics
                    items={[
                      "EI (Social management)",
                      "Bullet pointing",
                      "Linking benefits to specific, stated needs",
                      "Build a relationship with your audience",
                      "Barriers to communication",
                      "How to handle a prospect’s negative body language",
                      "What to do when audience disagree with each other",
                    ]}
                  />
                ),
              },
              {
                title: "Module 10 : Get Ready!",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Prepare for questions before you know what they will be</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Handling interruptions. </span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">Handling questions</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Handling objections</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Dealing with difficult people</span>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 11 : The Signals You Send To Others",
                content: (
                  <Topics
                    items={["It is not what you say, it is how you say it", "Principles of great presentations"]}
                  />
                ),
              },
              {
                title: "Module 12 : Choose Your Delivery Methods",
                content: (
                  <Topics
                    items={[
                      "EI (Self manage)",
                      "Must use presentation delivery methods",
                      "Virtual Vs Face-to-Face presentations",
                      "Unleash the power of story",
                      "Simplify complicated topics",
                      "Make Jitters a no-show",
                    ]}
                  />
                ),
              },
              {
                title: "Module 13 : Power Talk",
                content: (
                  <Topics
                    items={[
                      "Focus on key messages",
                      "Time out: understand when and how to debrief as needed",
                      "Effective use of body language and voice tone",
                      "‘Watering the garden’ eye contact technique",
                      "Utilize visual aids",
                    ]}
                  />
                ),
              },
              {
                title: "Module 14 : Go Easy On The Eyes",
                content: (
                  <Topics
                    items={["Fundamentals", "Pictures beat text", "Simplicity", "Color", "Using charts, and videos"]}
                  />
                ),
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Impressive Presenter."}
          links={[
            { href: "/trainingprograms/ms-powerpoint/", label: "MS PowerPoint Course" },
            { href: "/trainingprograms/public-speaking/", label: "Public Speaking Course" },
          ]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseManagingDifficultConversations() {
  return (
    <PageFrame
      title="Managing Difficult Conversations"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8108 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-management-leadership training-programs-professional-development training-programs-team-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-1e8835e"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Managing Difficult Conversations"}
          description={
            "Give managers a practical way to handle the conversations they avoid, stay calm under tension, and reach a clear outcome without damaging the relationship."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Recognize the framework of how information is received, filtered, and processed.
              <br />
            </>,
            <>
              Discuss how our communication styles affect our relationships.
              <br />
            </>,
            <>
              Sort out tough and challenging conversation.
              <br />
            </>,
            <>
              Role play tough conversations (scenario-based learning).
              <br />
            </>,
            <>
              Practice low and high performers conversations.
              <br />
            </>,
            <>
              Identify emotional hot buttons/triggers.
              <br />
            </>,
            <>
              Use action words when formulating the goals to reach clear results and minimize the debates.
              <br />
            </>,
            <>
              Summarize performance reviews crucial conversations dos and don’ts.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-f40e1f1" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Conducting a Developmental Coaching Conversation",
                content: (
                  <Topics
                    items={[
                      "KPIs, and goals discussion",
                      "Why do conversations get tough?",
                      "Lead and lag confusion",
                      "How our communication styles affect our relationships",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: What is a Tough Conversation?",
                content: (
                  <Topics
                    items={[
                      "Emotional hot buttons/triggers",
                      "The dilemma: avoid or confront",
                      "Individual and organizational costs of avoiding tough conversations",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Preparing for Challenging Conversations",
                content: (
                  <Topics
                    items={[
                      "Fundamentals of coaching for higher /lower employee performance",
                      "Active listening and powerful questions",
                      "Coaching vs feedback",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Scenarios for Tough Conversations",
                content: (
                  <Topics
                    items={[
                      "Decoding the structure of difficult conversations",
                      "The “what happened?”",
                      "Conversation: what’s the story?",
                      "Differentiate facts from stories",
                      "Create a safety zone for discussions",
                      "The feelings conversation: what should we do with our emotions?",
                      "Branding myself during the conversation: what does this say about me?",
                      "Get the full picture",
                      "Providing feedback in person and in the system",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Develop a Clear Action Plan",
                content: (
                  <Topics
                    items={[
                      "Actions and results",
                      "Turn the discussion around: moving towards a learning conversation",
                      "Building trust in teams",
                    ]}
                  />
                ),
              },
              { title: "Module 6: Performance Management Reviews (Do’s & Donts)", content: "" },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Managing Difficult Conversations."}
          links={[{ href: "/trainingprograms/conflict-handling-master/", label: "Conflict Handling Master" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseProblemSolvingAndDecisionMaking() {
  return (
    <PageFrame
      title="Problem Solving and Decision Making"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7812 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-e431c05"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Problem Solving and Decision Making"}
          description={
            "Develop the structured thinking skills to get to the root of a problem, weigh the options objectively, and make decisions with confidence."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Build and expand decision-making, critical thinking, and creative problem- solving skills.
              <br />
            </>,
            <>
              Articulate logical and creative approaches to solving problems and making decisions.
              <br />
            </>,
            <>
              Analyze the problems using multiple tools to reach the root causes.
              <br />
            </>,
            <>
              Structure a problem and break it down into smaller independent issues.
              <br />
            </>,
            <>
              Examine how to intensify a decision and its outcome by leveraging emotions,senses, and motivation.
              <br />
            </>,
            <>
              Identify how to use choice architecture and how to create decision situations for stakeholders.
              <br />
            </>,
            <>
              Explore how to read situations and make well-calibrated, appropriate responses for different
              circumstances.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-8f59b0f" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Sloving and Decision Making",
                content: (
                  <Topics
                    items={[
                      "Definition of a Problem",
                      "Definition of Problem-Solving & Decision-Making",
                      "Problem Diagnosis",
                      "Facts and Myths",
                      "Opportunity or Problem",
                      "The Link Between Causes and Symptoms",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : Strategic Problem Solving",
                content: (
                  <Topics
                    items={[
                      "The Helicopter View",
                      "Foundations of Critical Thinking",
                      "Mental Blocks and Creativity Roadblocks",
                      "Personality Types and Decision-Making Preferences",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : SIT (Systematic Investive Thinking) - Techniques & Tools",
                content: (
                  <Topics
                    items={[
                      "Thinking “Inside the Box” & the Closed World Principle",
                      "5 Thinking “SIT” Patterns",
                      "Key Principles About Problem Elements",
                      "Wicked Problems & Double-Loop Learning Systems",
                      "Multi-Attribute Decision Making (MADM) and a Summary of 3 Formal MADM Techniques",
                      "Problem-Solving & Decision-Making Tools",
                      "Writing a Problem Statement",
                      "Risk Analysis Perspective: Protective and Contingency Approach",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4 : Problem Analysis Supplementory Tools",
                content: (
                  <Topics
                    items={[
                      "The Five-Why Process",
                      "The Cause-and-Effect Diagram",
                      "The Fishbone Diagram",
                      "Pareto Analysis",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5 : Decision Dilmma",
                content: (
                  <Topics
                    items={[
                      "The Right Decisions at the Right Time",
                      "Classifying Decisions",
                      "Evaluating Alternatives",
                      "Decision-Making Traps",
                      "The Styles of Decision-Making",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6 : Multiply Creative Capacity in the Organization",
                content: (
                  <Topics
                    items={[
                      "Diversity and Inclusion",
                      "Sponsoring Serendipity and an Honest Failure Culture",
                      "Alignment with Corporate Culture and Mission",
                      "Building a Recipe for an Innovative Organization",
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

export function CoursePublicSpeaking() {
  return (
    <PageFrame
      title="Public Speaking"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8181 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-68c22fa"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Public Speaking"}
          description={
            "Build the confidence and delivery skills to structure a talk clearly, hold an audience’s attention, and speak convincingly in any setting."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Deliver speeches and presentations with confidence.
              <br />
            </>,
            <>
              Prepare and structure speech/presentation outlines and flow.
              <br />
            </>,
            <>
              Master techniques for creating powerful openings and closings.
              <br />
            </>,
            <>
              Identify how to select the best delivery technique to get buy-in from your audience.
              <br />
            </>,
            <>
              Identify the vocabulary, tone of voice, and body language to keep your audience engaged.
              <br />
            </>,
            <>
              Master techniques for relaying information in a comprehensive and structured way.
              <br />
            </>,
            <>
              Avoid common nervousness and public speaking jitters with ease.
              <br />
            </>,
            "Use humor, questions, and discussion to connect and involve the audience.",
          ]}
        />
        <CourseModules banner="design-cffc941" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction",
                content: (
                  <Topics
                    items={[
                      "Excellence in Public Speaking",
                      "Preparing for Your Speech",
                      "Goal-Focused: The Purpose of Your Speech",
                      "Audience-Centered",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Building Your Confidence",
                content: (
                  <Topics
                    items={[
                      "Creating a Stronger Presence",
                      "Creating an Immediate Impression",
                      "NLP in Public Speaking",
                      "Your Style and Adaptation",
                      "Awareness of the Effect of Body Language",
                      "Using Gestures to Enhance Your Message",
                      "Using Eye Contact to Build Confidence and Rapport",
                      "Using the Voice Effectively",
                      "Developing Greater Awareness of the Voice",
                      "Speaking More Confidently",
                      "Developing a More Expressive Voice",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Structuring Your Speech",
                content: (
                  <Topics
                    items={[
                      "Your Speech Structure",
                      "Structuring a Speech Quickly",
                      "Opening and Closing Effectively",
                      "Storytelling Techniques",
                      "Maintaining a Strong Focus Throughout the Speech",
                      "Using Metaphors, Analogies, and Stories",
                      "Understanding and Practicing Mind Mapping to Prepare Your Presentation",
                      "Developing Greater Impact",
                      "Developing More Conviction in Your Speech",
                      "Assertive Delivery Style",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: It Is All about Your Audience!",
                content: (
                  <Topics
                    items={[
                      "Influencing Your Audience",
                      "Building Rapport with Your Audience",
                      "Using Language to Influence Your Audience",
                      "Getting Your Message Across in 60 Seconds",
                      "Techniques to Aid Audience Recall",
                      "Dealing with Questions",
                      "Managing the Question-and-Answer Session",
                      "Dealing with Difficult Questions",
                      "Developing Spontaneity",
                      "Thinking on Your Feet",
                      "Interacting with the Audience",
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

export function CourseResilience() {
  return (
    <PageFrame
      title="Resilience"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8199 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-8335e1c"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Resilience"}
          description={
            "Help your people recover from setbacks faster, stay steady under pressure, and build the mental habits that sustain long-term performance."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Identifying resilience and its importance for a healthy life.
              <br />
            </>,
            <>
              Discovering the connection between resilience and success.
              <br />
            </>,
            <>
              Identifying “post traumatic growth”.
              <br />
            </>,
            <>
              Identifying the nature and types of stress &amp; their effects.
              <br />
            </>,
            <>
              Practicing tools from psychology &amp; NLP for mental toughness.
              <br />
            </>,
            <>
              Exploring effects of positive thinking to bounce back from failure.
              <br />
            </>,
            <>
              Defining and manage one’s thinking processes to surf hardships. <p />
            </>,
          ]}
        />
        <CourseModules banner="design-b9e03ae" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Discovering & Increasing Awareness About Resilience",
                content: (
                  <Topics
                    items={[
                      "Defining Resilience and Understanding the Implications of Adaptability",
                      "Self-Awareness and Understanding Life Pressures",
                      "Understanding Stress & Its Costs",
                      "Identifying True & False Stress Beliefs",
                      "Self-Awareness and Understanding Emotions",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: The Secrets of Creating Mental Toughness",
                content: (
                  <Topics
                    items={[
                      "The Structure of Resilience",
                      "Exploring Optimism and Pessimism",
                      "Optimism Assessment",
                      "Strategies for Reframing",
                      "Challenging Assumptions Exercise",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Building Emotional Fitness",
                content: (
                  <Topics
                    items={[
                      "The Wonders of the Unconscious Mind",
                      "The Mind-Body Connection",
                      "Discovering “Belief Icebergs”",
                      "Interrupting “Thinking Traps”",
                      "The Minefield Exercise",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: The PERMA Model",
                content: (
                  <Topics
                    items={[
                      "Understanding Seligman’s PERMA Model",
                      "Choosing Positive Emotions",
                      "Increasing Engagement",
                      "Developing Relationships",
                      "Celebrating Accomplishment",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Creating Your Resilient Future",
                content: (
                  <Topics
                    items={[
                      "Developing Your Resources & Support System",
                      "Beating Anxiety with Positive Thinking",
                      "Discovering Your Focus in Goal Setting",
                      "Designing Your Action Plan",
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

export function CourseStressManagement() {
  return (
    <PageFrame
      title="Stress Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8098 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-interpersonal-skills training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-dd0254d"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Stress Management"}
          description={
            "Help your people recognize what drives their stress, apply practical techniques to manage it, and protect both wellbeing and performance at work."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Define how we experience stress and how to transform it into useful emotions.
              <br />
              intelligence is, what it is not and why is it important for the workplace.
              <br />
            </>,
            <>
              Identify stress triggers and how do they affect productivity.
              <br />
            </>,
            <>
              Discuss how to integrate proven stress management techniques into your daily life.
              <br />
            </>,
            <>
              Recognize the importance of and the techniques useful for setting and achieving goals.
              <br />
            </>,
            <>
              Define how to proactively schedule tasks, construct weekly plans and daily to-do lists.
              <br />
            </>,
            <>
              Define how to better organize yourself and your workspace for peak efficiency.
              <br />
            </>,
            "Practice the use of the stress-reduction techniques and experience immediate results.",
          ]}
        />
        <CourseModules banner="design-8b0a9b4" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: What Stress Is All About?",
                content: (
                  <Topics
                    items={[
                      "Stress Management",
                      "Stress vs. Burnout",
                      "Facts and Myths About Stress",
                      "Common Signs of a Stressed-Out Individual",
                      "Spot the Symptoms",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Managing Stress With Emotional Intelligence",
                content: (
                  <Topics
                    items={[
                      "Self-Awareness and Understanding Life Pressures",
                      "Emotional Hijacking",
                      "Your Brain on Fight or Flight",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Stress Management Techniques & Strategies",
                content: (
                  <Topics
                    items={[
                      "Understanding Your Values & Your Personality Style",
                      "Identifying Work-Related Stress",
                      "Parkinson’s Law",
                      "Stress Triggers",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Proactive Reactions to Stressful Conditions",
                content: (
                  <Topics
                    items={[
                      "Tips for Managing Stress in Job, Family, and Social Life",
                      "An Effective Plan to Diminish Stress",
                      "The Intangible Issues Linked to Stress",
                      "Psychological Mechanisms Linked to Stress",
                      "The Mindset Designed for Relaxation",
                      "Transforming Stress into Motivational Energy",
                      "Stress Management Plan: Nutrition, Exercise & Relaxation",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Work/Life Balance",
                content: (
                  <Topics
                    items={[
                      "Discover Your Personal Wheel of Life",
                      "Steps to Reduce Your Stress at Work",
                      "Stress Carriers in the Workplace",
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
          intro={"Programs that pair well with Stress Management."}
          links={[{ href: "/trainingprograms/resilience/", label: "Resilience Training" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
