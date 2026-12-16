import Link from "next/link";
import imageSets from "@/app/content/image-sizes.json";

const sources: Record<string, string> = imageSets;

type SectionProps = { className?: string; children?: React.ReactNode };

export function Column({ className = "col-md-12", children }: SectionProps) {
  return (
    <div className={`column ${className}`}>
      <div className="column-content column-inner">{children}</div>
    </div>
  );
}
export function ContainerRow({ className = "", children }: SectionProps) {
  return (
    <div className="site-wrap-container container">
      <div className={`row ${className}`}>{children}</div>
    </div>
  );
}
export function TextBlock({ children, className = "" }: SectionProps) {
  return (
    <div className={`block-text_column block-content_element ${className}`}>
      <div className="column-content">{children}</div>
    </div>
  );
}

export type Picture = { src: string; alt: string; width: number; height: number };

export function SectionImage({ className, ...image }: Picture & { className: string }) {
  const hero = className.includes("ksa-img-hero");
  const srcSet = sources[image.src];
  return (
    <div className={`block-single_image block-content_element ui-align_center design-ea06de1 ${className}`}>
      <div className="column-content">
        <div className="ui-single_image-wrapper">
          <img
            {...image}
            alt={image.alt}
            srcSet={srcSet}
            sizes={srcSet ? `${hero ? "" : "auto, "}(max-width: ${image.width}px) 100vw, ${image.width}px` : undefined}
            loading={hero ? "eager" : "lazy"}
            fetchPriority={hero ? "high" : undefined}
            className="ui-single_image-img attachment-full"
          />
        </div>
      </div>
    </div>
  );
}

export function LogoRow({ className, logos }: { className: string; logos: Picture[] }) {
  return (
    <div className={className}>
      <Column>
        {logos.concat(logos).map((logo, i) => (
          <SectionImage key={i} className="ksa-mq-logo" {...logo} />
        ))}
      </Column>
    </div>
  );
}

export function InfoList({
  items,
  className,
  itemClass,
  icon,
}: {
  items: string[];
  className: string;
  itemClass: string;
  icon: string;
}) {
  return (
    <ul className={className}>
      {items.map((item, i) => (
        <li key={i} className={itemClass}>
          <i className={icon} />
          <div className="site-info-list-item-desc">{item}</div>
        </li>
      ))}
    </ul>
  );
}

type Panel = { id: string; title: string; content: React.ReactNode; open?: boolean };
export function Accordion({ panels }: { panels: Panel[] }) {
  return (
    <div className="ui-tta-container">
      <div className="ui-general ui-tta ui-tta-accordion ui-tta-color-white ui-tta-style-classic ui-tta-shape-rounded ui-tta-spacing-10 ui-tta-gap-10 ui-tta-controls-align-left ui-tta-o-all-clickable">
        <div className="ui-tta-panels-container">
          <div className="ui-tta-panels">
            {panels.map(({ id, title, content, open = false }) => (
              <div key={id} id={id} className={open ? "ui-tta-panel ui-active" : "ui-tta-panel"}>
                <div className="ui-tta-panel-heading">
                  <h4 className="ui-tta-panel-title ui-tta-controls-icon-position-right">
                    <a href={"#" + id} aria-expanded={open}>
                      <span className="ui-tta-title-text">{title}</span>
                      <i className="ui-tta-controls-icon ui-tta-controls-icon-plus" />
                    </a>
                  </h4>
                </div>
                <div className="ui-tta-panel-body">
                  {typeof content === "string" ? (
                    <TextBlock className="design-31c9290">
                      <p>{content}</p>
                    </TextBlock>
                  ) : (
                    content
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function IconCard({ title, icon, className = "", children }: SectionProps & { title: string; icon: string }) {
  return (
    <div className={`site-sicon-box design-a9e0f1c style_1 top-icon text-left ${className}`}>
      <div className="site-sicon-top">
        <div
          className="site-just-icon-wrapper site-icon circle"
          style={{ color: "#91195A", background: "#F6E8EF", fontSize: "22px" }}
        >
          <i className={icon} />
        </div>
      </div>
      <div className="site-sicon-header">
        <h3 className="site-sicon-title" style={{ color: "#231F20" }}>
          {title}
        </h3>
      </div>
      <div className="site-sicon-description">{children}</div>
    </div>
  );
}
const firstLine = "Innovative customized learning";
function letters(text: string, offset = 0) {
  return [...text].map((character, index) =>
    character === " " ? (
      " "
    ) : (
      <span key={index} style={{ animationDelay: `calc(var(--start) + ${offset++ * 100}ms)` }}>
        {character}
      </span>
    ),
  );
}

export function VideoBanner() {
  return (
    <div className="video-banner tw:relative tw:left-1/2 tw:-translate-x-1/2 tw:overflow-hidden tw:bg-[#00000c] tw:text-white tw:text-center tw:uppercase">
      <video
        className="tw:size-full tw:object-cover tw:opacity-25"
        autoPlay
        muted
        loop
        playsInline
        poster="/media/hero/workshops.jpeg"
        aria-hidden="true"
      >
        <source src="/media/hero/workshops.mp4" type="video/mp4" />
      </video>
      <div className="video-caption tw:absolute tw:whitespace-nowrap">
        <div>{letters("Human Network International")}</div>
        <div>
          {letters(firstLine)}
          <br />
          {letters("solutions that drive real impact", firstLine.replaceAll(" ", "").length)}
        </div>
        <Link href="/get-in-touch/">
          Get in Touch
          <i className="fas fa-chevron-right" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function ModuleTopics({ items }: { items: string[] }) {
  return (
    <InfoList
      className="site-info-list list-b91fef7 design-4c8a7e1"
      itemClass="site-info-list-item design-26e5de5"
      icon="site-info-icon fas fa-check-circle"
      items={items}
    />
  );
}
