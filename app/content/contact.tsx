import { Column, ContainerRow, TextBlock } from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Reveal from "@/app/components/Reveal";
import { ContactForm } from "@/app/components/Interactions";
import { PageFrame } from "@/app/components/PageFrame";

type Field = { label: string; name: string; type: "text" | "email" | "tel"; placeholder?: string };
const sectors = [
  "Oil & Gas",
  "Manufacturing",
  "Business",
  "Technology",
  "Government",
  "Education",
  "Health care",
  "Financial Services",
  "Agriculture",
  "Construction",
  "Retail",
  "Marketing",
  "Transport",
  "Cyber Security",
  "Banking",
  "Energy Industry",
  "Logistics",
  "Training",
  "Consulting",
];
const enquiryFields: Field[] = [
  { label: "Name", name: "your-name", type: "text", placeholder: "Please enter your name" },
  { label: "Your Country", name: "country", type: "text" },
  { label: "Business Email", name: "your-email", type: "email", placeholder: "Please enter your business email" },
  { label: "Phone", name: "your-phone", type: "tel", placeholder: "(+022) 123 456 789" },
  { label: "Company Name", name: "company-name", type: "text", placeholder: "Please enter your Company Name" },
  { label: "Position", name: "position", type: "text", placeholder: "Please enter your Position" },
];
const careerFields: Field[] = [
  { label: "Name", name: "Name", type: "text", placeholder: "Please enter your name" },
  { label: "Your Country", name: "country", type: "text" },
  { label: "Phone", name: "Phone", type: "tel", placeholder: "(+022) 123 456 789" },
  { label: "Email", name: "Name", type: "email", placeholder: "Please enter your email" },
];
function InquiryForm({ id, careers = false }: { id: string; careers?: boolean }) {
  const fields = careers ? careerFields : enquiryFields;
  return (
    <div className="section-row layout-row inner-row row tw:pt-[30px]! tw:pb-[30px]!">
      <Column>
        <div className="contact-form no-js" lang="en-US" dir="ltr">
          <div className="screen-reader-response">
            <p role="status" aria-live="polite" aria-atomic="true" />
            <ul></ul>
          </div>
          <ContactForm
            method="post"
            encType={careers ? "multipart/form-data" : undefined}
            className="contact-form-form init"
            aria-label="Contact form"
            noValidate
          >
            <div className="row g-2 custom-form-style-1 mb-2 mb-md-0">
              {fields.map(({ name, label, placeholder, type }) => {
                const fieldId = id + "-" + type + "-" + name;
                const classes =
                  type === "text"
                    ? "contact-form-text contact-form-validates-as-required"
                    : `contact-form-${type} contact-form-validates-as-required contact-form-text contact-form-validates-as-${type}`;
                return (
                  <div className="form-group col-md-6 mb-2" key={fieldId}>
                    <label htmlFor={fieldId}>{label}</label>
                    <span className="contact-form-form-control-wrap">
                      <input
                        id={fieldId}
                        size={40}
                        maxLength={400}
                        className={`contact-form-form-control ${classes}${label === "Name" ? " form-control" : ""}`}
                        aria-required="true"
                        aria-invalid="false"
                        placeholder={placeholder}
                        type={type}
                        name={name}
                      />
                    </span>
                  </div>
                );
              })}
              <div className="form-group col-md-12 mb-2">
                <label htmlFor={id + "-sector"}>Sector</label>
                <span className="contact-form-form-control-wrap">
                  <select
                    id={id + "-sector"}
                    className="contact-form-form-control contact-form-select contact-form-validates-as-required"
                    aria-required="true"
                    aria-invalid="false"
                    name="Sector"
                  >
                    {sectors.map((sector) => (
                      <option key={sector} value={sector}>
                        {sector}
                      </option>
                    ))}
                    {!careers && <option value="Other">Other</option>}
                  </select>
                </span>
              </div>
              <div className="form-group col-md-12 mb-5">
                <label>
                  {" "}
                  {careers ? "Your Message" : "Proposal Scope"} (optional){" "}
                  <span className="contact-form-form-control-wrap">
                    <textarea
                      cols={40}
                      rows={10}
                      maxLength={2000}
                      className="contact-form-form-control contact-form-textarea"
                      aria-invalid="false"
                      name="your-message"
                    ></textarea>
                  </span>
                </label>
              </div>
              {careers && (
                <div className="form-group col-md-12 mb-5">
                  <label htmlFor={id + "-file"}> Upload your CV Here</label>
                  <span className="contact-form-form-control-wrap">
                    <input
                      id={id + "-file"}
                      size={40}
                      className="contact-form-form-control contact-form-file"
                      accept="image/*,.txt,application/pdf"
                      aria-invalid="false"
                      type="file"
                      name="your-file"
                    />
                  </span>
                </div>
              )}
            </div>
            <div className="row g-2">
              <div className="form-group col-6 mb-0">
                <input
                  className={`contact-form-form-control contact-form-submit has-spinner btn w-100 font-weight-bold d-block${careers ? "" : " go-thankyou"}`}
                  type="submit"
                  value="Submit"
                />
              </div>
            </div>
            <div className="contact-form-response-output" aria-hidden="true" />
          </ContactForm>
        </div>
      </Column>
    </div>
  );
}

