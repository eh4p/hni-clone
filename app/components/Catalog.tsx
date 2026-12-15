import { ClientQuote, Column, ContainerRow } from "@/app/components/Sections";
import Link from "next/link";
import Image from "next/image";
import Carousel from "@/app/components/Carousel";
import { PageFrame } from "@/app/components/PageFrame";
import articles from "@/app/content/articles.json";
import programs from "@/app/content/programs.json";

export function ProgramCard({ href }: { href: keyof typeof programs }) {
  const { title, image } = programs[href];
  const type = href.split("/")[1];
  return (
    <div className={"site-tb-item " + type + " type-" + type + " has-post-thumbnail hentry"}>
      <div className="site-section position-relative serviceBox design-614e697">
        <div className="site-tb-featured-image tb-image-type-default design-a754a2e" data-title={title}>
          <div className="img-thumbnail">
            <Image {...image} alt={image.alt} className="img-responsive" loading="lazy" decoding="async" />
          </div>
          <div className="tb-hover-content hover-start-translatebottom">
            <div className="tb-content contBoxServ design-6e6e48a">{title}</div>
            <Link
              className="btn btn-sm btn-primary btn-icon btn-icon-right hover-icon-pulse-left-right btn-hover-text-effect hover-text-switch-up design-c9c0997"
              href={href}
            >
              <span className="btn-text" data-text="Learn More">
                Learn More
              </span>
              <i className="fas fa-arrow-right" />
            </Link>
          </div>
        </div>
        <h3 className="site-heading service-title design-6e937a4 post-title">
          <Link href={href}>{title}</Link>
        </h3>
        <div className="site-ibanner">
          <Image width={512} height={512} alt="" className="site-ibanner-img" src="/media/2025/06/hni-svg-1.svg" />
        </div>
      </div>
    </div>
  );
}

