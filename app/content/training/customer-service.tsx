import { Column, ContainerRow, ExpertLink } from "@/app/components/Sections";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import Carousel from "@/app/components/Carousel";
import { CourseDetails, CourseModules, Accordion, ProgramBreadcrumb, Topics } from "@/app/components/Programs";
import { PageFrame } from "@/app/components/PageFrame";

export function CourseCustomerExperience() {
  return (
    <PageFrame
      title="Customer Experience"
      breadcrumbs={<ProgramBreadcrumb />}
      boxed
      article="post-7779 trainingprograms type-trainingprograms has-post-thumbnail hentry training-programs-customer-service"
      single
    >
      <div className="sections">
        <div className="section-row layout-row top-row bgCover HeaderServ overlays overlayMask design-4246fba site_stretch_css stretch_row_css section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="section-row layout-row inner-row row section-row-o-content-middle section-row-flex">
                <Column className="col-md-7">
                  <Reveal
                    as="div"
                    className="site-u-heading mb-0 design-eec740c design-3ab3ada"
                    data-appear-animation="fadeIn"
                  >
                    <div className="site-u-main-heading">
                      <h1 className="tw:text-white!">Customer Experience</h1>
                    </div>
                  </Reveal>
                  <p className="ui-custom_heading ui-do_custom_heading align-left tw:text-[16px]! tw:text-white! tw:font-light!">
                    Help your teams design end-to-end customer journeys, move beyond basic service, and build a culture
                    that puts the customer at the centre of the business.
                  </p>
                  <div className="ui-btn3-container d-inline-block mb-0 mr-2 ui-btn3-inline design-095b253 ui-do_btn">
                    <ExpertLink />
                  </div>
                </Column>
                <Column className="col-md-5" />
              </div>
            </Column>
          </ContainerRow>
        </div>
        <CourseDetails
          format={"In-Person/Online"}
          duration={"2 Days"}
          languages={"English/Arabic"}
          objectives={[
            "Describe what customer experience is in the modern era.",
            "Differentiate customer experience from customer service.",
            "Identify the rising importance of offering end-to-end journeys.",
            "Design customer personas whether internally and externally.",
            "Acquire empowering mindset tools to spread customer-oriented culture in the business.",
            "Demonstrate the characteristics of the modern customer-oriented employee.",
            "Demonstrate the skills needed to deal with different types of customers in terms of building long term relationships.",
            "Use different tools to complaints and transform challenges into opportunities.",
          ]}
        />
        <CourseModules banner="design-b4fe3a0" title={"Modules"}>
          <Accordion
            className="site-toggles block-content_element boxFaqMain boxFaqBlack"
            items={[
              {
                title: "Module 1: Customer Experience Aspirations",
                content: (
                  <Topics
                    items={[
                      "Defining Customer Experience",
                      "Busting Myths About Customer Experience",
                      "Customer Experience vs. Customer Service",
                      "Your Experience as a Customer",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 2 : CX Mindset - who am I?",
                content: (
                  <Topics
                    items={["CX Competencies & Mindset", "Self-Control", "CX Top Down", "CX Empowerment Tools"]}
                  />
                ),
                active: true,
                compact: true,
              },
              {
                title: "Module 3 : Customer Awarness - Who are my Customer?",
                content: (
                  <Topics
                    items={[
                      "Internal vs. External Customers",
                      "The Compass Model",
                      "Customer Personas",
                      "Customer Journey Mapping",
                      "Different Types of Customers",
                    ]}
                  />
                ),
                compact: true,
              },
              {
                title: "Module 4 : Customer Journey",
                content: (
                  <>
                    <ul className="boxFaq-list">
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">From Touchpoints to End-to-End Journeys</span>
                      </li>
                      <li>
                        <i className="site-info-icon fas fa-check">
                          <span className="tw:text-white!">Different Journeys Explained</span>
                        </i>
                      </li>
                      <p>
                        <i className="site-info-icon fas fa-check" />
                      </p>
                      <li>
                        <i className="site-info-icon fas fa-check" />
                        <span className="tw:text-white!">Creating a Customer Journey Map</span>
                      </li>
                      <p />
                    </ul>
                  </>
                ),
              },
              {
                title: "Module 5 : Customer Experience Skill Set",
                content: (
                  <Topics
                    items={[
                      "Attributes of Customer Experience Heroes",
                      "Building Trust & Empathy",
                      "Agility and Adaptability",
                      "Effective Communication Skills",
                      "Problem Solving",
                      "Customer Service Skills Assessment",
                      "Customer Service Cycle",
                    ]}
                  />
                ),
              },
              {
                title: "Module 6 : Managing the Relationship With Customers",
                content: (
                  <Topics
                    items={[
                      "B2C vs. B2B Customer Experience Etiquette",
                      "Customer Complaint Resolution",
                      "Time Management Techniques to Prioritize and Be Productive",
                      "Anticipatory Services",
                    ]}
                  />
                ),
              },
              {
                title: "Module 7 : Customer Experiance Toolkit",
                content: <Topics items={["Customer Experience Game and Simulation"]} />,
              },
            ]}
          />
        </CourseModules>
        <div className="section-row-full-width ui-clearfix" />
        <div className="section-row layout-row top-row p-t-xxl pb-5 ClientsBox partBox tw:bg-[#f7f8f8]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-lg-12 design-09cb6e3">
              <Reveal
                as="div"
                className="section-row layout-row inner-row row tw:mb-[20px]! tw:pr-[10%]! tw:pl-[10%]! section-row-o-content-middle section-row-flex"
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
                      <h2 className="tw:mb-[10px]!">Our Partners</h2>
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
              <div className="section-row layout-row inner-row row tw:mb-[40px]! tw:pr-[5%]! tw:pl-[5%]!">
                <Column>
                  <Carousel
                    className="site-gallery has-ccols ccols-2 has-ccols-spacing ccols-md-3 ccols-lg-4 design-e6ca499 site-carousel owl-carousel align-items-center site-ig-effect-4"
                    options={{
                      autoplayTimeout: 5000,
                      items: 4,
                      xl: 4,
                      lg: 4,
                      md: 3,
                      sm: 2,
                      xs: 2,
                      dots: true,
                      margin: 15,
                    }}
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
                  </Carousel>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}
