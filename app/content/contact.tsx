import { Column, ContainerRow, TextBlock, SectionImage, Accordion } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import { ContactForm } from "@/app/components/Interactions";
import Link from "next/link";
export function GetInTouch() {
  return (
    <PageFrame article="post-6574 page type-page hentry" sidebar="category">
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
                   /  Get in Touch
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                Contact Us
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                Contact HNI Saudi Arabia
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                Talk to our Riyadh team about training programs, HR consulting or a custom learning solution for your
                organization.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                      href="tel:+966551750906"
                      title="Call +966 55 175 0906"
                    >
                      Call +966 55 175 0906 <i className="ui-btn3-icon fas fa-arrow-right"></i>
                    </Link>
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
                src="/media/2026/12/ksa-get-in-touch-hero-1.webp"
                alt="An HNI consultant welcoming a client at the Riyadh office reception."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                Al Narjis, Riyadh
              </p>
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
                    Get in Touch
                  </div>
                  <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd align-left type-71e982a">
                    Let’s Talk About Your Team
                  </h2>
                  <ul className="site-info-list list-57472a1 design-ab6b0bf">
                    <li className="site-info-list-item design-26e5de5">
                      <i className="site-info-icon fas fa-phone-alt"></i>
                      <div className="site-info-list-item-desc">
                        <small>Phone</small>
                        <br />
                        <strong>
                          <Link href="tel:+966551750906">+966 55 175 0906</Link>
                        </strong>
                      </div>
                    </li>
                    <li className="site-info-list-item design-26e5de5">
                      <i className="site-info-icon fab fa-whatsapp"></i>
                      <div className="site-info-list-item-desc">
                        <small>WhatsApp</small>
                        <br />
                        <strong>
                          <Link href="https://wa.me/966551750906" target="_blank" rel="noopener">
                            +966 55 175 0906
                          </Link>
                        </strong>
                      </div>
                    </li>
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
                    <li className="site-info-list-item design-26e5de5">
                      <i className="site-info-icon fas fa-map-marker-alt"></i>
                      <div className="site-info-list-item-desc">
                        <small>Riyadh Office</small>
                        <br />
                        <strong>
                          <Link
                            href="https://www.google.com/maps/search/?api=1&amp;query=Abi%20Bakr%20Al%20Siddiq%20Rd%2C%20Al%20Narjis%2C%20Riyadh%2C%20Saudi%20Arabia"
                            target="_blank"
                            rel="noopener"
                          >
                            Office 1, Building No. 2698, Abi Bakr Al Siddiq Rd., Al Narjis District, Riyadh
                          </Link>
                        </strong>
                      </div>
                    </li>
                  </ul>
                </Column>
                <Column className="col-md-7 spacing-76fb4f3">
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-e65422d design-43bb8bd align-left type-86eeb46">
                    Send Us a Message
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd align-left type-ebe169f">
                    Fill in the form and our team will get back to you.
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
                            <label htmlFor="your-name">Name</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-text contact-form-validates-as-required form-control"
                                placeholder="Please enter your name"
                                defaultValue=""
                                type="text"
                                id="your-name"
                                name="your-name"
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
                            <label htmlFor="your-email">Business Email</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-email contact-form-validates-as-required contact-form-text contact-form-validates-as-email"
                                placeholder="Please enter your business email"
                                defaultValue=""
                                type="email"
                                id="your-email"
                                name="your-email"
                              />
                            </span>
                          </div>
                          <div className="form-group col-md-6 mb-2">
                            <label htmlFor="your-phone">Phone</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-tel contact-form-validates-as-required contact-form-text contact-form-validates-as-tel"
                                placeholder="+966 5X XXX XXXX"
                                defaultValue=""
                                type="tel"
                                id="your-phone"
                                name="your-phone"
                              />
                            </span>
                          </div>
                          <div className="form-group col-md-6 mb-2">
                            <label htmlFor="company-name">Company Name</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-text contact-form-validates-as-required"
                                placeholder="Please enter your Company Name"
                                defaultValue=""
                                type="text"
                                id="company-name"
                                name="company-name"
                              />
                            </span>
                          </div>
                          <div className="form-group col-md-6 mb-2">
                            <label htmlFor="position">Position</label>
                            <span className="contact-form-form-control-wrap">
                              <input
                                required
                                maxLength={400}
                                className="contact-form-form-control contact-form-text contact-form-validates-as-required"
                                placeholder="Please enter your Position"
                                defaultValue=""
                                type="text"
                                id="position"
                                name="position"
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
                                <option value="Other">Other</option>
                              </select>
                            </span>
                          </div>
                          <div className="form-group col-md-12 mb-5">
                            <label>
                              {" "}
                              Proposal Scope (optional){" "}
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
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-map spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Visit Us
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Our Riyadh Office
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-3f75f4a design-43bb8bd type-bcf9f24">
                Office 1, Building No. 2698, Abi Bakr Al Siddiq Rd., Al Narjis District, Riyadh, Saudi Arabia
              </p>
              <div className="block-gmaps_widget block-content_element">
                <div className="column-content">
                  <div className="block-map_wraper">
                    <iframe
                      src="https://maps.google.com/maps?q=Abi%20Bakr%20Al%20Siddiq%20Rd%2C%20Al%20Narjis%2C%20Riyadh%2C%20Saudi%20Arabia&amp;z=15&amp;output=embed"
                      width="100%"
                      height="420"
                      style={{ border: "0" }}
                      allowFullScreen
                      title="Location"
                    ></iframe>
                  </div>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-faq spacing-91d0a52 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-5 spacing-4d46119">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                FAQs
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd align-left type-71e982a">
                Frequently Asked Questions
              </h2>
              <TextBlock className="design-31c9290">
                <p>
                  Still have a question? <Link href="/get-in-touch/">Talk to our Riyadh team</Link>.
                </p>
              </TextBlock>
            </Column>
            <Column className="col-md-7">
              <Accordion
                panels={[
                  {
                    id: "ksa-82964200610603",
                    title: "Can you deliver training at our premises?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Yes. We deliver programs in-house at your premises in Riyadh, Jeddah, Dammam or anywhere in
                            the Kingdom, at a venue of your choice or live online.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82964200610604",
                    title: "Can I request a proposal for a custom program?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>
                            Yes. Tell us about your team, goals and timeline, and we will prepare a proposal tailored to
                            your organization.
                          </p>
                        </TextBlock>
                      </>
                    ),
                  },
                  {
                    id: "ksa-82964200610605",
                    title: "Do you offer programs in Arabic?",
                    content: (
                      <>
                        <TextBlock className="design-31c9290">
                          <p>Yes. Programs are delivered in Arabic, English or a bilingual format.</p>
                        </TextBlock>
                      </>
                    ),
                  },
                ]}
              />
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
      </div>
    </PageFrame>
  );
}
