import { Column, ContainerRow, TextBlock, SectionImage } from "@/app/components/Sections";
import { PageFrame } from "@/app/components/PageFrame";
import Image from "next/image";
import Link from "next/link";
export function Media() {
  return (
    <PageFrame article="post-8528 page type-page hentry" sidebar="category">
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
                   /  Media
                </p>
              </TextBlock>
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd align-left text-uppercase type-8267dd9">
                Media
              </div>
              <h1 className="ui-custom_heading ui-do_custom_heading spacing-dac3a74 design-43bb8bd align-left type-6da7de1">
                HNI in Action
              </h1>
              <p className="ui-custom_heading ui-do_custom_heading spacing-e64f589 design-43bb8bd align-left type-52e0880">
                Moments from our training programs, workshops, team building events and youth camps.
              </p>
              <div className="section-row layout-row inner-row row section-row-o-equal-height section-row-flex">
                <Column className="col-md-2-5">
                  <div className="ui-btn3-container ui-btn3-left ui-do_btn">
                    <Link
                      className="ui-general ui-btn3 ui-btn3-size-lg ui-btn3-shape-round ui-btn3-style-custom design-a896861 ui-btn3-icon-right btn"
                      style={{ backgroundColor: "#ffffff", color: "#91195A" }}
                      href="/get-in-touch/"
                      title="Plan Your Program"
                    >
                      Plan Your Program <i className="ui-btn3-icon fas fa-arrow-right"></i>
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
                src="/media/2026/12/ksa-media-hero.webp"
                alt="A lively training event with participants engaged in a group activity."
                width={1200}
                height={1000}
              />
              <p className="ui-custom_heading ui-do_custom_heading spacing-17b78ce design-43bb8bd type-7d8ac97">
                Photo gallery
              </p>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row-full-width ui-clearfix"></div>
        <div
          data-full-width="true"
          className="section-row layout-row top-row ksa-gallery spacing-fc0df97 section-row-has-fill site-inner-container design-f46b441"
        >
          <ContainerRow>
            <Column className="col-md-12">
              <div className="ui-custom_heading ui-do_custom_heading spacing-9b2fa14 design-43bb8bd text-uppercase type-4d73a09">
                Gallery
              </div>
              <h2 className="ui-custom_heading ui-do_custom_heading spacing-587259e design-43bb8bd type-44bea37">
                From Our Programs
              </h2>
              <div className="block-gallery block-content_element ui-clearfix">
                <div className="column-content">
                  <div className="block-gallery_slides block-image_grid">
                    <ul className="block-image_grid_ul">
                      <li className="isotope-item">
                        <Link href="/media/2025/06/Option-3-scaled-1-1024x576.jpg">
                          <Image
                            src="/media/2025/06/Option-3-scaled-1-360x270.jpg"
                            width="360"
                            height="270"
                            alt="Option-3-scaled"
                            title="Option-3-scaled"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/option-2-1-scaled-1-1024x683.jpg">
                          <Image
                            src="/media/2025/06/option-2-1-scaled-1-360x270.jpg"
                            width="360"
                            height="270"
                            alt="option-2-1-scaled"
                            title="option-2-1-scaled"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/coaching-1-1-1024x576.jpg">
                          <Image
                            src="/media/2025/06/coaching-1-1-360x270.jpg"
                            width="360"
                            height="270"
                            alt="coaching-1-1"
                            title="coaching-1-1"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/IMG_0205-1024x593.jpg">
                          <Image
                            src="/media/2025/06/IMG_0205-360x270.jpg"
                            width="360"
                            height="270"
                            alt="IMG_0205"
                            title="IMG_0205"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1678867340652-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1678867340652-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1678867340652"
                            title="1678867340652"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1678617887169-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1678617887169-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1678617887169"
                            title="1678617887169"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1678799319675-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1678799319675-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1678799319675"
                            title="1678799319675"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1678799320037-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1678799320037-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1678799320037"
                            title="1678799320037"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1678799321025-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1678799321025-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1678799321025"
                            title="1678799321025"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1678867340322-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1678867340322-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1678867340322"
                            title="1678867340322"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1678617887093-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1678617887093-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1678617887093"
                            title="1678617887093"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1677731289480-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1677731289480-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1677731289480"
                            title="1677731289480"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1676562486860-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1676562486860-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1676562486860"
                            title="1676562486860"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1676562459119-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1676562459119-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1676562459119"
                            title="1676562459119"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1676562374338-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1676562374338-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1676562374338"
                            title="1676562374338"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1676292314329-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1676292314329-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1676292314329"
                            title="1676292314329"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1675575075887-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1675575075887-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1675575075887"
                            title="1675575075887"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1675575077283-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1675575077283-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1675575077283"
                            title="1675575077283"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1675575077390-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1675575077390-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1675575077390"
                            title="1675575077390"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1675575077397-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1675575077397-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1675575077397"
                            title="1675575077397"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1675575078388-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1675575078388-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1675575078388"
                            title="1675575078388"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1676292313922-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1676292313922-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1676292313922"
                            title="1676292313922"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1674705916364-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1674705916364-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1674705916364"
                            title="1674705916364"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1669734291784-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1669734291784-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1669734291784"
                            title="1669734291784"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1668613757222-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1668613757222-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1668613757222"
                            title="1668613757222"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1668613756787-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1668613756787-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1668613756787"
                            title="1668613756787"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1668423916421-1024x685.jpg">
                          <Image
                            src="/media/2025/06/1668423916421-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1668423916421"
                            title="1668423916421"
                            unoptimized
                          />
                        </Link>
                      </li>
                      <li className="isotope-item">
                        <Link href="/media/2025/06/1668423916300-1024x683.jpg">
                          <Image
                            src="/media/2025/06/1668423916300-360x270.jpg"
                            width="360"
                            height="270"
                            alt="1668423916300"
                            title="1668423916300"
                            unoptimized
                          />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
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
                Create Moments Like These
              </h2>
              <p className="ui-custom_heading ui-do_custom_heading spacing-5c44ad0 design-43bb8bd align-left type-b026fff">
                Bring engaging, practical learning experiences to your teams.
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