type PageNumbers = { base: string; current: number; total: number };
function Pagination({ base, current, total }: PageNumbers) {
  const href = (page: number) => (page === 1 ? base : base + "page/" + page + "/");
  return (
    <>
      <div className="clearfix" />
      <div className="pagination-wrap">
        <div className="pagination" role="navigation">
          {current > 1 && (
            <Link className="prev page-numbers" href={href(current - 1)}>
              <i className="fas fa-long-arrow-alt-left" /> Prev
            </Link>
          )}
          {Array.from({ length: total }, (_, i) => {
            const page = i + 1;
            if (page === current)
              return (
                <span key={page} aria-current="page" className="page-numbers current">
                  {page}
                </span>
              );
            if (page !== 1 && page !== total && Math.abs(page - current) > 1)
              return Math.abs(page - current) === 2 ? (
                <span key={page} className="page-numbers dots">
                  …
                </span>
              ) : null;
            return (
              <Link key={page} className="page-numbers" href={href(page)}>
                {page}
              </Link>
            );
          })}
          {current < total && (
            <Link className="next page-numbers" href={href(current + 1)}>
              Next <i className="fas fa-long-arrow-alt-right" />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
const grids = {
  training: { grid: "design-daa886d", container: "trainingprogramss-container" },
  services: { grid: "design-dd7d411", container: "services-container" },
  signature: { grid: "design-92fa528", container: "signatureprogramss-container" },
};

type CatalogProps = {
  title: string;
  archive?: boolean;
  kind?: keyof typeof grids;
  items: (keyof typeof programs)[];
  breadcrumbs?: { href: string; label: string }[];
  pagination?: PageNumbers;
};
export function CatalogPage({ title, archive, items, kind = "training", breadcrumbs, pagination }: CatalogProps) {
  const { grid, container } = grids[kind];
  const services = kind === "services";
  return (
    <PageFrame
      title={title}
      boxed={!services}
      sidebar={services ? "category" : undefined}
      current={
        archive && (
          <li>
            <span>{title}</span>
          </li>
        )
      }
      breadcrumbs={breadcrumbs?.map(({ label, href }) => (
        <li key={href}>
          <Link href={href}>
            <span>{label}</span>
          </Link>
          <i className="delimiter" />
        </li>
      ))}
    >
      <div className="site-block">
        <div className="section-row layout-row top-row m-b-xxl design-d700558 site-inner-container design-f46b441">
          <ContainerRow>
            <Column>
              <div className={`site-posts-grid archive-posts-infinite design-712d927 ${grid}`}>
                <div className={`posts-wrap ${container} has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing`}>
                  {items.map((href) => (
                    <ProgramCard href={href} key={href} />
                  ))}
                </div>
                {pagination && <Pagination {...pagination} />}
              </div>
            </Column>
          </ContainerRow>
        </div>
        {services && <ClientQuote />}
      </div>
    </PageFrame>
  );
}
export function ArticleCards() {
  return articles.map(({ href, title, image, alt, day, month, width, height, sizes }) => (
    <div key={href} className="site-tb-item post type-post format-standard has-post-thumbnail hentry category-blog">
      <div className="site-section blog-type design-5a65587">
        <div className="site-block-group position-relative">
          <div className="site-block-group__inner-container is-layout-flow site-block-group-is-layout-flow">
            <div className="site-tb-featured-image tb-image-type-default design-ecb27d1" data-title={title}>
              <Link aria-label={title} href={href} className="img-thumbnail">
                <Image
                  width={width}
                  height={height}
                  sizes={sizes}
                  loading="lazy"
                  src={image}
                  className="img-responsive"
                  alt={alt}
                />
              </Link>
              <div className="tb-hover-content with-link">
                <Link aria-label={title} href={href} className="site-tb-link" />
                <p className="site-heading mb-0" />
              </div>
            </div>
            <div className="site-section custom-btn-style-1 text-center design-29acebf">
              <span className="site-tb-meta tb-meta-published_date d-block design-60a7b9b">{day}</span>
              <span className="site-tb-meta tb-meta-published_date d-block design-0830753">{month}</span>
            </div>
          </div>
        </div>
        <div className="site-section design-925d212">
          <h4 className="site-heading design-976fc7c post-title">
            <Link href={href}>{title}</Link>
          </h4>
          <Link className="btn btn-md btn-primary blog-type-readmore design-2820115" href={href}>
            <span>Read More...</span>
          </Link>
        </div>
      </div>
    </div>
  ));
}

export function AuthorArchive({ title }: { title: string }) {
  return (
    <PageFrame title={title} sidebar="article">
      <div className="site-block">
        <div className="section-row layout-row top-row mt-5 pt-1 mb-5 pb-5 site-inner-container design-f46b441">
          <ContainerRow>
            <div className="mb-3 column col-md-12">
              <div className="column-content column-inner">
                <div className="site-posts-grid design-0824fee site-ajax-load load-more">
                  <div
                    className="posts-wrap posts-container has-ccols ccols-xl-3 ccols-md-2 ccols-1 has-ccols-spacing"
                    data-cur_page="1"
                    data-max_page="1"
                  >
                    <ArticleCards />
                  </div>
                </div>
              </div>
            </div>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}
export function Article({ href, children }: { href: string; children: React.ReactNode }) {
  const { title, date, authorUrl, author, image, alt, width, height, sizes } = articles.find(
    (article) => article.href === href,
  )!;
  return (
    <PageFrame
      title={title}
      breadcrumbs={
        <>
          <li>
            <Link href="/blog/">
              <span>Blog</span>
            </Link>
            <i className="delimiter" />
          </li>
          <li>
            <Link href="/category/blog/">
              <span>Blog</span>
            </Link>
            <i className="delimiter" />
          </li>
        </>
      }
      sidebar="article"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-12 design-41a166b">
              <div className="post-meta post-meta-divider design-080e6b3 m-b-xs">
                <span className="meta-date">
                  <i className="far fa-calendar-alt" /> {date}
                </span>
                <span className="meta-author">
                  <Link href={authorUrl} rel="author">
                    {author}
                  </Link>
                </span>
                <span className="meta-comments">
                  <Link href={href + "#respond"} className="hash-scroll">
                    0 Comments
                  </Link>
                </span>
              </div>
              <div className="displayNone block-image design-cdcc8c0">
                <div className="post-image single">
                  <Carousel
                    className="post-slideshow site-carousel owl-carousel has-ccols ccols-1 nav-inside nav-inside-center nav-style-2 show-nav-hover"
                    options={{}}
                  >
                    <div>
                      <div className="img-thumbnail">
                        <Image
                          src={image}
                          alt={alt}
                          width={width}
                          height={height}
                          sizes={sizes}
                          className="img-responsive"
                        />
                        <span className="zoom" data-src={image} data-title="">
                          <i className="fas fa-search" />
                        </span>
                      </div>
                    </div>
                  </Carousel>
                </div>
              </div>
              <div className="site-u-heading pt-1 mb-0 design-6cb5504 design-3ab3ada">
                <div className="site-u-main-heading">
                  <div>{children}</div>
                </div>
              </div>
            </Column>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}
