import { Column, ContainerRow, TextBlock, SectionImage } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import Image from "next/image";
import Link from "next/link";
export function Awards() {
  return (
    <PageFrame article="post-20592 page type-page hentry" sidebar="category">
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
                   /  Awards
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                Awards
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                Awards and Recognition
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                Our work in learning, leadership and employee experience has been recognized by regional award programs.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                      href="/get-in-touch/"
                      title="Work With Us"
                    >
                      Work With Us <i className="ui-btn3-icon fas fa-arrow-right"></i>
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
                src="/media/2026/12/ksa-awards-hero-1.webp"
                alt="The HNI team celebrating an award on stage at a regional business event."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                Recognized across the region
              </p>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-awards spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Recognition
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Our Awards
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-4 spacing-aec7d2f">
                  <div className="block-single_image block-content_element ui-align_center spacing-c6e5fda design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="820"
                          height="1024"
                          src="/media/2026/10/Picture4.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          title="Picture4"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    World CSR Day
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-99e1f29">
                    CEO of the Year
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-ebe169f">
                    Recognition of leadership and social responsibility at HNI.
                  </p>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <div className="block-single_image block-content_element ui-align_center spacing-c6e5fda design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="820"
                          height="1024"
                          src="/media/2026/10/Picture5.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          title="Picture5"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    E-Business Awards
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-99e1f29">
                    Visionary of the Year 2025
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-ebe169f">
                    Honoring a forward-looking vision for learning and business growth.
                  </p>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <div className="block-single_image block-content_element ui-align_center spacing-c6e5fda design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="820"
                          height="1024"
                          src="/media/2026/10/Picture3.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          title="Picture3"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    ICT Awards
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-99e1f29">
                    Women in Tech Award
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-ebe169f">
                    Celebrating women’s leadership in technology and innovation.
                  </p>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <div className="block-single_image block-content_element ui-align_center spacing-c6e5fda design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="820"
                          height="1024"
                          src="/media/2026/10/Picture1.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          title="Picture1"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Employee Happiness Summit &amp; Awards
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-99e1f29">
                    Silver: Best Use of Technology to Drive Learning
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-ebe169f">
                    Recognizing how HNI uses technology to make learning more engaging.
                  </p>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <div className="block-single_image block-content_element ui-align_center spacing-c6e5fda design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="820"
                          height="1024"
                          src="/media/2026/10/Picture2.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          title="Picture2"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Employee Happiness Summit &amp; Awards
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-99e1f29">
                    Silver: Best Flexible Work Program
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-ebe169f">
                    Recognizing a flexible, people-first way of working.
                  </p>
                </Column>
                <Column className="col-md-4 spacing-aec7d2f">
                  <div className="block-single_image block-content_element ui-align_center spacing-c6e5fda design-ea06de1">
                    <div className="column-content">
                      <div className="ui-single_image-wrapper">
                        <Image
                          width="820"
                          height="1024"
                          src="/media/2026/10/Picture6.png"
                          className="ui-single_image-img attachment-full"
                          alt=""
                          title="Picture6"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Entrepreneur Middle East
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading spacing-a7d0da5 design-43bb8bd align-left type-99e1f29">
                    Human Development Leader of the Year
                  </h3>
                  <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-ebe169f">
                    Recognition for leadership in human capital development.
                  </p>
                </Column>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-cta spacing-3cb9dd0 section-row-has-fill section-row-o-equal-height section-row-flex site-inner-container design-f46b441"
        >
          <ContainerRow className="align-items-center">
            <Column className="col-md-8">
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-09a33c7 design-43bb8bd align-left type-479a186">
                Experience Award-Winning Training
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
                Bring HNI’s programs to your teams in Saudi Arabia.
              </p>
            </Column>
            <Column className="col-md-4">
              <div className="ui-btn3-container ui-btn3-right ui-do_btn">
                <Link
                  className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                  style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                  href="/get-in-touch/"
                  title="Get in Touch"
                >
                  Get in Touch <i className="ui-btn3-icon fas fa-arrow-right"></i>
                </Link>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
      </div>
    </PageFrame>
  );
}
