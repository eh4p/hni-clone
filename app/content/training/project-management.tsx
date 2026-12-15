import { Column, ContainerRow, ExpertLink, Partners } from "@/app/components/Sections";
import Reveal from "@/app/components/Reveal";
import { CourseDetails, CourseModules, RelatedPrograms, Accordion, ProgramBreadcrumb } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function CourseAgileProjectManagement() {
  return (
    <PageFrame
      title="Agile Project Management"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-8147 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-project-management"
      single
    >
      <div className="sections">
        <Reveal
          as="div"
          className="section-row layout-row top-row overlay bgCover HeaderServ design-2470de5 site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441"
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
                  <h1 className="tw:text-white!">Agile Project Management</h1>
                </div>
              </Reveal>
              <Reveal
                as="p"
                data-appear-animation="fadeInDown"
                data-appear-animation-delay="500"
                className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!"
              >
                Build a practical understanding of agile project management, from core concepts and roles to running
                projects in shorter, more adaptive cycles.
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
            "Identify what agile method is.",
            "Differentiate between the traditional and agile project management.",
            "Define the basic concepts and definitions of agile project management.",
            "Discuss the benefits underlying an agile approach to project management",
            "Help delegates to operate effectively with colleagues and managers within an agile project management environment.",
          ]}
        />
        <CourseModules banner="design-a20c661" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module1: Basic Concepts and Terminologies of Project and Project Management",
                content: "",
                compact: true,
              },
              { title: "Module 2: What is Agile, and Why we Need It?", content: "", active: true, compact: true },
              { title: "Module 3: Agile Manifesto and Principles", content: "", compact: true },
              { title: "Module 4: Value-Driven Delivery", content: "" },
              { title: "Module 5: Stakeholder Management", content: "" },
              { title: "Module 6: Team Performance", content: "" },
              { title: "Module 7: Agile Planning", content: "" },
              { title: "Module 8: Problem Solving", content: "" },
              { title: "Module 9: Continues Improving", content: "" },
              { title: "Module 10: Overview of the Different Agile Methods", content: "" },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Agile Project Management."}
          links={[{ href: "/trainingprograms/agile-mindset/", label: "Agile Mindset Training" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
