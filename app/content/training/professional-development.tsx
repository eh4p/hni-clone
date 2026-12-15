import { Column, ContainerRow, ExpertLink, Partners } from "@/app/components/Sections";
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

export function CourseProcessManagement() {
  return (
    <PageFrame
      title="Process Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8321 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-professional-development training-programs-quality-management"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-4b342d5"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Process Management"}
          description={
            "Build a clear, efficient approach to managing business processes, improving how work flows, and creating more consistent results across your organization."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Recognize the elements of quality assurance.
              <br />
            </>,
            <>
              Demonstrate an understanding of the quality assurance process and its components.
              <br />
            </>,
            <>
              Internationally accepted models and frameworks for quality assurance.
              <br />
            </>,
            <>
              Recognize and appreciate the various processes, techniques and tools for managing and assuring quality.
              <br />
            </>,
            <>
              Design measurement tools/ systems to improve processes.
              <br />
            </>,
            <>
              Identify best practices for process improvement.
              <br />
            </>,
            "Explain the role and impact of leadership to support quality management systems.",
          ]}
        />
        <CourseModules banner="design-44d8c5c" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: The Quality Assurance Process and components",
                content: (
                  <Topics
                    items={[
                      "Models for Quality Assurance",
                      "Benefits of implementing a QMS",
                      "Approaches and methods for quality assurance",
                      "Quality control Vs. Quality Assurance",
                      "Elements of quality assurance",
                      "Techniques for assuring quality",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: The quality management key principles",
                content: (
                  <Topics items={["Customer focus", "Leadership", "Engagement of people", "Process approach"]} />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Quality Assurance: basic features",
                content: <Topics items={["Steps for the Creation of an", "Effective Quality Management System"]} />,
                compact: true,
              },
              {
                title: "Module 4: Quality measurement: assessment and metrics",
                content: (
                  <Topics
                    items={["Process capability, reliability, validity, survey and use, qualitative assessment, etc."]}
                  />
                ),
              },
              {
                title: "Module 5: Implementing a Quality Management System",
                content: (
                  <Topics
                    items={[
                      "Process approach to managing quality",
                      "Quality management tools (problem-solving tools, process improvement tools)",
                      "System approach to management",
                      "Evidence-based decision making",
                      "Relationship management",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Continual improvement",
                content: (
                  <Topics
                    items={[
                      "Develop Metrics to Track and Monitor the data",
                      "Measure, Monitor and implement activities to Improve the Performance",
                      "Process Maps or Flow Charts",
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
          intro={"Programs that pair well with Process Management."}
          links={[
            { href: "/trainingprograms/quality-control-management/", label: "Quality Control Management" },
            { href: "/trainingprograms/six-sigma-yellow-belt/", label: "Six Sigma Yellow Belt" },
          ]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseQualityControlManagement() {
  return (
    <PageFrame
      title="Quality Control/Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8334 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-professional-development training-programs-quality-management"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-b685cdf site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Quality Control / Management</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Equip your teams with the knowledge and practical skills to strengthen quality standards, improve
                processes, and drive continuous improvement across your organization.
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
              Identify quality control in modern business environment.
              <br />
            </>,
            <>
              Define the basics of quality control &amp; total quality management.
              <br />
            </>,
            <>
              Recognize international quality awards.
              <br />
            </>,
            <>
              Use several tools for statistical process control (SPC).
              <br />
            </>,
            <>
              Identify the acceptance sampling plans and techniques.
              <br />
            </>,
            <>
              Illustrate process capability(PC) and its importance.
              <br />
            </>,
            <>
              Analyze the cost of quality.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-863d3cb" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Introduction to Quality Control in Modern Business Environment",
                content: (
                  <Topics
                    items={[
                      "Quality engineering terminology",
                      "Dimensions of quality",
                      "Quality control.",
                      "Quality assurance.",
                      "Practical steps to quality control.",
                      "Quality responsibility",
                      "Quality triangle.",
                      "Total quality control.",
                      "Quality costs",
                      "Legal aspects of quality",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Basics of Total Quality Control & Total Quality Management",
                content: (
                  <Topics
                    items={[
                      "Evolution of quality systems",
                      "Contents of TQM",
                      "Organizational practices",
                      "Advantages of TQM",
                      "Quality circles & quality councils",
                      "Deming’s 14 points",
                      "International quality standards (ISO9000 and 14000)",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3: Quality Awards",
                content: (
                  <Topics
                    items={[
                      "Deming prize",
                      "The Malcolm Baldrige national quality award",
                      "The European quality award",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4: Statistical Process Control (SPC)",
                content: (
                  <Topics
                    items={[
                      "Process control",
                      "Inspection and testing",
                      "The seven magnificent quality tools (Control charts, Ishikawa diagram, Pareto charts, histograms, check sheets, run charts and scatter diagrams)",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Control Charts for Variables",
                content: <Topics items={["R-Chart and X-bar chart", "S-bar chart"]} />,
              },
              { title: "Module 6: Control Charts for Attributes", content: <Topics items={["P-Chart & C-Chart"]} /> },
              {
                title: "Module 7: Acceptance Sampling Plans and Techniques",
                content: (
                  <Topics
                    items={[
                      "ISO sampling system",
                      "Single sampling plans",
                      "Double sampling plans",
                      "Operating characteristics curve",
                      "Consumer’s risk & producer’s risk",
                      "Average outgoing quality (AOQ)",
                    ]}
                  />
                ),
              },
              {
                title: "Module 8: Process Capability (PC)",
                content: (
                  <Topics
                    items={[
                      "Relation to SPC",
                      "Why study PC?",
                      "Capability indices CP & CPK",
                      "Improvement of capability",
                    ]}
                  />
                ),
              },
              {
                title: "Module 9: Production Reliability",
                content: <Topics items={["Relation between reliability & quality", "System reliability"]} />,
              },
              {
                title: "Module 10: Quality Costs Analysis",
                content: (
                  <Topics
                    items={[
                      "Quality cost concept",
                      "Types of quality costs",
                      "Hidden costs of quality",
                      "Quality costs reports",
                      "Taguchi voncept versus crosby voncept",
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
          intro={"Programs that pair well with Quality Control/Management."}
          links={[{ href: "/trainingprograms/six-sigma-green-belt/", label: "Six Sigma Green Belt" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseSixSigmaGreenBelt() {
  return (
    <PageFrame
      title="Six Sigma Green Belt"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8314 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-professional-development training-programs-quality-management"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-fcd8824 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-6">
              <Reveal
                as="div"
                className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                data-appear-animation="fadeIn"
              >
                <div className="site-u-main-heading">
                  <h1 className="tw:text-white!">Six Sigma Green Belt</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Develop advanced process improvement skills to reduce variation, solve complex quality issues, and drive
                measurable improvements across your organization.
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
            "Fully understand Lean Six Sigma and how it can be implemented in any organization.",
            "Identify the fundamentals of lean manufacturing, lean enterprise, and lean principles.",
            <>
              Describe the key dimensions of quality – product/service features and freedom from deficiencies
              <br />
            </>,
            <>
              Define how products and services that have the right features and are free from deficiencies can promote
              customer satisfaction and attract and retain new customers.
              <br />
            </>,
            <>
              Study and use the DMAIC process with more focus on Define, Measure, and Analysis steps.
              <br />
            </>,
            "Discover root causes of a problem.",
            "Design and install new controls to hold the gains and to prevent the problem from returning.",
            "Develop future project for continuous improvement in the organization.",
          ]}
        />
        <CourseModules banner="design-dc50196" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: The Building Blocks",
                content: (
                  <Topics
                    items={[
                      "What is Six Sigma?",
                      "What is Lean?",
                      "Do we need Lean Six Sigma?",
                      "Roles in Six Sigma",
                      "The different belts",
                      "Process and process related definitions",
                      "Process mapping methodologies",
                      "KPIs : definitions – leading – lagging",
                      "KPI development cycle",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Waste!",
                content: <Topics items={["What is a waste?", "The 8 wastes: defining wastes using DOWNTIME tool"]} />,
                active: true,
                compact: true,
              },
              {
                title: "Module 3: DMAIC Overview",
                content: <Topics items={["Methodology and process steps", "Roadmap for DMAIC"]} />,
                compact: true,
              },
              {
                title: "Module 4: Define Phase",
                content: (
                  <Topics
                    items={[
                      "Project charter and its contents",
                      "Business case",
                      "Who are my stakeholders?",
                      "Voice of customer – VOC",
                      "Voice of employee – VOE",
                      "Creating a SIPOC",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Measure Phase",
                content: (
                  <Topics
                    items={[
                      "Selecting measures",
                      "Data collection planning",
                      "Essential data analysis and visualization skills",
                      "Baseline data",
                      "Interpreting data",
                      "Measure phase challenges",
                      "Measure phase checklist",
                      "Update Project Charter",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Analyze Phase",
                content: (
                  <Topics
                    items={[
                      "What is it?",
                      "Process analysis",
                      "Rework loops, redundancies, and bottle necks",
                      "5 Whys",
                      "FMEA",
                      "Ishikawa diagram",
                      "Pareto analysis",
                      "Analyze phase challenges",
                      "Check list for analyze phase",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7: Improve Phase",
                content: (
                  <Topics
                    items={[
                      "What is it?",
                      "Creating flow",
                      "Visual management and 5S",
                      "Improve Phase challenges",
                      "Check list for improve phase",
                    ]}
                  />
                ),
              },
              {
                title: "Module 8: Control Phase",
                content: (
                  <Topics
                    items={[
                      "What is it?",
                      "Monitoring and response plan",
                      "Documentation and story board",
                      "Control Phase challenges",
                      "Checklist for control phase",
                    ]}
                  />
                ),
              },
              {
                title:
                  "Module 9: Other success factors in LSS projects – introduction (optional according to time utilization)",
                content: <Topics items={["Communication skills", "Change management"]} />,
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Six Sigma Green Belt."}
          links={[
            { href: "/trainingprograms/quality-control-management/", label: "Quality Control Course" },
            { href: "/trainingprograms/six-sigma-yellow-belt/", label: "Six Sigma Yellow Belt (Entry Level)" },
          ]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseSixSigmaYellowBelt() {
  return (
    <PageFrame
      title="Six Sigma Yellow Belt"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8270 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-professional-development training-programs-quality-management"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-5b8cf15"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Six Sigma Yellow Belt"}
          description={
            "Build practical process improvement skills to identify inefficiencies, reduce errors, and support more consistent, measurable results across your organization."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Develop an overall view of six sigma and how it can be implemented in any organization.
              <br />
            </>,
            <>
              Identify the fundamentals of lean manufacturing, lean enterprise, and lean principles.
              <br />
            </>,
            <>
              Describe the key dimensions of quality – product/service features and freedom from deficiencies.
              <br />
            </>,
            "Define how products and services with the right features and without defects can improve customer satisfaction and help attract and retain customers.",
            <>
              Discuss examples of poor-quality effects.
              <br />
            </>,
            "Identify root causes of a problem.",
          ]}
        />
        <CourseModules banner="design-78c90f8" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: The Building Blocks",
                content: (
                  <Topics
                    items={[
                      "What is six sigma",
                      "What is lean",
                      "Do we need lean six sigma?",
                      "Roles in six sigma",
                      "The different belts",
                      "Process and process related definitions",
                      "KPIs : definitions – leading – lagging",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2: Waste!",
                content: <Topics items={["What is a waste?", "The 8 wastes: defining wastes using DOWNTIME tool"]} />,
                active: true,
                compact: true,
              },
              {
                title: "Module 3: DMAIC Overview",
                content: <Topics items={["Methodology and process steps", "Roadmap for DMAIC"]} />,
                compact: true,
              },
              {
                title: "Module 4: Define Phase",
                content: (
                  <Topics
                    items={[
                      "Project charter and its contents",
                      "Business case",
                      "Who are my stakeholders?",
                      "Creating a SIPOC",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5: Measure Phase",
                content: (
                  <Topics
                    items={[
                      "Selecting measures",
                      "Data collection planning",
                      "Baseline Data",
                      "Measure phase challenges",
                      "Measure phase checklist",
                      "Update project charter",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6: Analyze Phase",
                content: (
                  <Topics
                    items={[
                      "What is it?",
                      "Process analysis",
                      "5 Whys",
                      "Ishikawa diagram",
                      "Analyze phase challenges",
                      "Check list for analyze phase",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7: Improve Phase",
                content: (
                  <Topics
                    items={[
                      "What is it?",
                      "Creating flow",
                      "Visual management and 5S",
                      "Improve phase challenges",
                      "Check list for improve phase",
                    ]}
                  />
                ),
              },
              {
                title: "Module 8: Control Phase",
                content: (
                  <Topics
                    items={[
                      "What is it?",
                      "Monitoring and response plan",
                      "Documentation and Story board",
                      "Control Phase challenges",
                      "Checklist for Control Phase",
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
          intro={"Programs that pair well with Six Sigma Yellow Belt."}
          links={[{ href: "/trainingprograms/six-sigma-green-belt/", label: "Six Sigma Green Belt (Next Level)" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
