import {
  CourseHero,
  CourseDetails,
  CourseModules,
  RelatedPrograms,
  Accordion,
  ProgramBreadcrumb,
} from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";
import { Partners } from "@/app/components/Sections";

export function CourseAdvanceMsExcel() {
  return (
    <PageFrame
      title="Advanced Ms Excel"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7836 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-ms-office"
      single
    >
      <div className="sections">
        <CourseHero
          banner="design-ba34023"
          spacing="tw:mr-[20px]! tw:pb-[16px]!"
          heading={"Advanced Ms Excel"}
          description={
            "Build advanced Excel skills to analyze data, streamline complex tasks, and create more efficient, accurate, and professional spreadsheets."
          }
        />
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            <>
              Use the restricting input with data validation, importing data and naming ranges.
              <br />
            </>,
            <>
              Illustrate the uses of different advanced excel functions.
              <br />
            </>,
            <>
              Identify pivot tables, adding calculated field, and formatting pivot tables.
              <br />
            </>,
            <>
              Utilize trace precedents/dependents tools.
              <br />
            </>,
            <>
              Determine the essentials of data management to import and export data in excel.
              <br />
            </>,
            <>
              Explain macros and how to use them in excel.
              <br />
            </>,
            <>
              Comprehend the “what-if” functions and how to use them beneficially.
              <br />
            </>,
          ]}
        />
        <CourseModules banner="design-5151f0c" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Advanced Excel Functions",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">The VLOOKUP function</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The HLOOKUP function
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The SUMPRODUCT function
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          The CHOOSE function
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Trace precedents/dependents tools
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 2 : Data Management in Excel",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Importing and exporting data in Excel</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Converting text, validating and consolidating data
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Exporting Excel data tables &amp; charts to Word
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Linking Excel data tables &amp; charts in Word
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Exporting Excel data tables &amp; charts to PowerPoint
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Linking Excel data tables and charts in PowerPoint
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Exporting Excel workbooks to other systems
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Macros Management",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Introducing macros</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Discovering two methods of recording a macro
                        </span>
                      </li>
                    </ul>
                  </>
                ),
                compact: true,
              },
              {
                title: "Module 4 : Protecting Worksheets and Workbooks",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">
                          Securing the entire workbook using file protection options
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Protecting worksheets
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Protecting the workbook structure
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : What If Functions",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Data table</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using goal seek
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using scenarios
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Using solver
                        </span>
                      </li>
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 6 : Working With Pivot Tables",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Creating pivot tables</span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Editing pivot tables
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Updating information in a pivot table
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Adding fields to a pivot table
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Removing fields from a pivot table
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Changing the layout of a pivot table
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Selecting pivot table data
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Modifying pivot tables
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Grouping pivot table data
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Hiding and showing source details
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Understanding calculated fields
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Adding page fields
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Displaying a specific page
                        </span>
                      </li>
                      <li>
                        <span className="tw:text-white!">
                          <i className="site-info-icon fas fa-check" />
                          Displaying page fields on separate sheets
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
        <RelatedPrograms
          title="Related Programs"
          intro={"Programs that pair well with Advanced Ms Excel."}
          links={[{ href: "/trainingprograms/ms-powerpoint/", label: "PowerPoint Training" }]}
        />
        <Partners />
        <div className="section-row-full-width ui-clearfix" />
      </div>
    </PageFrame>
  );
}
