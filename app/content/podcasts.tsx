import { Column, ContainerRow, TextBlock, SectionImage } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import Image from "next/image";
import Link from "next/link";
export function Podcasts() {
  return (
    <PageFrame article="post-20287 page type-page hentry" sidebar="category">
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
                   /  Podcasts
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                Podcasts
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                The HNI Podcast
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                Conversations with leaders and L&amp;D experts on leadership, learning, culture and the future of work.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                      href="https://www.youtube.com/watch?v=DkCNH6_hyW4"
                      title="Watch Episode 1"
                    >
                      Watch Episode 1 <i className="ui-btn3-icon fas fa-arrow-right"></i>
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
                src="/media/2026/12/ksa-podcasts-hero-1.webp"
                alt="A podcast studio with two hosts in conversation, microphones and soft magenta lighting."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                11 episodes
              </p>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-videos spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Episodes
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                Watch the Episodes
              </h2>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=DkCNH6_hyW4"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault-1.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (1)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 1
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=DkCNH6_hyW4" title="Nicholas Ashkar">
                      Nicholas Ashkar
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=GELAsfhmgE8"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault-2.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (2)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 2
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=GELAsfhmgE8" title="Hanan Nagi">
                      Hanan Nagi
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=dfWJReoFBIw"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault-3.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (3)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 3
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=dfWJReoFBIw" title="Moe Ash">
                      Moe Ash
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=zvZPlAj8CL0"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault-4.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (4)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 4
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=zvZPlAj8CL0" title="Béatrice Frank-Fahle">
                      Béatrice Frank-Fahle
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=IfVabramEFg"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault-5.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (5)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 5
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=IfVabramEFg" title="Waleed Farid">
                      Waleed Farid
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=ap5lcNC5ImQ"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault-6.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (6)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 6
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=ap5lcNC5ImQ" title="Marisa Kamall">
                      Marisa Kamall
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=lreDMaRQ7vU"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault-7.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (7)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 7
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=lreDMaRQ7vU" title="Paul Michael Gledhill">
                      Paul Michael Gledhill
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=XLgf7R_Heek"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault-8.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (8)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 8
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=XLgf7R_Heek" title="Amina Khalifa">
                      Amina Khalifa
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=HopOLk8v_ts"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="480"
                            height="267"
                            src="/media/2026/04/hqdefault-1.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="hqdefault"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 9
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=HopOLk8v_ts" title="Briar Jacques">
                      Briar Jacques
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=6tItMTsgEfk"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/04/maxresdefault.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 10
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=6tItMTsgEfk" title="Yasmine Al Zaben">
                      Yasmine Al Zaben
                    </Link>
                  </h3>
                </Column>
                <Column className="col-md-4 spacing-c6ff37a">
                  <div className="block-single_image block-content_element ui-align_center spacing-988b432 design-ea06de1">
                    <div className="column-content">
                      <Link
                        href="https://www.youtube.com/watch?v=LVVMsfDK84M"
                        target="_blank"
                        aria-label="Zoom the image"
                      >
                        <div className="ui-single_image-wrapper">
                          <Image
                            width="1280"
                            height="720"
                            src="/media/2026/10/maxresdefault-9.jpg"
                            className="ui-single_image-img attachment-full"
                            alt=""
                            title="maxresdefault (9)"
                            unoptimized
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                  <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-de024e0">
                    Episode 11
                  </div>
                  <h3 className="ui-custom_heading ui-do_custom_heading design-43bb8bd align-left type-cd22060">
                    <Link href="https://www.youtube.com/watch?v=LVVMsfDK84M" title="Shady Willam &amp; Peter Aziz">
                      Shady Willam &amp; Peter Aziz
                    </Link>
                  </h3>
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
                Bring These Ideas to Your Team
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
                Turn insights from our conversations into practical programs for your people.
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
