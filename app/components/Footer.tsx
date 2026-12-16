import { Column, ContainerRow, TextBlock } from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import { ContactForm } from "@/app/components/Interactions";

export function Footer() {
  return (
    <div className="footer-wrapper">
      <footer id="footer" className="footer footer-builder">
        <div className="site-block">
          <div className="container-fluid">
            <div className="section-row layout-row top-row overlay-dark fixed_background design-eb1613c section-row-has-fill site-inner-container design-f46b441">
              <ContainerRow>
                <Column className="col-md-4 design-6f3c216">
                  <div className="block-single_image block-content_element ui-align_center design-aa2546a logo-foot design-dece1ea">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          unoptimized
                          className="ui-single_image-img"
                          src="/media/2022/04/logo-hni-4224x1392-1-scaled-250x82.png"
                          width={250}
                          height={82}
                          alt="logo-hni-4224x1392"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="share-links design-4d22c62">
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
                  <div className="ui-empty_space tw:h-[32px]!">
                    <span className="ui-empty_space_inner" />
                  </div>
                </Column>
                <Column className="col-md-8">
                  <div className="section-row layout-row inner-row row">
                    <Column className="col-md-7">
                      <h2 className="ui-custom_heading ui-do_custom_heading design-18f5507 align-left text-capitalize tw:text-[15.1658px]! tw:text-white! tw:leading-[21px]! tw:font-semibold! tw:tracking-[-0.75829px]!">
                        Quick links
                      </h2>
                      <div className="ui-site-custommenu block-content_element navFooter">
                        <div className="widget widget_nav_menu">
                          <div className="menu-quick-links-footer-container">
                            <ul id="menu-quick-links-footer" className="menu">
                              <li
                                id="menu-item-23900"
                                className="menu-item menu-item-home current-menu-item page_item page-item-24198 current_page_item menu-item-23900"
                              >
                                <Link href="/" aria-current="page">
                                  Home
                                </Link>
                              </li>
                              <li id="menu-item-23668" className="menu-item menu-item-23668">
                                <Link href="/service/">Our Solutions</Link>
                              </li>
                              <li id="menu-item-21105" className="menu-item menu-item-21105">
                                <Link href="/about/">About HNI</Link>
                              </li>
                              <li id="menu-item-23669" className="menu-item menu-item-23669">
                                <Link href="/trainingprograms/">Training Programs</Link>
                              </li>
                              <li id="menu-item-21106" className="menu-item menu-item-21106">
                                <Link href="/get-in-touch/">Get in touch</Link>
                              </li>
                              <li id="menu-item-23670" className="menu-item menu-item-23670">
                                <Link href="/signatureprograms/">Signature Tracks</Link>
                              </li>
                              <li id="menu-item-23901" className="menu-item menu-item-23901">
                                <Link href="/join-us/">Join Us</Link>
                              </li>
                              <li id="menu-item-23672" className="menu-item menu-item-23672">
                                <Link href="/awards/">Awards</Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </Column>
                    <Column className="col-md-5">
                      <h2 className="ui-custom_heading ui-do_custom_heading design-47d7321 align-left text-capitalize tw:text-[15.1658px]! tw:text-white! tw:leading-[21px]! tw:font-semibold! tw:tracking-[-0.75829px]!">
                        Sign up for our Newsletter !
                      </h2>
                      <h2 className="ui-custom_heading ui-do_custom_heading mb-0 align-left tw:text-[13px]! tw:text-[#f5f5f5]! tw:leading-[20px]! tw:font-normal! tw:tracking-0!">
                        Get all the latest information About HNI
                      </h2>
                      <h2 className="ui-custom_heading ui-do_custom_heading mb-0 design-e1d1960 align-left tw:text-[11px]! tw:text-[#f5f5f5]! tw:leading-[20px]! tw:font-normal! tw:tracking-0!">
                        Sign up for newsletter today.
                      </h2>
                      <div className="design-f28f741 cs-footer-form mt-4 mt-lg-0">
                        <div className="contact-form no-js" lang="en-US" dir="ltr">
                          <div className="screen-reader-response">
                            <p role="status" aria-live="polite" aria-atomic="true" />
                            <ul></ul>
                          </div>
                          <ContactForm
                            method="post"
                            className="contact-form-form init"
                            aria-label="Contact form"
                          >
                            <div className="widget_wysija_cont widget_wysija">
                              <div className="wysija-paragraph">
                                <span className="contact-form-form-control-wrap">
                                  <input
                                    required
                                    size={40}
                                    maxLength={400}
                                    className="contact-form-form-control contact-form-email contact-form-validates-as-required contact-form-text contact-form-validates-as-email form-control wysija-input"
                                    aria-required="true"
                                    aria-invalid="false"
                                    aria-label="Email address"
                                    placeholder="Email address"
                                    defaultValue=""
                                    type="email"
                                    name="your-email"
                                  />
                                </span>
                              </div>
                              <div className="d-table-cell">
                                <input
                                  className="contact-form-form-control contact-form-submit has-spinner btn btn-modern wysija-submit"
                                  type="submit"
                                  value="Subscribe"
                                />
                              </div>
                            </div>
                            <div className="contact-form-response-output" aria-hidden="true" />
                          </ContactForm>
                        </div>
                      </div>
                    </Column>
                  </div>
                </Column>
              </ContainerRow>
            </div>
            <div className="section-row layout-row top-row overlay-dark fixed_background copyright design-d325b78 no-padding site-inner-container design-f46b441">
              <ContainerRow className="align-items-center">
                <Column className="col-md-12 design-d0a001d">
                  <TextBlock>
                    <p className="tw:text-[#eeeeee]! tw:text-[11px]! tw:text-center!">
                      © 2026 <strong>HNI</strong> | All Rights Reserved | Powered by{" "}
                      <Link href="https://imsolutionz.com/" target="_blank" rel="noopener" style={{ color: "#eeeeee" }}>
                        IM Solutions
                      </Link>
                    </p>
                  </TextBlock>
                </Column>
              </ContainerRow>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
