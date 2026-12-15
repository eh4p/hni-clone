import { Column, ContainerRow, TextBlock, ExpertLink, Partners } from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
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

export function CourseBusinessProcessReengineering() {
  return (
    <PageFrame
      title="Business Process Re-engineering"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8081 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership training-programs-operational-excellence training-programs-professional-development training-programs-quality-management"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-f290a1a"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Business Process Re-engineering"}
          description={
            "Redesign your business processes to remove unnecessary complexity, improve efficiency, and create a smoother way of working across your organization."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Define Business Process Re-engineering.",
            "Discuss the right selection of Business Process Re-engineering (BPR) delivery team.",
            "Use the 5 steps of business process re-engineering.",
            "Apply process redesign and information technology.",
          ]}
        />
        <CourseModules banner="design-1d3142d" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Definition of Business Process Re-engineering",
                content: (
                  <Topics
                    items={[
                      "What Is the Difference Between BPR & BPI?",
                      "Importance of BPR and When It Is Needed",
                      "Understanding the Scope and Asking the Right Questions",
                      "Who Needs to Be Involved?",
                      "BPR Assessment Tool",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: BPR 5 Step Process",
                content: (
                  <Topics
                    items={[
                      "Current Process Mapping Methods",
                      "Process Map Analysis and Gap Identification",
                      "Improvement Opportunities & IT Solutions",
                      "Process Redesign and Mapping",
                      "Process Operationalizing",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              { title: "Module 3: Case Study", content: "", compact: true },
              { title: "Module 4: BPR Monitoring and Re-assessment", content: "" },
              { title: "Module 5: BPR Close-out", content: "" },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Business Process Re-engineering."}
          links={[
            { href: "/trainingprograms/operational-excellence/", label: "Operational Excellence Course" },
            { href: "/trainingprograms/process-management/", label: "Process Management Training" },
            { href: "/trainingprograms/six-sigma-yellow-belt/", label: "Six Sigma Yellow Belt" },
          ]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseContractManagement() {
  return (
    <PageFrame
      title="Contract Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8090 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership training-programs-procurement-management training-programs-project-management"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-abc07d4"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Contract Management"}
          description={
            "Build the skills to manage contracts across their full lifecycle, from supplier selection and obligations through to renewals, risk, and close-out."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Define contract lifecycle management from contract initiation to contract close-out.
              <br />
            </>,
            <>
              Identify the processes involved in managing contracts in a professional working environment.
              <br />
            </>,
            <>
              View the customer’s and supplier’s perspective of the process.
              <br />
            </>,
            <>
              Evaluate suppliers and their bids and proposals.
              <br />
            </>,
            <>
              Gain familiarity relationship management and its importance in achieving successful outcomes.
              <br />
            </>,
            <>
              Use prioritization skills in the commercial environment.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-9160a7d" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction to Contract Management",
                content: (
                  <Topics
                    items={[
                      "Overview: What is a contract?​",
                      "The role and activities of contract administrators​",
                      "Tools supporting effective contract administration​",
                      "Using contracts to document commercial relationships​",
                      "Choosing the best tool for the job​",
                      "Risk management: the 10 common pitfalls of contracting​",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Overview of the Contract Management Lifecycle",
                content: "",
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Requirements Development and Management",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li className="tw:list-[none]!">
                        <ul className="boxFaq-list">
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">What goes wrong before we have started​?</span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">
                              The importance of requirements in contract administration​
                            </span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">
                              Developing statements of work that deliver for parties​.
                            </span>
                          </li>
                          <li>
                            <i className="site-info-icon fas fa-check" />
                            <span className="tw:text-white!">Choosing the right relationship model</span>
                          </li>
                        </ul>
                      </li>
                    </ul>
                    <p>&lt;*ul&gt;</p>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4: Proposal Strategy and Creation. How to Use Them",
                content: (
                  <Topics
                    items={[
                      "Understand when to use an RFI, RFP, RFQ​",
                      "Defining and managing the content of each request type​",
                      "Managing the RFP process ​",
                      "Ensure strong representation in creating the RFB",
                      "Supporting bids and RFPS",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Timing, Construction and Style",
                content: (
                  <Topics
                    items={[
                      "Describe the end-to-end bidding process ​",
                      "Definition and contents of the RFP​",
                      "Building a scope of work​",
                      "Defining SLAS, KPIS, leading and lagging indicators​",
                      "Managing the RFP process ​",
                      "Managing the bidders and responding to their questions​",
                      "Pricing considerations​",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: What a Supplier Will do With Your Proposal",
                content: (
                  <Topics
                    items={[
                      "Opportunity evaluation​",
                      "The rationale for a bid process​",
                      "The bid process itself​",
                      "Information on executing non-disclosure agreements​",
                      "The role of contract management in the bid process",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7: Building a Power Dynamic",
                content: (
                  <Topics
                    items={[
                      "Opening the negotiation​",
                      "Responding to an opening offer​",
                      "Tactics, strategies and ethics ​",
                    ]}
                  />
                ),
              },
              {
                title: "Module 8: Best Alternative to a Negotiated Agreement (BATNA)",
                content: (
                  <Topics
                    items={["The “last gap” ​", "Behavioral analysis and proving worth​", "Strategies and ethics ​"]}
                  />
                ),
              },
              {
                title: "Module 9: Managing Performance",
                content: (
                  <Topics
                    items={[
                      "Key performance indicators​",
                      "Delivery​",
                      "Contract targets and other measurements​",
                      "Regular management of the contract​",
                      "Invoicing​",
                    ]}
                  />
                ),
              },
              {
                title: "Module 10: Managing the Supply Base",
                content: (
                  <Topics
                    items={[
                      "Measuring and managing different supplier segments",
                      "Attributes of a strategic supplier partnership",
                      "Driving the right relationships for mutual success​",
                      "The value of enhanced supplier relationship management",
                      "How to coordinate and collaborate with your suppliers",
                      "Top tips for developing closer relationships with suppliers",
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

export function CourseContractNegotiation() {
  return (
    <PageFrame
      title="Contract Negotiation"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8109 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership training-programs-procurement-management training-programs-project-management"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-aec1692"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Contract Negotiation"}
          description={
            "Develop the negotiation skills procurement teams need to prepare properly, hold their position under pressure, and close contracts on better terms."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Define the stages and elements of the negotiation process in the procurement arena.
              <br />
            </>,
            <>
              Develop the skills and techniques of a successful negotiator.
              <br />
            </>,
            <>
              Identify optimal win-win solutions in negotiations and make profitable contracts.
              <br />
            </>,
            <>
              Differentiate negotiation styles and mental models, analyze their own and their partner’s behavior in
              negotiations.
              <br />
            </>,
            <>
              Explore how to counter manipulation and psychological press in negotiations.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-c809654" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Negotiation Skills: How to Be a Perfect Negotiator",
                content: (
                  <Topics
                    items={[
                      "Buyer’s homework before starting negotiations",
                      "Considering external environments",
                      "Basic negotiation skills",
                      "Developing the negotiation skills experience",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Negotiating Contract Elements and Terms",
                content: (
                  <Topics
                    items={[
                      "Contract features and manners",
                      "Classification of contract terms",
                      "Contracting technical discussions / deliverables",
                      "Advanced payment",
                      "Contract validity",
                      "Service level agreements (Sla’s) vs contracts",
                      "A memorandum of understanding (MOU)",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Negotiations for Different Contracting Methods",
                content: (
                  <Topics
                    items={[
                      "Purchase agreements vs. Contracts",
                      "Single-source negotiation vs. Sole-source negotiation",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Contract Negotiation Strategies / Methods",
                content: (
                  <Topics
                    items={[
                      "Preparing for negotiations",
                      "In the room: the actual negotiation stage",
                      "Negotiation strategies",
                      "Countering manipulation and psychological press",
                      "Post-negotiation stage",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Contract Administration and Day to Day Management",
                content: (
                  <Topics
                    items={[
                      "Key contract administration policies",
                      "Performance KPIS and KPIS tracking",
                      "Continued communication",
                      "Tasks for buyers and sellers",
                      "Raising po’s and knowing when to (basics of materials requirement planning MRP)",
                      "Performance and progress",
                      "Records, files and documentation",
                      "Managing changes and modifications in contracts",
                      "Resolving claims and disputes: breach of contract, early warning signs of claims, how to reach a case of claim, preparing documents for claims,",
                      "Damages and remedies",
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

export function CourseDrivingAnAgileOrganization() {
  return (
    <PageFrame
      title="Driving an Agile Organization"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7967 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership training-programs-operational-excellence"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-d9d7190 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Driving an Agile Organization</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Help your organization work in a more agile way, with faster decisions, adaptable teams, and a culture
                that responds well to change.
              </Reveal>
              <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline tw:mr-[20px]! tw:pb-[16px]! ui-do_btn">
                <ExpertLink delay="5000" />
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
              Identify what agile method is.
              <br />
            </>,
            <>
              Distinguish between the traditional and agile organizations.
              <br />
            </>,
            <>
              Define the basic concepts and definitions of agile management.
              <br />
            </>,
            <>
              Identify the benefits underlying an agile culture to organizations.
              <br />
            </>,
            <>
              Help delegates to operate effectively with colleagues and managers within an agile environment.
              <br />
            </>,
            <>
              Determine the relation between change &amp; agility.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-9f1d3b9" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction to What’s an Agile Mindset?",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Getting the fundamentals of agile</span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">What does it mean to be agile?</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Why agile works better?</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Understanding the agile roles</span>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Values and principles of establishing agility</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Getting started and choosing an agile approach</span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2: Understanding Business Agility",
                content: (
                  <Topics
                    items={[
                      "Why do we need agility in an organization?",
                      "Practices of the Agile Manifesto",
                      "Scaling agile practices",
                      "Evaluating agile tools",
                      "Common agile pitfalls",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Implementing Agile; DAD (Disciplined agile delivery)",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <span className="tw:text-white!">DAD process and framework</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">Potential roles on disciplined agile teams</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">The DAD life cycle</span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">Inception phase</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Construction phase</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Transition phase</span>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The agile 3c Rhythm concept</span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4: Implementing Agile; The Shu Ha Ri Pattern",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <span className="tw:text-white!">What is Shu Ha Ri?</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">Steps of Shu Ha Ri</span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">Be the rule</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Break the rule</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Follow the rule</span>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5: The Effect of Sustainable Agility on Organizational Changes",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Understanding basic elements of sustainable agility</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Defining organizational change</span>
                        <ul>
                          <li>
                            <span className="tw:text-white!">Nature of organizational change</span>
                          </li>
                          <li>
                            <span className="tw:text-white!">Reasons and challenges</span>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The most important change activities in an agile environment
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The value of change management in an agile environment</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          The impact of agile on change management roles and responsibilities
                        </span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Barriers to agile adoption</span>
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
          intro={"Programs that pair well with Driving an Agile Organization."}
          links={[{ href: "/trainingprograms/agile-mindset/", label: "Agile Mindset Training" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseFeasibilityStudy() {
  return (
    <PageFrame
      title="Feasibility Study"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7960 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership training-programs-operational-excellence"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-6fef660"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Feasibility Study"}
          description={
            "Build the skills to assess whether a project is worth doing, from market and technical checks to the financial model behind the decision."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Define what negotiation is, what its features are, and why we need it.",
            <>
              Compare feasibility study to ‘business plan.
              <br />
            </>,
            <>
              Identify the crucial elements in the feasibility study.
              <br />
            </>,
            <>
              Build the feasibility study financial model.
              <br />
            </>,
            <>
              Apply different investment appraisal methods and analyze financial parameters.
              <br />
            </>,
            <>
              Analyze the feasibility study and find its merits and shortcomings.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-e90c30b" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              { title: "Module1: Feasibility Study Criteria", content: "", compact: true },
              {
                title: "Module 2: The Difference between Feasibility Study and Business Plan",
                content: "",
                active: true,
                compact: true,
              },
              { title: "Module 3: The sequence of preparing a Feasibility Study", content: "", compact: true },
              { title: "Module 4: Key Elements of the Feasibility Study", content: "" },
              { title: "Module 5: Feasibility Study Outline", content: "" },
              { title: "Module 6: Types of Feasibility Study", content: "" },
              { title: "Module 7: Marketing Feasibility", content: "" },
              { title: "Module 8: Technical Feasibility", content: "" },
              { title: "Module 9: Operational Feasibility", content: "" },
              { title: "Module 10: Financial Feasibility", content: "" },
              { title: "Module 11: Financial Analysis Parameters", content: "" },
              { title: "Module 12: Feasibility Study Financial Model", content: "" },
              { title: "Module 13: Evaluation and Implementation of the Feasibility Study", content: "" },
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

export function CourseOperationalExcellence() {
  return (
    <PageFrame
      title="Operational Excellence"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8064 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership training-programs-operational-excellence"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-f9715f7"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Operational Excellence"}
          description={
            "Build a practical understanding of how operations drive performance, where efficiency is lost, and how to improve the way work gets done."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Discover the role of operation management in setting performance objectives.
              <br />
            </>,
            <>
              Explore career opportunities in operation management.
              <br />
            </>,
            <>
              Explore factors and elements of inventory managements.
              <br />
            </>,
            "Apply strategies for operations improvement.",
          ]}
        />
        <CourseModules banner="design-1543e10" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: The Strategic Role of Operations Management",
                content: (
                  <Topics
                    items={[
                      "Function",
                      "Performance objectives",
                      "The Quality objectives",
                      "The speed objectives",
                      "The flexibility",
                      "The cost objectives",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Operations Improvement",
                content: (
                  <Topics
                    items={[
                      "Successful performance defined",
                      "Measuring productivity",
                      "Establishing improvement",
                      "Improvement priorities",
                      "The tools techniques",
                      "The strategy map applied to operations",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: The Human Side of Operations",
                content: (
                  <Topics
                    items={[
                      "Career opportunities in operations management",
                      "Human Resources and operations management",
                      "Resources cost and efficiency",
                      "Employees motivations",
                      "Managing diversity in the Workplace",
                      "Job design",
                      "Job analysis",
                      "Scheduling",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Inventory Management",
                content: (
                  <Topics
                    items={[
                      "Elements of inventory management",
                      "Inventory control systems",
                      "Economic order Quantity models",
                      "Quantity discounts",
                      "Reorder point",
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
          intro={"Programs that pair well with Operational Excellence."}
          links={[
            { href: "/trainingprograms/quality-control-management/", label: "Quality Control Management" },
            { href: "/trainingprograms/six-sigma-green-belt/", label: "Six Sigma Green Belt" },
          ]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseProductManagement() {
  return (
    <PageFrame
      title="Product Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8162 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-0d6ca64"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Product Management"}
          description={
            "Develop the skills product managers need to shape a product from idea to launch, work across functions, and plan a portfolio that delivers value."
          }
        />
        <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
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
            <div className="site-u-heading design-ca5e1a9 design-3ab3ada">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-primary-color)]!">Learning Objectives</h2>
              </div>
            </div>
            <ul className="site-info-list design-a7eb36a">
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">Define product management and its importance.</div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">Define characteristics of successful product managers.</div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">Identify the cross-functional role of product managers.</div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">Develop essential skills for managing a new product.</div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Identify the process of creating an annual product plan and evaluating products portfolio.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Identify the process of measuring customer value management effectively.
                </div>
              </li>
            </ul>
          </Column>
        </div>
        <div className="section-row layout-row row top-row design-2629ede site_stretch_css stretch_row_content_css section-row-has-fill design-f46b441">
          <Column>
            <div className="site-u-heading design-6a6736f design-3ab3ada">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-light-color)]!">Modules</h2>
              </div>
            </div>
            <div
              className="accordion custom panel-group-lg accordion93a4d10dfc77ceddf2c852d87aed261f"
              id="accordion1555202931"
              data-collapsible=""
              data-active-tab="1"
            >
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse2042881663"
                    >
                      <i className="fas fa-angle-right" />
                      Module 1: The Role and Operation of Product Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse2042881663" className="collapse">
                  <div className="card-body">
                    <TextBlock />
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1789354881"
                    >
                      <i className="fas fa-angle-right" />
                      Module 2: The New Product Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse1789354881" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Overview on product manager’s job</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            The product manager’s balance of activities (short- and long-term duties)
                          </span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1197541178"
                    >
                      <i className="fas fa-angle-right" />
                      Module 3: Introducing Product Management and Managing Product Managers
                    </Link>
                  </h4>
                </div>
                <div id="collapse1197541178" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Structure of product management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Impact of new-product development</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Responsibilities of product managers and others in the firm
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Characteristics of successful product managers</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Developing and evaluating product managers</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse536815234"
                    >
                      <i className="fas fa-angle-right" />
                      Module 4: The Cross-Functional Role of Product Managers
                    </Link>
                  </h4>
                </div>
                <div id="collapse536815234" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Concerned parties to be considered by product managers</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Case study</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse565220011"
                    >
                      <i className="fas fa-angle-right" />
                      Module 5: Planning Skills for Product Managers
                    </Link>
                  </h4>
                </div>
                <div id="collapse565220011" className="collapse">
                  <div className="card-body">
                    <TextBlock />
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1061917086"
                    >
                      <i className="fas fa-angle-right" />
                      Module 6: The Product Marketing Planning Process
                    </Link>
                  </h4>
                </div>
                <div id="collapse1061917086" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Defining the planning process</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Background analysis:</span>
                          <ul>
                            <li>
                              <span className="tw:text-white!">Business assessment</span>
                            </li>
                            <li>
                              <span className="tw:text-white!">Market analysis</span>
                            </li>
                            <li>
                              <span className="tw:text-white!">Competitive analysis</span>
                            </li>
                            <li>
                              <span className="tw:text-white!">Performance history</span>
                            </li>
                            <li>
                              <span className="tw:text-white!">Trends dynamics</span>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <span className="tw:text-white!">Exercise: creating a product marketing plan</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1034941024"
                    >
                      <i className="fas fa-angle-right" />
                      Module 7: Customer Value Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse1034941024" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Customer analysis process</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Overview on mckinsey’s market attractiveness matrix</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Balancing customer retention and customer acquisition</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse860464583"
                    >
                      <i className="fas fa-angle-right" />
                      Module 8: The Annual Product Plan
                    </Link>
                  </h4>
                </div>
                <div id="collapse860464583" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Synthesis: where do you want to go?</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1865271396"
                    >
                      <i className="fas fa-angle-right" />
                      Module 9: Product Skills
                    </Link>
                  </h4>
                </div>
                <div id="collapse1865271396" className="collapse">
                  <div className="card-body">
                    <TextBlock />
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse2094968641"
                    >
                      <i className="fas fa-angle-right" />
                      Module 10: Evaluating the Product Portfolio
                    </Link>
                  </h4>
                </div>
                <div id="collapse2094968641" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Evaluate product performance</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse869235064"
                    >
                      <i className="fas fa-angle-right" />
                      Module 11: Strategic Product Planning
                    </Link>
                  </h4>
                </div>
                <div id="collapse869235064" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Fostering a customer mind-set</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse460789197"
                    >
                      <i className="fas fa-angle-right" />
                      Module 12: New Products: Proposal, Development, and Launch
                    </Link>
                  </h4>
                </div>
                <div id="collapse460789197" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">New-product development flow chart</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Components of new product proposals</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Concept development</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1814140967"
                    >
                      <i className="fas fa-angle-right" />
                      Module 13: Functional Skills
                    </Link>
                  </h4>
                </div>
                <div id="collapse1814140967" className="collapse">
                  <div className="card-body">
                    <TextBlock />
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse890400156"
                    >
                      <i className="fas fa-angle-right" />
                      Module 14: Pricing Products and Services
                    </Link>
                  </h4>
                </div>
                <div id="collapse890400156" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Alignment with corporate strategy</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1918155802"
                    >
                      <i className="fas fa-angle-right" />
                      Module 14: Pricing Products and Services
                    </Link>
                  </h4>
                </div>
                <div id="collapse1918155802" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Alignment with corporate strategy</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse433794299"
                    >
                      <i className="fas fa-angle-right" />
                      Module 15: The Product Manager as Marketing Manager
                    </Link>
                  </h4>
                </div>
                <div id="collapse433794299" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Marketing communications (Marcom) planning</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Distribution strategy</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Product support</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Marketing research tools</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[50px]! tw:pb-[50px]! design-f46b441">
          <Column>
            <div className="site-u-heading design-2183b4f design-39713dd">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-primary-color)]! tw:mb-[24px]!">Our Partners</h2>
              </div>
            </div>
            <div className="site-separator">
              <Reveal
                as="hr"
                data-appear-animation="fadeInUp"
                className="separator-line tw:mt-[25px]! tw:mr-[20px]! tw:mb-[25px]! tw:ml-[20px]! block-content_element align_center tw:[background-image:linear-gradient(to_right,_transparent,_var(--site-primary-color),_transparent)]! tw:h-[1px]! tw:w-[100%]!"
              />
            </div>
            <Carousel
              className="site-gallery has-ccols ccols-1 has-ccols-spacing ccols-sm-2 ccols-md-3 ccols-lg-4 design-e6ca499 site-carousel owl-carousel dots-style-1 align-items-center site-ig-effect-4"
              options={{ autoplayTimeout: 5000, items: 4, xl: 4, lg: 4, md: 3, sm: 2, xs: 1, dots: true, margin: 15 }}
            >
              <figure>
                <Image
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
                  src="/media/2025/03/CIPD-logo-1.png"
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
                  src="/media/2025/03/11.png"
                  className="attachment-full size-full"
                  alt=""
                />
              </figure>
            </Carousel>
          </Column>
        </div>
      </div>
    </PageFrame>
  );
}

export function CourseProjectManagementFundamentals() {
  return (
    <PageFrame
      title="Project Management Fundamentals"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8130 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-767a9d5"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Project Management Fundamentals"}
          description={
            "Build the fundamentals to plan, run, and control a project from start to finish, delivering on time, on budget, and to the standard expected."
          }
        />
        <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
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
                <h3 className="site-sicon-title">2 Days</h3>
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
            <div className="site-u-heading design-ca5e1a9 design-3ab3ada">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-primary-color)]!">Learning Objectives</h2>
              </div>
            </div>
            <ul className="site-info-list design-a7eb36a">
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Manage a project from start to finish effectively using a proven methodology.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Associate how to use the proven methodology to deliver projects on time, to budget, and to the quality
                  standards expected in an internal or external project
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Recognize the importance of a structure for projects, especially the essential steps to successful
                  planning.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Identify how to track and control your project effectively.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Develop risk management and change control skills and techniques.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  {" "}
                  Master tools to help you manage your projects more effectively and efficiently.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Master communication skills, and how to prepare a communication plan.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Identify how to gain time to plan and prepare more effectively.
                </div>
              </li>
            </ul>
          </Column>
        </div>
        <div className="section-row layout-row row top-row design-c214d64 site_stretch_css stretch_row_content_css section-row-has-fill design-f46b441">
          <Column>
            <div className="site-u-heading design-6a6736f design-3ab3ada">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-light-color)]!">Modules</h2>
              </div>
            </div>
            <div
              className="accordion custom panel-group-lg accordion93a4d10dfc77ceddf2c852d87aed261f"
              id="accordion1306167486"
              data-collapsible=""
              data-active-tab="1"
            >
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse2107320235"
                    >
                      <i className="fas fa-angle-right" />
                      Module 1: Planning &amp; Preparation
                    </Link>
                  </h4>
                </div>
                <div id="collapse2107320235" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Definition and planning</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Phases and processes</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Project directing</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Setting milestones</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Establishing realistic SMART goals &amp; objectives</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse13836205"
                    >
                      <i className="fas fa-angle-right" />
                      Module 2: Tracking &amp; Control
                    </Link>
                  </h4>
                </div>
                <div id="collapse13836205" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Preparing project plans &amp; statement of works</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Progress monitoring &amp; reporting</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">How to tell if a project is out of control</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Change management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Managing meetings</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Milestone reviews</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Post implementation reviews</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Closing projects effectively</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Earned value management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Introduction to MS Project</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse2133966403"
                    >
                      <i className="fas fa-angle-right" />
                      Module 3: Risk Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse2133966403" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Risk assessment</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Managing the risks</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Identification of risks</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Testing &amp; pilots</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Preventative maintenance</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Stakeholder management</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse599096121"
                    >
                      <i className="fas fa-angle-right" />
                      Module 4: Preparation of Action Plan, to Introduce Skills and Techniques Gained, to Increase
                      Effectiveness and Efficiency in Their Role.
                    </Link>
                  </h4>
                </div>
                <div id="collapse599096121" className="collapse">
                  <div className="card-body">
                    <TextBlock />
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[50px]! tw:pb-[50px]! design-f46b441">
          <Column>
            <div className="site-u-heading design-2183b4f design-39713dd">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-primary-color)]! tw:mb-[24px]!">Our Partners</h2>
              </div>
            </div>
            <div className="site-separator">
              <Reveal
                as="hr"
                data-appear-animation="fadeInUp"
                className="separator-line tw:mt-[25px]! tw:mr-[20px]! tw:mb-[25px]! tw:ml-[20px]! block-content_element align_center tw:[background-image:linear-gradient(to_right,_transparent,_var(--site-primary-color),_transparent)]! tw:h-[1px]! tw:w-[100%]!"
              />
            </div>
            <Carousel
              className="site-gallery has-ccols ccols-1 has-ccols-spacing ccols-sm-2 ccols-md-3 ccols-lg-4 design-e6ca499 site-carousel owl-carousel dots-style-1 align-items-center site-ig-effect-4"
              options={{ autoplayTimeout: 5000, items: 4, xl: 4, lg: 4, md: 3, sm: 2, xs: 1, dots: true, margin: 15 }}
            >
              <figure>
                <Image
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
                  src="/media/2025/03/CIPD-logo-1.png"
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
                  src="/media/2025/03/11.png"
                  className="attachment-full size-full"
                  alt=""
                />
              </figure>
            </Carousel>
          </Column>
        </div>
      </div>
    </PageFrame>
  );
}

export function CourseProjectManagementProfessionalPmp() {
  return (
    <PageFrame
      title="Project Management Professional (PMP)"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8138 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-16ae58f"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Project Management Professional (PMP)"}
          description={
            "Build professional-level project management capability across the PMI process groups and knowledge areas, from scope and cost to schedule and risk."
          }
        />
        <div className="section-row layout-row row top-row design-ed9bc5a section-row-has-fill design-f46b441">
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
            <div className="site-u-heading design-ca5e1a9 design-3ab3ada">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-primary-color)]!">Learning Objectives</h2>
              </div>
            </div>
            <ul className="site-info-list design-a7eb36a">
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Define projects, project management, and project manager’s role
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  {" "}
                  Discuss the five process groups and ten knowledge areas as defined by the PMI®.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Use various tools to make cost and schedule decisions and establish baselines.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Recognize the importance of the project scope and how it relates to cost and schedule management.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Apply various techniques to develop effective project cost estimates.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Confidently estimate project timescales and costs with appropriate resource management plans.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Measure, forecast and control project performance by employing earned value techniques.
                </div>
              </li>
              <li className="site-info-list-item design-c34ab2b">
                <i className="site-info-icon fas fa-check" />
                <div className="site-info-list-item-desc">
                  Develop a project recovery plan for budget and schedule overruns
                </div>
              </li>
            </ul>
          </Column>
        </div>
        <div className="section-row layout-row row top-row design-545b91c site_stretch_css stretch_row_content_css section-row-has-fill design-f46b441">
          <Column>
            <div className="site-u-heading design-6a6736f design-3ab3ada">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-light-color)]!">Modules</h2>
              </div>
            </div>
            <div
              className="accordion custom panel-group-lg accordion93a4d10dfc77ceddf2c852d87aed261f"
              id="accordion1246068398"
              data-collapsible=""
              data-active-tab="1"
            >
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse55930896"
                    >
                      <i className="fas fa-angle-right" />
                      Module 1: Introduction
                    </Link>
                  </h4>
                </div>
                <div id="collapse55930896" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">PMP® exam requirements</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Project agreement</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Building the team</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Engage virtual team</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Team ground rules</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse589348286"
                    >
                      <i className="fas fa-angle-right" />
                      Module 2: Project Integration Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse589348286" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Develop a project charter</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Develop a project Management plan</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Direct and manage Project execution</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Manage project knowledge</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1098490833"
                    >
                      <i className="fas fa-angle-right" />
                      Module 3: Project Scope Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse1098490833" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Plan scope management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Create WBS</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Validate scope</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Control scope</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse608588563"
                    >
                      <i className="fas fa-angle-right" />
                      Module 4: Project Cost Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse608588563" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Plan cost management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Estimate costs</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Determine budget</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Control costs</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1085565645"
                    >
                      <i className="fas fa-angle-right" />
                      Module 5: Project Schedule Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse1085565645" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Sequence activity</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Estimate activity duration</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Develop and control the schedule</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Project governance structure</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Project closure</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1202639544"
                    >
                      <i className="fas fa-angle-right" />
                      Module 6: Project Quality Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse1202639544" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Manage quality</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Control quality</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1531789721"
                    >
                      <i className="fas fa-angle-right" />
                      Module 7: Project Risk Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse1531789721" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Plan risk management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Identify risks</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Perform qualitative risk analysis</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Perform quantitative risk analysis</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Plan risk response</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Implement risk responses</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Monitoring risks</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse80324654"
                    >
                      <i className="fas fa-angle-right" />
                      Module 8: Project Resource Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse80324654" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Plan resource management</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Estimate activity resources</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Develop team performance through emotional intelligence
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Manage team communications and conflicts</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Monitor communications</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Control resources</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse1943914231"
                    >
                      <i className="fas fa-angle-right" />
                      Module 9: Project Procurement Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse1943914231" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Plan procurements</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Conduct procurements</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Control procurements</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Summary/practice exercises</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse400340788"
                    >
                      <i className="fas fa-angle-right" />
                      Module 10: Project Procurement Management
                    </Link>
                  </h4>
                </div>
                <div id="collapse400340788" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Identify stakeholders</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Plan stakeholder engagement</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Manage stakeholder engagement</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Control stakeholder engagement</span>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
              <div className="card card-default">
                <div className="card-header">
                  <h4 className="card-title m-0">
                    <Link
                      prefetch={false}
                      role="button"
                      className="accordion-toggle"
                      data-bs-toggle="collapse"
                      href="#collapse2033828562"
                    >
                      <i className="fas fa-angle-right" />
                      Module 11: Project Evaluation
                    </Link>
                  </h4>
                </div>
                <div id="collapse2033828562" className="collapse">
                  <div className="card-body">
                    <TextBlock>
                      <ul>
                        <li>
                          <span className="tw:text-white!">Manage compliance requirements</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Evaluate and deliver project benefits and value</span>
                        </li>
                        <li>
                          <span className="tw:text-white!">
                            Evaluate and address internal and external business environment changes
                          </span>
                        </li>
                        <li>
                          <span className="tw:text-white!">Support organizational change</span>
                          <ul>
                            <li>
                              <span className="tw:text-white!">Defining organizational change</span>
                            </li>
                            <li>
                              <span className="tw:text-white!">Nature of organizational change</span>
                            </li>
                            <li>
                              <span className="tw:text-white!">Reasons and challenges</span>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </TextBlock>
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </div>
        <div className="section-row layout-row row top-row tw:pt-[50px]! tw:pb-[50px]! design-f46b441">
          <Column>
            <div className="site-u-heading design-2183b4f design-39713dd">
              <div className="site-u-main-heading">
                <h2 className="tw:[color:var(--site-primary-color)]! tw:mb-[24px]!">Our Partners</h2>
              </div>
            </div>
            <div className="site-separator">
              <Reveal
                as="hr"
                data-appear-animation="fadeInUp"
                className="separator-line tw:mt-[25px]! tw:mr-[20px]! tw:mb-[25px]! tw:ml-[20px]! block-content_element align_center tw:[background-image:linear-gradient(to_right,_transparent,_var(--site-primary-color),_transparent)]! tw:h-[1px]! tw:w-[100%]!"
              />
            </div>
            <Carousel
              className="site-gallery has-ccols ccols-1 has-ccols-spacing ccols-sm-2 ccols-md-3 ccols-lg-4 design-e6ca499 site-carousel owl-carousel dots-style-1 align-items-center site-ig-effect-4"
              options={{ autoplayTimeout: 5000, items: 4, xl: 4, lg: 4, md: 3, sm: 2, xs: 1, dots: true, margin: 15 }}
            >
              <figure>
                <Image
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
                  src="/media/2025/03/CIPD-logo-1.png"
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
                  src="/media/2025/03/11.png"
                  className="attachment-full size-full"
                  alt=""
                />
              </figure>
            </Carousel>
          </Column>
        </div>
      </div>
    </PageFrame>
  );
}

export function CourseTeamConflictManagement() {
  return (
    <PageFrame
      title="Team Conflict Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8182 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-management-leadership training-programs-team-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-ffffd3d"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Team Conflict Management"}
          description={
            "Equip team leaders to surface tension early, manage disagreements fairly, and keep their teams working together through difficult moments."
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
              The 3 Elements of Communication and High-Performance Team.
              <br />
            </>,
            <>
              Form a cohesive unit within the organization and create interdepartmental cooperation and trust.
              <br />
            </>,
            <>
              Discuss the impact of Strategic Disputes Management.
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
              Master communication tools such as the agreement frame and open questions
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-a60ee56" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Understanding the Nature of Conflicts",
                content: (
                  <Topics
                    items={[
                      "Understanding emotions & attitudes relevance to conflicts",
                      "Types of conflicts (Are all conflicts bad?)",
                      "Psychological difficulties and triggers to conflicts",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: What Is True Interdepartmental Collaboration?",
                content: (
                  <Topics
                    items={[
                      "The three types of organizational structures: functional, matrix, and project-oriented",
                      "The silo mentality and how to be a Silo buster",
                      "How do we change the silo culture?",
                      "Collaboration and its importance in today’s diverse globalized economy",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Team Conflict Competence Model",
                content: (
                  <Topics
                    items={[
                      "Organizational conflict management competence model",
                      "The cost of conflicts (Strategic equations)",
                      "Discover your conflict style (Thomas Kilmann)",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Conflict Escalations and Forms",
                content: (
                  <Topics items={["Intervention forms and impacts", "Destructive behaviors", "Conflict games"]} />
                ),
              },
              {
                title: "Module 5: Strategic Disputes Management",
                content: (
                  <Topics
                    items={[
                      "Constructive conflict engagement behavioral elements",
                      "Getting to the root cause",
                      "Generating options",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Conflict Resolution Process",
                content: (
                  <Topics
                    items={[
                      "Creating trust with open communication",
                      "The 8-step method for team agreements",
                      "Formulas for pa reventive conflict-based culture",
                      "Role of emotional intelligence in conflict resolution",
                      "Role of communication in conflict management",
                      "Control your emotions before they control you",
                      "Creating an effective atmosphere",
                      "Creating a mutual understanding",
                      "Focusing on individual and shared needs",
                      "The agreement frame",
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
