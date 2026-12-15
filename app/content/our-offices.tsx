import { Column, ContainerRow, TextBlock } from "@/app/components/Sections";
import Image from "next/image";
import { PageFrame } from "@/app/components/PageFrame";

export function OurOffices() {
  return (
    <PageFrame title="Our Offices" article="post-8618 page type-page hentry">
      <div className="sections">
        <div className="section-row layout-row top-row tw:pt-[80px]! tw:pr-[5%]! tw:pb-0! tw:pl-[5%]! site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className="site-sicon-box design-84e6a21 style_1 top-icon">
                <div className="site-sicon-header">
                  <h2 className="site-sicon-title tw:[color:var(--site-primary-color)]!">Our HNI Offices</h2>
                  <p>
                    From humble beginnings in 2010 with just two people and a single project, HNI has become a leading
                    force in the corporate training landscape. Today, HNI operates through four offices across Egypt,
                    UAE, KSA and Qatar with operations extending to Oman, Kuwait, and Iraq.
                  </p>
                </div>
                <div className="site-sicon-description">
                  Our team has grown to over 100 passionate professionals, including L&amp;D expert trainers and senior
                  consultants. This impressive growth allows us to serve top industries like Oil &amp; Gas, Banks,
                  Aviation, Government Sectors, and Multinationals, empowering them through our comprehensive training
                  solutions.
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
        <div className="section-row layout-row row top-row site_stretch_css stretch_row_content_no_spaces_css design-f46b441">
          <Column>
            <div className="block-raw_code block-raw_html block-content_element">
              <div className="column-content">
                <div className="hni-map">
                  <Image
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    src="/media/offices.webp"
                    alt="HNI offices map: Egypt, Saudi Arabia, Qatar, UAE"
                    width={1730}
                    height={742}
                  />
                  <div className="hni-pin hni-center tw:left-[39.191%]! tw:top-[54.501%]!" tabIndex={0}>
                    <svg viewBox="-26 -77 52 77" aria-hidden="true">
                      <path
                        d="M0,0 C-5,-12 -25,-38 -25,-50 A25,25 0 1 1 25,-50 C25,-38 5,-12 0,0 Z"
                        fill="#8e1b5c"
                      ></path>
                      <circle cx="0" cy="-51" r="12.5" fill="#fff"></circle>
                      <g fill="#8e1b5c">
                        <circle cx="-5.6" cy="-56.5" r="1.9"></circle>
                        <circle cx="0" cy="-57.5" r="1.9"></circle>
                        <circle cx="5.6" cy="-56.5" r="1.9"></circle>
                        <rect x="-7.4" y="-53.4" width="3.6" height="8.4" rx="1.8"></rect>
                        <rect x="-1.8" y="-54.4" width="3.6" height="9.4" rx="1.8"></rect>
                        <rect x="3.8" y="-53.4" width="3.6" height="8.4" rx="1.8"></rect>
                      </g>
                    </svg>
                    <div className="hni-tip" role="tooltip">
                      <strong>Egypt</strong>
                      <span>Plot No. 14-15, Building 6, Al Nasr Street, Second Floor, New Maadi, Cairo, Egypt</span>
                    </div>
                  </div>
                  <div className="hni-pin hni-center tw:left-[69.347%]! tw:top-[67.790%]!" tabIndex={0}>
                    <svg viewBox="-26 -77 52 77" aria-hidden="true">
                      <path
                        d="M0,0 C-5,-12 -25,-38 -25,-50 A25,25 0 1 1 25,-50 C25,-38 5,-12 0,0 Z"
                        fill="#8e1b5c"
                      ></path>
                      <circle cx="0" cy="-51" r="12.5" fill="#fff"></circle>
                      <g fill="#8e1b5c">
                        <circle cx="-5.6" cy="-56.5" r="1.9"></circle>
                        <circle cx="0" cy="-57.5" r="1.9"></circle>
                        <circle cx="5.6" cy="-56.5" r="1.9"></circle>
                        <rect x="-7.4" y="-53.4" width="3.6" height="8.4" rx="1.8"></rect>
                        <rect x="-1.8" y="-54.4" width="3.6" height="9.4" rx="1.8"></rect>
                        <rect x="3.8" y="-53.4" width="3.6" height="8.4" rx="1.8"></rect>
                      </g>
                    </svg>
                    <div className="hni-tip" role="tooltip">
                      <strong>Saudi Arabia</strong>
                      <span>
                        Office 1, Building No. 2698, Abi Bakr Al Siddiq Rd., Al Narjis District, Riyadh, Saudi Arabia
                      </span>
                    </div>
                  </div>
                  <div className="hni-pin hni-center tw:left-[78.509%]! tw:top-[64.919%]!" tabIndex={0}>
                    <svg viewBox="-26 -77 52 77" aria-hidden="true">
                      <path
                        d="M0,0 C-5,-12 -25,-38 -25,-50 A25,25 0 1 1 25,-50 C25,-38 5,-12 0,0 Z"
                        fill="#8e1b5c"
                      ></path>
                      <circle cx="0" cy="-51" r="12.5" fill="#fff"></circle>
                      <g fill="#8e1b5c">
                        <circle cx="-5.6" cy="-56.5" r="1.9"></circle>
                        <circle cx="0" cy="-57.5" r="1.9"></circle>
                        <circle cx="5.6" cy="-56.5" r="1.9"></circle>
                        <rect x="-7.4" y="-53.4" width="3.6" height="8.4" rx="1.8"></rect>
                        <rect x="-1.8" y="-54.4" width="3.6" height="9.4" rx="1.8"></rect>
                        <rect x="3.8" y="-53.4" width="3.6" height="8.4" rx="1.8"></rect>
                      </g>
                    </svg>
                    <div className="hni-tip" role="tooltip">
                      <strong>Qatar</strong>
                      <span>Level 21, Doha Tower, West Bay, Doha, Qatar</span>
                    </div>
                  </div>
                  <div className="hni-pin hni-right tw:left-[85.601%]! tw:top-[65.350%]!" tabIndex={0}>
                    <svg viewBox="-26 -77 52 77" aria-hidden="true">
                      <path
                        d="M0,0 C-5,-12 -25,-38 -25,-50 A25,25 0 1 1 25,-50 C25,-38 5,-12 0,0 Z"
                        fill="#8e1b5c"
                      ></path>
                      <circle cx="0" cy="-51" r="12.5" fill="#fff"></circle>
                      <g fill="#8e1b5c">
                        <circle cx="-5.6" cy="-56.5" r="1.9"></circle>
                        <circle cx="0" cy="-57.5" r="1.9"></circle>
                        <circle cx="5.6" cy="-56.5" r="1.9"></circle>
                        <rect x="-7.4" y="-53.4" width="3.6" height="8.4" rx="1.8"></rect>
                        <rect x="-1.8" y="-54.4" width="3.6" height="9.4" rx="1.8"></rect>
                        <rect x="3.8" y="-53.4" width="3.6" height="8.4" rx="1.8"></rect>
                      </g>
                    </svg>
                    <div className="hni-tip" role="tooltip">
                      <strong>UAE</strong>
                      <span>Dubai Media City, Business Central Towers, Tower B, Office 704, Dubai, UAE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <TextBlock>
              <div className="HighBox">Also operating in USA – Oman – Kuwait – Iraq</div>
            </TextBlock>
          </Column>
        </div>
      </div>
    </PageFrame>
  );
}