export function Contact() {
  return (
    <PageFrame title="Get in touch" article="post-6574 page type-page hentry">
      <div className="sections">
        <div className="section-row layout-row top-row tw:pt-[80px]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="tabs">
                <ul role="tablist" className="nav nav-tabs nav-justified">
                  <li role="presentation" className="nav-item active">
                    <Link
                      prefetch={false}
                      role="tab"
                      href="#tab-1419265190-1-66"
                      id="tab-1419265190-1-66-title"
                      className="nav-link"
                      data-bs-toggle="tab"
                    >
                      <i className="fas fa-user-tie" />
                      Clients
                    </Link>
                  </li>
                  <li role="presentation" className="nav-item">
                    <Link
                      prefetch={false}
                      role="tab"
                      href="#tab-1419265190-2-39"
                      id="tab-1419265190-2-39-title"
                      className="nav-link"
                      data-bs-toggle="tab"
                    >
                      <i className="fas fa-user-graduate" />
                      Consultants &amp; Trainers
                    </Link>
                  </li>
                </ul>
                <div className="tab-content">
                  <div role="tabpanel" id="tab-1419265190-1-66" className="tab-pane active show fade">
                    <InquiryForm id="tab-1419265190-1-66" />
                  </div>
                  <div role="tabpanel" id="tab-1419265190-2-39" className="tab-pane fade">
                    <InquiryForm id="tab-1419265190-2-39" />
                  </div>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}

export function JoinUs() {
  return (
    <PageFrame title="Join Us" article="post-8651 page type-page hentry">
      <div className="sections">
        <div className="section-row layout-row top-row tw:pt-[90px]! tw:pb-[40px]! site-inner-container design-f46b441">
          <ContainerRow className="align-items-center">
            <Column className="col-md-6">
              <Reveal as="div" className="section-row layout-row inner-row row" data-appear-animation="fadeInUp">
                <Column>
                  <Reveal
                    as="div"
                    className="site-u-heading design-ddd1d2b design-3ab3ada"
                    data-appear-animation="fadeInUp"
                    data-appear-animation-delay="400"
                  >
                    <div className="site-u-main-heading">
                      <h2 className="tw:[color:var(--site-primary-color)]! tw:mb-[24px]!">Join our team</h2>
                    </div>
                  </Reveal>
                  <div className="site-separator">
                    <Reveal
                      as="div"
                      data-appear-animation="fadeInUp"
                      className="divider tw:mt-[5px]! tw:mb-[5px]! block-content_element align_left divider-icon-sm divider-left divider-solid divider0a28444df402ecd82ee1a62d08b8d9a3 tw:bg-[#939393]! tw:h-[1px]! tw:w-[100%]!"
                    >
                      <i className="far fa-circle" />
                    </Reveal>
                  </div>
                </Column>
              </Reveal>
              <TextBlock>
                <p className="isSelectedEnd">
                  Join a growing team where collaboration, continuous learning, and professional development are part of
                  everyday work. At HNI, we value people who bring new ideas, take on challenges, and are looking for
                  opportunities to grow and make an impact.
                </p>
                <p className="isSelectedEnd">
                  We offer competitive compensation, flexible work arrangements, and opportunities to develop your
                  skills and progress throughout your career.
                </p>
                <p>
                  <strong>Explore our opportunities and take the next step with HNI.</strong>
                </p>
              </TextBlock>
            </Column>
            <Reveal
              as="div"
              className="column col-md-6"
              data-appear-animation="fadeIn"
              data-appear-animation-delay="300"
              data-appear-animation-duration="500"
            >
              <div className="column-content column-inner">
                <div className="block-single_image block-content_element ui-align_left">
                  <div className="column-content">
                    <div className="ui-single_image-wrapper">
                      <Image
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width={2528}
                        height={1696}
                        src="/media/2026/11/1-7.jpg.jpeg"
                        className="ui-single_image-img attachment-full"
                        alt=""
                        sizes="(max-width: 2528px) 100vw, 2528px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </ContainerRow>
        </div>
        <div className="section-row layout-row top-row tw:pt-[40px]! tw:bg-[#f7f8f8]! section-row-has-fill site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="tabs tabs4928e46bc89899e452c7e2f5f757d5d1">
                <ul role="tablist" className="nav nav-tabs nav-justified">
                  <li role="presentation" className="nav-item active">
                    <Link
                      prefetch={false}
                      role="tab"
                      href="#tab-1419265190-2-39"
                      id="tab-1419265190-2-39-title"
                      className="nav-link"
                      data-bs-toggle="tab"
                    >
                      Freelance
                    </Link>
                  </li>
                  <li role="presentation" className="nav-item">
                    <Link
                      prefetch={false}
                      role="tab"
                      href="#tab-1750933655701-2-4"
                      id="tab-1750933655701-2-4-title"
                      className="nav-link"
                      data-bs-toggle="tab"
                    >
                      Internships
                    </Link>
                  </li>
                  <li role="presentation" className="nav-item">
                    <Link
                      prefetch={false}
                      role="tab"
                      href="#tab-1750933657137-3-7"
                      id="tab-1750933657137-3-7-title"
                      className="nav-link"
                      data-bs-toggle="tab"
                    >
                      HNI New Gen Program
                    </Link>
                  </li>
                </ul>
                <div className="tab-content">
                  <div role="tabpanel" id="tab-1419265190-2-39" className="tab-pane active show fade">
                    <Reveal
                      as="div"
                      className="section-row layout-row inner-row row tw:mt-[30px]! tw:mb-[12px]!"
                      data-appear-animation="fadeInUp"
                    >
                      <Column>
                        <Reveal
                          as="div"
                          className="site-u-heading design-addb555 design-39713dd"
                          data-appear-animation="fadeInUp"
                          data-appear-animation-delay="400"
                        >
                          <div className="site-u-main-heading">
                            <h2 className="tw:[color:var(--site-primary-color)]! tw:mb-[24px]!">Fill the Form</h2>
                          </div>
                        </Reveal>
                        <div className="site-separator">
                          <Reveal
                            as="div"
                            data-appear-animation="fadeInUp"
                            className="divider tw:mt-[5px]! tw:mb-[5px]! block-content_element align_center divider-icon-sm divider-solid dividerc96c5e496a3e8c49470430260f7e5ada tw:bg-[#c9c9c9]! tw:h-[1px]! tw:w-[100%]!"
                          >
                            <i className="far fa-circle" />
                          </Reveal>
                        </div>
                      </Column>
                    </Reveal>
                    <InquiryForm id="tab-1419265190-2-39" careers />
                  </div>
                  <div role="tabpanel" id="tab-1750933655701-2-4" className="tab-pane fade">
                    <Reveal
                      as="div"
                      className="section-row layout-row inner-row row tw:mt-[30px]! tw:mb-[12px]!"
                      data-appear-animation="fadeInUp"
                    >
                      <Column>
                        <Reveal
                          as="div"
                          className="site-u-heading design-addb555 design-39713dd"
                          data-appear-animation="fadeInUp"
                          data-appear-animation-delay="400"
                        >
                          <div className="site-u-main-heading">
                            <h2 className="tw:[color:var(--site-primary-color)]! tw:mb-[24px]!">Fill the Form</h2>
                          </div>
                        </Reveal>
                        <div className="site-separator">
                          <Reveal
                            as="div"
                            data-appear-animation="fadeInUp"
                            className="divider tw:mt-[5px]! tw:mb-[5px]! block-content_element align_center divider-icon-sm divider-solid dividerc96c5e496a3e8c49470430260f7e5ada tw:bg-[#c9c9c9]! tw:h-[1px]! tw:w-[100%]!"
                          >
                            <i className="far fa-circle" />
                          </Reveal>
                        </div>
                      </Column>
                    </Reveal>
                    <InquiryForm id="tab-1750933655701-2-4" careers />
                  </div>
                  <div role="tabpanel" id="tab-1750933657137-3-7" className="tab-pane fade">
                    <Reveal
                      as="div"
                      className="section-row layout-row inner-row row tw:mt-[30px]! tw:mb-[12px]!"
                      data-appear-animation="fadeInUp"
                    >
                      <Column>
                        <Reveal
                          as="div"
                          className="site-u-heading design-addb555 design-39713dd"
                          data-appear-animation="fadeInUp"
                          data-appear-animation-delay="400"
                        >
                          <div className="site-u-main-heading">
                            <h2 className="tw:[color:var(--site-primary-color)]! tw:mb-[24px]!">Fill the Form</h2>
                          </div>
                        </Reveal>
                        <div className="site-separator">
                          <Reveal
                            as="div"
                            data-appear-animation="fadeInUp"
                            className="divider tw:mt-[5px]! tw:mb-[5px]! block-content_element align_center divider-icon-sm divider-solid dividerc96c5e496a3e8c49470430260f7e5ada tw:bg-[#c9c9c9]! tw:h-[1px]! tw:w-[100%]!"
                          >
                            <i className="far fa-circle" />
                          </Reveal>
                        </div>
                      </Column>
                    </Reveal>
                    <InquiryForm id="tab-1750933657137-3-7" careers />
                  </div>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}

export function ThankYou() {
  return (
    <PageFrame title="Thank You" article="post-24548 page type-page hentry">
      <div className="sections">
        <div className="section-row layout-row row top-row design-f46b441">
          <Column>
            <div className="block-raw_code block-raw_html block-content_element">
              <div className="column-content">
                <section className="hni-ty">
                  <div className="hni-ty__card">
                    <div className="hni-ty__icon" aria-hidden="true">
                      <span className="hni-ty__dot" />
                      <span className="hni-ty__dot" />
                      <span className="hni-ty__dot" />
                      <span className="hni-ty__dot" />
                      <span className="hni-ty__dot" />
                      <span className="hni-ty__dot" />
                      <span className="hni-ty__dot" />
                      <span className="hni-ty__dot" />
                      <div className="hni-ty__circle">
                        <svg viewBox="0 0 52 52">
                          <path d="M14 27 l8 8 l16 -18"></path>
                        </svg>
                      </div>
                    </div>
                    <span className="hni-ty__eyebrow">Message received</span>
                    <h1>Thank You!</h1>
                    <p className="hni-ty__lead">
                      {" "}
                      We've received your request and truly appreciate you reaching out to HNI. One of our learning
                      consultants will get back to you shortly.{" "}
                    </p>
                    <div className="hni-ty__btns">
                      <Link className="hni-ty__btn hni-ty__btn--main" href="/">
                        Back to Home
                      </Link>
                      <Link className="hni-ty__btn hni-ty__btn--ghost" href="/trainingprograms/">
                        Explore Training Programs
                      </Link>
                    </div>
                    <div className="hni-ty__social">
                      <span>Follow us for the latest from HNI</span>
                      <div className="share-links">
                        <Link
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="share-youtube"
                          href="https://www.youtube.com/@HNI-Learning"
                          aria-label="Youtube"
                        ></Link>
                        <Link
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="share-instagram"
                          href="https://www.instagram.com/human_network_international/"
                          aria-label="Instagram"
                        ></Link>
                        <Link
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="share-linkedin"
                          href="http://www.linkedin.com/company/hni-training-&amp;-coaching"
                          aria-label="LinkedIn"
                        ></Link>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </Column>
        </div>
      </div>
    </PageFrame>
  );
}
