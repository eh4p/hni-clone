import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import archives from "@/app/content/archives.json";
import members from "@/app/content/members.json";
import { ArticleCards, ProgramCard } from "./Catalog";
import { PageFrame } from "./PageFrame";
import { Column, ContainerRow, TextBlock, type Picture } from "./Sections";

type PageLink = { href: string; label: string };
type Archive = {
  title: string;
  current?: string;
  parents?: PageLink[];
  type: string;
  gridClass: string;
  total?: number;
  links?: string[];
};
type Member = {
  name: string;
  dataTitle?: string;
  className: string;
  image?: Picture;
  categories: PageLink[];
};

const pages: Record<string, Archive> = archives;
const profiles: Record<string, Member> = members;
const socialIcons = [
  { icon: "instagram", design: "design-da54cac" },
  { icon: "twitter", design: "design-f0f7dc7" },
  { icon: "facebook-f", design: "design-0f4e46f" },
];

function MemberCard({ href }: { href: string }) {
  const { name, dataTitle, className, image, categories } = profiles[href.replace(/^\/ar\//, "/")];
  return (
    <div className={className}>
      <div className="site-section position-relative overlay-dark design-70d7a32">
        <div className="site-tb-featured-image tb-image-type-default design-e10aac0" data-title={dataTitle ?? name}>
          <Link aria-label="post featured image" href={href} className="img-thumbnail">
            {image ? (
              <Image {...image} className="img-responsive" alt={image.alt} unoptimized />
            ) : (
              <img className="img-responsive" src="/media/ui/placeholder.jpg" alt="" />
            )}
          </Link>
          <div className="tb-hover-content hover-start-contenttranslatebottom with-link">
            <Link aria-label="post content" href={href} className="site-tb-link" />
            <div className="site-heading member-excerpt design-1739091" />
            <div className="site-section text-center design-32ce411">
              {socialIcons.map(({ icon, design }) => (
                <a
                  key={icon}
                  aria-label={icon}
                  className={"btn btn-md btn-primary btn-icon btn-icon-only " + design}
                  href="#"
                >
                  <i className={"fab fa-" + icon} />
                  <span />
                </a>
              ))}
            </div>
          </div>
        </div>
        <h2 className="site-heading design-78a2b6c mx-auto post-title">
          <Link aria-label="Post Title" href={href}>
            {name}
          </Link>
        </h2>
        <span className="site-tb-meta tb-meta-member_cat design-a1d1755 mx-auto">
          {categories.map(({ href, label }, i) => (
            <Fragment key={href}>
              {i > 0 && ", "}
              <Link href={href} rel="tag">
                {label}
              </Link>
            </Fragment>
          ))}
        </span>
      </div>
    </div>
  );
}

function Pagination({ path, total }: { path: string; total: number }) {
  const [base, page = "1"] = path.split("/page/");
  const current = Number(page);
  const url = (n: number) => (n === 1 ? "/" + base + "/" : "/" + base + "/page/" + n + "/");
  return (
    <>
      <div className="clearfix" />
      <div className="pagination-wrap">
        <div className="pagination">
          {current > 1 && (
            <Link className="prev page-numbers" href={url(current - 1)}>
              <i className="fas fa-long-arrow-alt-left" />
                Prev
            </Link>
          )}
          {Array.from({ length: total }, (_, i) => {
            const n = i + 1;
            if (n === current)
              return (
                <span key={n} aria-current="page" className="page-numbers current">
                  {n}
                </span>
              );
            if (n === 1 || n === total || Math.abs(n - current) === 1)
              return (
                <Link key={n} className="page-numbers" href={url(n)}>
                  {n}
                </Link>
              );
            if (Math.abs(n - current) === 2)
              return (
                <span key={n} className="page-numbers dots">
                  …
                </span>
              );
            return null;
          })}
          {current < total && (
            <Link className="next page-numbers" href={url(current + 1)}>
              Next  
              <i className="fas fa-long-arrow-alt-right" />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}

export function ArchivePage({ path }: { path: string }) {
  const { title, current, parents, type, gridClass, total, links } = pages[path];
  const blog = type === "posts";
  const member = type === "members";
  const service = type === "services";
  const sidebar = blog || member || service;
  const spacing = blog ? "mt-5 pt-1 mb-5 pb-5" : member ? "design-8b8475c" : "m-b-xxl design-d700558";
  const mode = blog ? "design-0824fee site-ajax-load load-more" : "archive-posts-infinite design-712d927";
  const Card = member ? MemberCard : ProgramCard;
  return (
    <PageFrame
      title={title}
      homeHref={path.startsWith("ar/") ? "/ar/" : "/"}
      boxed={!sidebar}
      sidebar={sidebar ? "category" : undefined}
      breadcrumbs={parents?.map(({ href, label }) => (
        <li key={href}>
          <Link href={href}>
            <span>{label}</span>
          </Link>
          <i className="delimiter" />
        </li>
      ))}
      current={
        parents || current ? (
          <li aria-current="page">{current ?? title}</li>
        ) : (
          <li>
            <span>{title}</span>
          </li>
        )
      }
    >
      <div className="site-block">
        <div className={`section-row layout-row top-row ${spacing} site-inner-container design-f46b441`}>
          <ContainerRow>
            <Column className={blog ? "mb-3 col-md-12" : "col-md-12"}>
              <div className={`site-posts-grid site-posts-grid-75121fa532f6c490d02770d2b728412e ${mode} ${gridClass}`}>
                <div
                  className={`posts-wrap ${type}-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing`}
                >
                  {blog ? <ArticleCards /> : links?.map((href) => <Card key={href} href={href} />)}
                </div>
                {total && <Pagination path={path} total={total} />}
              </div>
            </Column>
          </ContainerRow>
        </div>
        {service && <ServiceProposal />}
      </div>
    </PageFrame>
  );
}

function ServiceProposal() {
  return (
    <div className="section-row layout-row row top-row design-f46b441">
      <Column className="col-md-12">
        <div className="site-block">
          <div
            id="report_quote"
            className="section-row layout-row top-row z-indexUp design-129b1ff section section-default mt-0 section-no-borders section-row-has-fill site-inner-container design-f46b441"
          >
            <ContainerRow>
              <Column className="mb-3 mb-xl-0 col-md-12">
                <div className="section-row layout-row inner-row row design-1586fc9 section-row-o-content-middle section-row-flex">
                  <Column className="col-md-8">
                    <h2 className="ui-custom_heading ui-do_custom_heading mb-0 design-43bb8bd align-left type-ef0e7a7">
                      Trusted by<b> 2000+</b> L&amp;D Professionals
                    </h2>
                    <TextBlock className="design-9dda52b">
                      <p>Empowering organizations with tailored learning and development solutions.</p>
                    </TextBlock>
                  </Column>
                  <Column className="col-md-4">
                    <div className="ui-btn3-container btn-style-1 mb-0 but-left ui-btn3-right ui-do_btn">
                      <Link
                        className="ui-btn3 ui-btn3-shape-round btn-hover-text-effect hover-text-switch-up text-capitalize position-relative design-a896861 ui-btn3-icon-right hover-icon-right btn btn-borders btn-md btn-light"
                        href="/get-in-touch/"
                        title=""
                      >
                        <span className="btn-text" data-text="Request a Proposal">
                          Request a Proposal
                        </span>
                        <i className="ui-btn3-icon fas fa-arrow-right"></i>
                      </Link>
                    </div>
                  </Column>
                </div>
              </Column>
            </ContainerRow>
          </div>
        </div>
      </Column>
    </div>
  );
}
