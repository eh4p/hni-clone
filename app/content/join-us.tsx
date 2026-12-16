import { Column, ContainerRow, TextBlock, SectionImage, InfoList, IconCard } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import { ContactForm } from "@/app/components/Interactions";
import Link from "next/link";
export function JoinUs() {
  return (
    <PageFrame article="post-8651 page type-page hentry" sidebar="category">
      <div className="sections">
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-hero spacing-6ed7bf9 section-row-has-fill section-row-o-equal-height section-row-flex site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-7 spacing-4d46119">
              <TextBlock className="spacing-dac3a74 design-31c9290">
                <p style={{ color: "#ffffff", fontSize: "14px" }}>
                  <Link href="/" style={{ color: "#ffffff" }}>
                    Home
                  </Link>{" "}
                   /  Join Us
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                Careers
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                Join HNI
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                Join a growing team where collaboration, continuous learning and professional development are part of
                everyday work.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <a
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                      href="#apply"
                      title="Apply Now"
                    >
                      Apply Now <i className="ui-btn3-icon fas fa-arrow-right"></i>
                    </a>
                  </div>
                </Column>
                <Column className="col-md-3-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-outline-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ borderColor: "#ffffff", color: "#ffffff" }}
                      href="https://wa.me/966551750906"
                      title="Talk on WhatsApp"
                      target="_blank"
                    >
                      Talk on WhatsApp <i className="ui-btn3-icon fas fa-arrow-right"></i>
                    </Link>
                  </div>
                </Column>
              </div>
            </Column>
            <Column className="col-md-5">
              <SectionImage
                className="spacing-b28e1d7 ksa-img-hero"
                src="/media/2026/12/ksa-join-us-hero.webp"
                alt="The HNI team collaborating in an open office, diverse and welcoming."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                Grow with HNI
              </p>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-split spacing-fc0df97 section-row-has-fill section-row-o-equal-height section-row-flex site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-6 spacing-454c27f">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                Why HNI
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd align-left type-71e982a">
                Grow Your Career While You Grow Others
              </h2>
              <TextBlock className="design-31c9290">
                <p>
                  At HNI we value people who bring new ideas, take on challenges and want to make an impact. You will
                  work with experienced L&amp;D professionals on programs for leading organizations in Saudi Arabia and
                  the region.
                </p>
                <p>
                  We offer competitive compensation, flexible work arrangements and real opportunities to develop your
                  skills and progress throughout your career.
                </p>
              </TextBlock>
              <InfoList
                className="site-info-list list-b91fef7 design-4c8a7e1"
                itemClass="site-info-list-item design-26e5de5"
                icon="site-info-icon fas fa-check-circle"
                items={[
                  "Work on programs for leading organizations",
                  "Learn from senior trainers and consultants",
                  "Flexible and collaborative culture",
                ]}
              />
            </Column>
            <Column className="col-md-6">
              <SectionImage
                className="spacing-662ab52 ksa-img-overview"
                src="/media/2026/12/Why-Sending-Employees-to-Training-Without-Changing-the-Organization.jpg-scaled-1.webp"
                alt="Why Sending Employees to Training Without Changing the Organization Rarely Works in Saudi Arabia"
                width={1024}
                height={576}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-cards spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Opportunities
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Ways to Work With Us
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Freelance Trainers &amp; Consultants" icon="fas fa-microphone" className="">
                    Join our expert network and deliver programs for clients across the Kingdom and the region.
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="Internships" icon="fas fa-lightbulb" className="">
                    Gain hands-on experience in learning and development, operations and marketing.
                  </IconCard>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <IconCard title="HNI New Gen Program" icon="fas fa-lightbulb" className="">
                    A development program for graduates and young talent starting their careers.
                  </IconCard>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-form spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-5 spacing-845f637">
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Apply
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd align-left type-71e982a">
                    Tell Us About Yourself
                  </h2>
                  <ul className="site-info-list list-57472a1 design-ab6b0bf">
                    <li className="site-info-list-item design-26e5de5">
                      <i className="site-info-icon fas fa-envelope"></i>
                      <div className="site-info-list-item-desc">
                        <small>Email</small>
                        <br />
                        <strong>
                          <Link href="mailto:cr@hni.com.sa">cr@hni.com.sa</Link>
                        </strong>
                      </div>
                    </li>
                  </ul>
                </Column>
                <Column className="col-md-7 spacing-76fb4f3">
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left type-86eeb46">
                    Application Form
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd align-left type-ebe169f">
                    Choose the opportunity you are interested in and upload your CV.
                  </p>
                  <TextBlock className="hni-formbox design-31c9290">
                    <div className="contact-form no-js">
                      <div className="screen-reader-response">
                        <p></p>
                        <ul></ul>
                      </div>
                      <ContactForm method="post" className="contact-form-form init" aria-label="Contact form">
                        <fieldset className="hidden-fields-container"></fieldset>
                        <div className="row g-2 custom-form-style-1 mb-2 mb-md-0">
                          <div className="form-group col-md-6 mb-2">
                            <label htmlFor="Name">Name</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-text contact-form-validates-as-required form-control"
                                placeholder="Please enter your name"
                                defaultValue=""
                                type="text"
                                id="Name"
                                name="Name"
                              />
                            </span>
                          </div>
                          <div className="form-group col-md-6 mb-2">
                            <label htmlFor="country">Your Country</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-text contact-form-validates-as-required"
                                defaultValue=""
                                type="text"
                                id="country"
                                name="country"
                              />
                            </span>
                          </div>
                          <div className="form-group col-md-6 mb-2">
                            <label htmlFor="Phone">Phone</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-tel contact-form-validates-as-required contact-form-text contact-form-validates-as-tel"
                                placeholder="+966 5X XXX XXXX"
                                defaultValue=""
                                type="tel"
                                id="Phone"
                                name="Phone"
                              />
                            </span>
                          </div>
                          <div className="form-group col-md-6 mb-2">
                            <label htmlFor="join-email">Email</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-email contact-form-validates-as-required contact-form-text contact-form-validates-as-email"
                                placeholder="Please enter your email"
                                defaultValue=""
                                type="email"
                                id="join-email"
                                name="Name"
                              />
                            </span>
                          </div>
                          <div className="form-group col-md-12 mb-2">
                            <label htmlFor="Sector">Sector</label>
                            <span className="contact-form-form-control-wrap">
                              <select
                                required
                                className="contact-form-form-control contact-form-select contact-form-validates-as-required"
                                id="Sector"
                                name="Sector"
                              >
                                <option value="">Select your sector</option>
                                <option value="Oil &amp; Gas">Oil &amp; Gas</option>
                                <option value="Manufacturing">Manufacturing</option>
                                <option value="Business">Business</option>
                                <option value="Technology">Technology</option>
                                <option value="Government">Government</option>
                                <option value="Education">Education</option>
                                <option value="Health care">Health care</option>
                                <option value="Financial Services">Financial Services</option>
                                <option value="Agriculture">Agriculture</option>
                                <option value="Construction">Construction</option>
                                <option value="Retail">Retail</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Transport">Transport</option>
                                <option value="Cyber Security">Cyber Security</option>
                                <option value="Banking">Banking</option>
                                <option value="Energy Industry">Energy Industry</option>
                                <option value="Logistics">Logistics</option>
                                <option value="Training">Training</option>
                                <option value="Consulting">Consulting</option>
                              </select>
                            </span>
                          </div>
                          <div className="form-group col-md-12 mb-5">
                            <label>
                              {" "}
                              Your Message (optional){" "}
                              <span className="contact-form-form-control-wrap">
                                <textarea
                                  cols={40}
                                  rows={10}
                                  maxLength={2000}
                                  className="contact-form-form-control contact-form-textarea"
                                  name="your-message"
                                ></textarea>
                              </span>
                            </label>
                          </div>
                          <div className="form-group col-md-12 mb-5">
                            <label htmlFor="your-file">Upload your CV Here</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                className="contact-form-form-control contact-form-file"
                                accept="image/*,.txt,application/pdf"
                                type="file"
                                id="your-file"
                                name="your-file"
                              />
                            </span>
                          </div>
                        </div>
                        <div className="row g-2">
                          <div className="form-group col-6 mb-0">
                            <input
                              className="contact-form-form-control contact-form-submit has-spinner btn w-100 font-weight-bold d-block"
                              type="submit"
                              value="Submit"
                            />
                          </div>
                        </div>
                        <div className="contact-form-response-output" aria-hidden="true"></div>
                      </ContactForm>
                    </div>
                  </TextBlock>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
      </div>
    </PageFrame>
  );
}
