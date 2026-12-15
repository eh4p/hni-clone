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
import { Partners } from "@/app/components/Sections";

export function CourseIntroToDigitalTransformation() {
  return (
    <PageFrame
      title="Intro to Digital Transformation"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7905 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-digital-awareness training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-349eb30"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Intro to Digital Transformation"}
          description={
            "Give your teams a clear view of what digital transformation involves, the technologies behind it, and how to turn digital strategy into business results."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Formulate successful digital strategies.
              <br />
            </>,
            <>
              Deliver better business results.
              <br />
            </>,
            <>
              Recognize underlying economics of innovation, technology, and market disruptions.
              <br />
            </>,
            "Discuss the pros and cons of current digital technologies driving advancement.",
          ]}
        />
        <CourseModules banner="design-fb83ad0" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              { title: "Module 1: The Path to Digital Transformation", content: "", compact: true },
              { title: "Module 2: Introduction to Digital Transformation", content: "", active: true, compact: true },
              {
                title: "Module 3: Digital Trends Past and Future",
                content: <Topics items={["Big Data", "AI & VR"]} />,
                compact: true,
              },
              {
                title: "Module 4: What Are The Initial States and Steps of The Digital Business Transformation?",
                content: "",
              },
              {
                title:
                  "Module 5: How to Transform The Business Model of A Company Using The Digital Strategy Blueprint",
                content: "",
              },
              { title: "Module 6: What’s The Difference Between Digital Strategy and Other Strategies", content: "" },
              {
                title: "Module 7: How to Differentiate Between The Digital Strategy and Business Strategy",
                content: "",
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

export function CoursePowerBi() {
  return (
    <PageFrame
      title="Power BI"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7842 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-digital-awareness training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-7dbc94d"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Power BI"}
          description={
            "Build practical Power BI skills to connect your data sources, shape and model data, and create dashboards that make reporting far easier."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Identify what is power BI.
              <br />
            </>,
            <>
              Open power BI desktop.
              <br />
            </>,
            <>
              Explore how to work with CSV, TXT, and excel worksheets.
              <br />
            </>,
            <>
              Apply connecting to databases.
              <br />
            </>,
            <>
              Use merging, grouping, summarizing, and calculating data.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-c0b76cb" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Power BI",
                content: (
                  <Topics
                    items={[
                      "What is Power BI?",
                      "Examining power BI suite of products",
                      "Identifying differences between products",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : Power BI Desktop",
                content: (
                  <Topics
                    items={[
                      "Installing power BI desktop",
                      "Exploring the power BI desktop interface",
                      "Utilizing file types; PBIX vs PBIT",
                      "Examining data sources",
                      "Discussing data refresh",
                      "Understanding data types",
                    ]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Working With CSV, TXT and Excel Worksheet",
                content: (
                  <Topics
                    items={[
                      "Importing, transforming, and loading data",
                      "Appending operations",
                      "Working with folders and files",
                      "Using pivot tables",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4 : Connecting To Database",
                content: (
                  <Topics
                    items={[
                      "Working with relational data",
                      "Understanding relationships",
                      "Importing from SQL server analysis services multidimensional and tabular",
                    ]}
                  />
                ),
              },
              {
                title: "Module 5 : Marging, grouping, Summarizing, and Calculating Data",
                content: (
                  <Topics
                    items={[
                      "Understanding the issues with merges",
                      "Performing merges",
                      "Grouping options",
                      "Summarizing & calculating",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6 : Reporting",
                content: (
                  <Topics
                    items={[
                      "Creating reports",
                      "Utilizing the matrix visualization",
                      "Utilizing the map visualization",
                      "Utilizing the card visualization",
                      "Utilizing the chart visualization",
                      "Utilizing slicers",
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
          intro={"Programs that pair well with Power BI."}
          links={[{ href: "/trainingprograms/data-driven-decision-making/", label: "Data-Driven Decision Making" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}

export function CourseTheDigitalSavvy() {
  return (
    <PageFrame
      title="The Digital Savvy"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7997 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-digital-awareness training-programs-professional-development"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-59c604f"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"The Digital Savvy"}
          description={
            "Help your teams keep pace with workplace technology, adopt new tools with confidence, and use them to work and collaborate more effectively."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Get Introduced to new technologies that could improve own area of work.
              <br />
            </>,
            <>
              Learns about new technologies that are introduced at work.
              <br />
            </>,
            <>
              Respond positively to new technologies, finding ways to apply them to your work.
              <br />
            </>,
            <>
              Use technology effectively to collaborate and communicate. <p />
            </>,
          ]}
        />
        <CourseModules banner="design-b9b439b" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              { title: "Module 1: The Digital Transformation Era Introduction", content: "", compact: true },
              { title: "Module 2: Adapt Digital Dexterity Mindset", content: "", active: true, compact: true },
              { title: "Module 3: Digital Trends and Its Application in Workplace", content: "", compact: true },
              {
                title: "Module 4: Stay Organized Through Task Management Software’s",
                content: <Topics items={["Wrike", "Asana", "Basecamp"]} />,
              },
              { title: "Module 5: Time Tracking Tools", content: <Topics items={["Toggl", "Time boy"]} /> },
              { title: "Module 6: Declutter Your Digital Workspaces", content: "" },
              {
                title: "Module 7: Digital Communication Tools and Platforms",
                content: <Topics items={["Microsoft Outlook", "Microsoft Teams", "Zoom"]} />,
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with The Digital Savvy."}
          links={[
            { href: "/trainingprograms/intro-to-digital-transformation/", label: "Intro to Digital Transformation" },
          ]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
