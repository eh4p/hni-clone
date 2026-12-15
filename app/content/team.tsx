import { Column, ContainerRow, TextBlock } from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Carousel from "@/app/components/Carousel";
import { PageFrame } from "@/app/components/PageFrame";

export function Member() {
  return (
    <PageFrame
      title="Member"
      current={
        <li>
          <span>Member</span>
        </li>
      }
      sidebar="category"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row design-8b8475c site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid archive-posts-infinite design-712d927 site-membersk2fr">
                <div className="posts-wrap members-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <div className="site-tb-item member post-10527 type-member has-post-thumbnail hentry member_cat-advisors">
                    <div className="site-section position-relative overlay-dark design-70d7a32">
                      <div
                        className="site-tb-featured-image tb-image-type-default design-e10aac0"
                        data-title="Andrew Mayo"
                      >
                        <Link aria-label="post featured image" href="/member/andrew-mayo/" className="img-thumbnail">
                          <Image
                            loading="eager"
                            width={2560}
                            height={2361}
                            src="/media/2025/07/88.jpg"
                            className="img-responsive"
                            alt="Andrew Mayo"
                            decoding="async"
                            fetchPriority="high"
                            sizes="(max-width: 2560px) 100vw, 2560px"
                          />
                        </Link>
                        <div className="tb-hover-content hover-start-contenttranslatebottom with-link">
                          <Link aria-label="post content" href="/member/andrew-mayo/" className="site-tb-link"></Link>
                          <div className="site-heading member-excerpt design-1739091" />
                          <div className="site-section text-center design-32ce411">
                            <span
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-da54cac"
                              aria-disabled="true"
                            >
                              <i className="fab fa-instagram" />
                              <span />
                            </span>
                            <span
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-f0f7dc7"
                              aria-disabled="true"
                            >
                              <i className="fab fa-twitter" />
                              <span />
                            </span>
                            <span
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-0f4e46f"
                              aria-disabled="true"
                            >
                              <i className="fab fa-facebook-f" />
                              <span />
                            </span>
                          </div>
                        </div>
                      </div>
                      <h2 className="site-heading design-78a2b6c mx-auto post-title">
                        <Link aria-label="Post Title" href="/member/andrew-mayo/">
                          Andrew Mayo
                        </Link>
                      </h2>
                      <span className="site-tb-meta tb-meta-member_cat design-a1d1755 mx-auto">
                        <Link href="/member_cat/advisors/" rel="tag">
                          Advisors
                        </Link>
                      </span>
                    </div>
                  </div>
                  <div className="site-tb-item member post-2517 type-member has-post-thumbnail hentry member_cat-ceo">
                    <div className="site-section position-relative overlay-dark design-70d7a32">
                      <div
                        className="site-tb-featured-image tb-image-type-default design-e10aac0"
                        data-title="HANAN NAGI"
                      >
                        <Link aria-label="post featured image" href="/member/hanan-nagi/" className="img-thumbnail">
                          <Image
                            width={2560}
                            height={2361}
                            src="/media/2022/04/1121.jpg"
                            className="img-responsive"
                            alt="HANAN NAGI"
                            decoding="async"
                            sizes="(max-width: 2560px) 100vw, 2560px"
                          />
                        </Link>
                        <div className="tb-hover-content hover-start-contenttranslatebottom with-link">
                          <Link aria-label="post content" href="/member/hanan-nagi/" className="site-tb-link"></Link>
                          <div className="site-heading member-excerpt design-1739091">
                            CEO of HNI, is a renowned expert in the human resources and learning and development field
                            with over 20 years of experience. She rose through the ranks, holding various positions in
                            managing training functions before founding her company.rt.
                          </div>
                          <div className="site-section text-center design-32ce411">
                            <Link
                              prefetch={false}
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-da54cac"
                              href="#"
                            >
                              <i className="fab fa-instagram" />
                              <span />
                            </Link>
                            <Link
                              prefetch={false}
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-f0f7dc7"
                              href="#"
                            >
                              <i className="fab fa-twitter" />
                              <span />
                            </Link>
                            <Link
                              prefetch={false}
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-0f4e46f"
                              href="#"
                            >
                              <i className="fab fa-facebook-f" />
                              <span />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <h2 className="site-heading design-78a2b6c mx-auto post-title">
                        <Link aria-label="Post Title" href="/member/hanan-nagi/">
                          HANAN NAGI
                        </Link>
                      </h2>
                      <span className="site-tb-meta tb-meta-member_cat design-a1d1755 mx-auto">
                        <Link href="/member_cat/ceo/" rel="tag">
                          CEO
                        </Link>
                      </span>
                    </div>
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

export function MemberAndrewMayo() {
  return (
    <PageFrame
      title="Andrew Mayo"
      breadcrumbs={
        <>
          <li>
            <Link href="/member/">
              <span>Member</span>
            </Link>
            <i className="delimiter" />
          </li>
          <li>
            <Link href="/member_cat/advisors/">
              <span>Advisors</span>
            </Link>
            <i className="delimiter" />
          </li>
        </>
      }
      sidebar="category"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row design-865039e site-inner-container design-f46b441">
          <ContainerRow>
            <div className="order-md-last m-b-lg column col-md-5">
              <div className="column-content column-inner">
                <div className="block-image design-f9cf86b">
                  <div className="post-image single">
                    <Carousel
                      className="post-slideshow site-carousel owl-carousel has-ccols ccols-1 nav-inside nav-inside-center nav-style-2 show-nav-hover"
                      options={{}}
                    >
                      <div>
                        <div className="img-thumbnail">
                          <Image
                            loading="eager"
                            width={2560}
                            height={2361}
                            src="/media/2025/07/88.jpg"
                            className="img-responsive"
                            alt="Andrew Mayo"
                            decoding="async"
                            fetchPriority="high"
                            sizes="(max-width: 2560px) 100vw, 2560px"
                          />
                          <span className="zoom" data-src="/media/2025/07/88.jpg" data-title="">
                            <i className="fas fa-search" />
                          </span>
                        </div>
                      </div>
                    </Carousel>
                  </div>
                </div>
              </div>
            </div>
            <Column className="col-md-7">
              <h2 className="ui-custom_heading ui-do_custom_heading mb-0 align-left tw:leading-[1.5]! tw:[font-weight:900]!">
                Member - Andrew Mayo
              </h2>
              <div className="ui-custom_heading ui-do_custom_heading align-left text-uppercase tw:text-[14px]! tw:[color:var(--site-primary-color)]! tw:leading-[26px]! tw:font-bold!" />
              <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 align-left">
                <span className="tw:text-[#993366]!">
                  <strong>Board Advisor</strong>
                </span>
                has many years of experience in developing people and organizations, both as a Leader of Learning in an
                international company and through twenty years of consultancy. He is the author of several books,
                including “Creating a Learning and Development Strategy”, “The Power of Learning,” and “Understanding HR
                Return on Investment”. For the last 23 years, he has been a part-time Professor of Human Capital
                Management at Middlesex University, UK. Not an academic by background, his previous experience was all
                in international companies, and he was originally trained as a chemical engineer. He spent 15 years as a
                part-time Programme Director for in-company leadership programmes at London Business School, and has
                worked extensively in the Middle East, particularly Saudi Arabia. More recently, Andrew has held
                Chairperson positions in charities and educational Trusts. He is a Chartered Member of the Institute of
                Personnel and Development and also has an accounting qualification. A passionate advocate of the power
                of learning, Andrew combines this with an equal interest in being able to show how it increases the
                effectiveness of organisations and furthers their mission and goals.
              </div>
              <div className="site-separator">
                <hr className="separator-line design-36d5bf1 block-content_element align_center tw:[background-image:linear-gradient(to_right,_transparent,_rgba(0,0,0,0.02),_transparent)]! tw:h-[1px]! tw:w-[100%]!" />
              </div>
              <div className="section-row layout-row inner-row row align-items-center">
                <div className="mb-4 column col-md-6">
                  <div className="column-content column-inner">
                    <div className="ui-btn3-container mb-0 ui-btn3-inline ui-do_btn">
                      <Link
                        className="ui-btn3 ui-btn3-shape-default btn btn-md btn-dark tw:text-[12px]! tw:font-semibold! tw:[padding:12px_24px]!"
                        href="/contact/"
                      >
                        GET IN TOUCH
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="text-md-end text-start mb-4 column col-md-6">
                  <div className="column-content column-inner">
                    <h6 className="ui-custom_heading ui-do_custom_heading d-inline-block m-r-md mb-0 align-left tw:text-[11.2px]! tw:font-bold!">
                      FOLLOW ME
                    </h6>
                    <Link prefetch={false} href="#">
                      <div className="site-just-icon-wrapper site-icon circle m-r-xs tw:text-white! tw:[background:#3b5998]! tw:text-[14px]!">
                        <i className="fab fa-facebook-f" />
                      </div>
                    </Link>
                    <Link prefetch={false} href="#">
                      <div className="site-just-icon-wrapper site-icon circle m-r-xs tw:text-white! tw:[background:#1da1f2]! tw:text-[14px]!">
                        <i className="fab fa-twitter" />
                      </div>
                    </Link>
                    <Link prefetch={false} href="#">
                      <div className="site-just-icon-wrapper site-icon circle tw:text-white! tw:[background:#262626]! tw:text-[14px]!">
                        <i className="fab fa-instagram" />
                      </div>
                    </Link>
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

export function MemberHananNagi() {
  return (
    <PageFrame
      title="HANAN NAGI"
      breadcrumbs={
        <>
          <li>
            <Link href="/member/">
              <span>Member</span>
            </Link>
            <i className="delimiter" />
          </li>
          <li>
            <Link href="/member_cat/ceo/">
              <span>CEO</span>
            </Link>
            <i className="delimiter" />
          </li>
        </>
      }
      sidebar="category"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row design-865039e site-inner-container design-f46b441">
          <ContainerRow>
            <div className="order-md-last m-b-lg column col-md-5">
              <div className="column-content column-inner">
                <div className="block-image design-f9cf86b">
                  <div className="post-image single">
                    <Carousel
                      className="post-slideshow site-carousel owl-carousel has-ccols ccols-1 nav-inside nav-inside-center nav-style-2 show-nav-hover"
                      options={{}}
                    >
                      <div>
                        <div className="img-thumbnail">
                          <Image
                            loading="eager"
                            width={2560}
                            height={2361}
                            src="/media/2022/04/1121.jpg"
                            className="img-responsive"
                            alt="HANAN NAGI"
                            decoding="async"
                            fetchPriority="high"
                            sizes="(max-width: 2560px) 100vw, 2560px"
                          />
                          <span className="zoom" data-src="/media/2022/04/1121.jpg" data-title="">
                            <i className="fas fa-search" />
                          </span>
                        </div>
                      </div>
                    </Carousel>
                  </div>
                </div>
              </div>
            </div>
            <Column className="col-md-7">
              <h2 className="ui-custom_heading ui-do_custom_heading mb-0 align-left tw:leading-[1.5]! tw:[font-weight:900]!">
                Member - HANAN NAGI
              </h2>
              <div className="ui-custom_heading ui-do_custom_heading align-left text-uppercase tw:text-[14px]! tw:[color:var(--site-primary-color)]! tw:leading-[26px]! tw:font-bold!">
                CEO
              </div>
              <div className="ui-custom_heading ui-do_custom_heading design-3d72ed8 align-left">
                <div className="section-row layout-row row top-row design-f46b441">
                  <Column>
                    <TextBlock>
                      <p>
                        CEO of HNI, is a renowned expert in the human resources and learning and development field with
                        over 20 years of experience. She rose through the ranks, holding various positions in managing
                        training functions before founding her company.
                      </p>
                      <p>
                        Hanan is a lifelong learner and advocate of continuous growth, with a focus on delivering unique
                        and gamified learning experiences through her passionate and committed team of professionals.
                      </p>
                      <p>
                        For the past 13 years, Hanan has been leading the charge in revolutionizing the HR and L&amp;D
                        industry and is known for her writing in popular publications and appearances on TV as an
                        L&amp;D expert. Her exceptional work has earned her recognition, including the Dubai Government
                        Excellence Award.
                      </p>
                    </TextBlock>
                  </Column>
                </div>
              </div>
              <div className="site-separator">
                <hr className="separator-line design-36d5bf1 block-content_element align_center tw:[background-image:linear-gradient(to_right,_transparent,_rgba(0,0,0,0.02),_transparent)]! tw:h-[1px]! tw:w-[100%]!" />
              </div>
              <div className="section-row layout-row inner-row row align-items-center">
                <div className="mb-4 column col-md-6">
                  <div className="column-content column-inner">
                    <div className="ui-btn3-container mb-0 ui-btn3-inline ui-do_btn">
                      <Link
                        className="ui-btn3 ui-btn3-shape-default btn btn-md btn-dark tw:text-[12px]! tw:font-semibold! tw:[padding:12px_24px]!"
                        href="/contact/"
                      >
                        GET IN TOUCH
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="text-md-end text-start mb-4 column col-md-6">
                  <div className="column-content column-inner">
                    <h6 className="ui-custom_heading ui-do_custom_heading d-inline-block m-r-md mb-0 align-left tw:text-[11.2px]! tw:font-bold!">
                      FOLLOW ME
                    </h6>
                    <Link prefetch={false} href="#">
                      <div className="site-just-icon-wrapper site-icon circle m-r-xs tw:text-white! tw:[background:#3b5998]! tw:text-[14px]!">
                        <i className="fab fa-facebook-f" />
                      </div>
                    </Link>
                    <Link prefetch={false} href="#">
                      <div className="site-just-icon-wrapper site-icon circle m-r-xs tw:text-white! tw:[background:#1da1f2]! tw:text-[14px]!">
                        <i className="fab fa-twitter" />
                      </div>
                    </Link>
                    <Link prefetch={false} href="#">
                      <div className="site-just-icon-wrapper site-icon circle tw:text-white! tw:[background:#262626]! tw:text-[14px]!">
                        <i className="fab fa-instagram" />
                      </div>
                    </Link>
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

export function MemberCatAdvisors() {
  return (
    <PageFrame
      title="Advisors"
      breadcrumbs={
        <li>
          <Link href="/member/">
            <span>Member</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="category"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row design-8b8475c site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid archive-posts-infinite design-712d927 site-membersfbbu">
                <div className="posts-wrap members-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <div className="site-tb-item member post-10527 type-member has-post-thumbnail hentry member_cat-advisors">
                    <div className="site-section position-relative overlay-dark design-70d7a32">
                      <div
                        className="site-tb-featured-image tb-image-type-default design-e10aac0"
                        data-title="Andrew Mayo"
                      >
                        <Link aria-label="post featured image" href="/member/andrew-mayo/" className="img-thumbnail">
                          <Image
                            loading="eager"
                            width={2560}
                            height={2361}
                            src="/media/2025/07/88.jpg"
                            className="img-responsive"
                            alt="Andrew Mayo"
                            decoding="async"
                            fetchPriority="high"
                            sizes="(max-width: 2560px) 100vw, 2560px"
                          />
                        </Link>
                        <div className="tb-hover-content hover-start-contenttranslatebottom with-link">
                          <Link aria-label="post content" href="/member/andrew-mayo/" className="site-tb-link"></Link>
                          <div className="site-heading member-excerpt design-1739091" />
                          <div className="site-section text-center design-32ce411">
                            <span
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-da54cac"
                              aria-disabled="true"
                            >
                              <i className="fab fa-instagram" />
                              <span />
                            </span>
                            <span
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-f0f7dc7"
                              aria-disabled="true"
                            >
                              <i className="fab fa-twitter" />
                              <span />
                            </span>
                            <span
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-0f4e46f"
                              aria-disabled="true"
                            >
                              <i className="fab fa-facebook-f" />
                              <span />
                            </span>
                          </div>
                        </div>
                      </div>
                      <h2 className="site-heading design-78a2b6c mx-auto post-title">
                        <Link aria-label="Post Title" href="/member/andrew-mayo/">
                          Andrew Mayo
                        </Link>
                      </h2>
                      <span className="site-tb-meta tb-meta-member_cat design-a1d1755 mx-auto">
                        <Link href="/member_cat/advisors/" rel="tag">
                          Advisors
                        </Link>
                      </span>
                    </div>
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

export function MemberCatCeo() {
  return (
    <PageFrame
      title="CEO"
      breadcrumbs={
        <li>
          <Link href="/member/">
            <span>Member</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="category"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row design-8b8475c site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-posts-grid archive-posts-infinite design-712d927 site-members9vxs">
                <div className="posts-wrap members-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing">
                  <div className="site-tb-item member post-2517 type-member has-post-thumbnail hentry member_cat-ceo">
                    <div className="site-section position-relative overlay-dark design-70d7a32">
                      <div
                        className="site-tb-featured-image tb-image-type-default design-e10aac0"
                        data-title="HANAN NAGI"
                      >
                        <Link aria-label="post featured image" href="/member/hanan-nagi/" className="img-thumbnail">
                          <Image
                            loading="eager"
                            width={2560}
                            height={2361}
                            src="/media/2022/04/1121.jpg"
                            className="img-responsive"
                            alt="HANAN NAGI"
                            decoding="async"
                            fetchPriority="high"
                            sizes="(max-width: 2560px) 100vw, 2560px"
                          />
                        </Link>
                        <div className="tb-hover-content hover-start-contenttranslatebottom with-link">
                          <Link aria-label="post content" href="/member/hanan-nagi/" className="site-tb-link"></Link>
                          <div className="site-heading member-excerpt design-1739091">
                            CEO of HNI, is a renowned expert in the human resources and learning and development field
                            with over 20 years of experience. She rose through the ranks, holding various positions in
                            managing training functions before founding her company.rt.
                          </div>
                          <div className="site-section text-center design-32ce411">
                            <Link
                              prefetch={false}
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-da54cac"
                              href="#"
                            >
                              <i className="fab fa-instagram" />
                              <span />
                            </Link>
                            <Link
                              prefetch={false}
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-f0f7dc7"
                              href="#"
                            >
                              <i className="fab fa-twitter" />
                              <span />
                            </Link>
                            <Link
                              prefetch={false}
                              className="btn btn-md btn-primary btn-icon btn-icon-only design-0f4e46f"
                              href="#"
                            >
                              <i className="fab fa-facebook-f" />
                              <span />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <h2 className="site-heading design-78a2b6c mx-auto post-title">
                        <Link aria-label="Post Title" href="/member/hanan-nagi/">
                          HANAN NAGI
                        </Link>
                      </h2>
                      <span className="site-tb-meta tb-meta-member_cat design-a1d1755 mx-auto">
                        <Link href="/member_cat/ceo/" rel="tag">
                          CEO
                        </Link>
                      </span>
                    </div>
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
