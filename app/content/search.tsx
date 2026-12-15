import { Column, ContainerRow } from "@/app/components/Sections";
import { type ContentProps, searchQuery } from "./routes";
import Link from "next/link";
import Image from "next/image";
import pages from "./search-index.json";
import { PageFrame } from "@/app/components/PageFrame";
import { Suspense } from "react";

const pageSize = 10;
export function Search(props: ContentProps) {
  return (
    <Suspense fallback={null}>
      <SearchPage {...props} />
    </Suspense>
  );
}

async function SearchPage({ searchParams }: ContentProps) {
  const params = await searchParams;
  const query = searchQuery(params);
  const number = Number(params.number);
  const page = Number.isSafeInteger(number) && number > 0 ? number : 1;
  return (
    <PageFrame title={`Search - ${query}`} sidebar="article">
      <div className="site-block">
        <div className="section-row layout-row top-row site-inner-container design-f46b441">
          <ContainerRow>
            <Column className="col-md-12 design-11e5d42">
              <div className="site-posts-grid archive-posts-infinite design-712d927 site-anysuuyu">
                <SearchResults query={query} page={page} />
              </div>
            </Column>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}

function SearchResults({ query, page }: { query: string; page: number }) {
  const terms = query.toLowerCase().split(/\s+/);
  const results = pages.filter(({ title, description }) => {
    const text = (title + " " + description).toLowerCase();
    return terms.every((word) => text.includes(word));
  });
  const visible = results.slice((page - 1) * pageSize, page * pageSize);

  return (
    <>
      <div className="posts-wrap anys-container has-ccols ccols-xl-4 ccols-md-3 ccols-sm-2 ccols-1 has-ccols-spacing">
        {!visible.length && "No results found."}
        {visible.map(({ href, image, title, description }) => (
          <div key={href} className="post-item site-tb-item any style-5">
            {image && (
              <Link href={href} aria-label={title}>
                <span className="post-image thumb-info thumb-info-hide-wrapper-bg m-b-lg">
                  <span className="thumb-info-wrapper">
                    <Image className="img-responsive" width={450} height={231} src={image} alt="" />
                  </span>
                </span>
              </Link>
            )}
            <h3 className="site-post-title">
              <Link href={href}>{title}</Link>
            </h3>
            {description}
          </div>
        ))}
      </div>
      <div className="pagination-wrap">
        <nav className="pagination" aria-label="Search results">
          {Array.from({ length: Math.ceil(results.length / pageSize) }, (_, i) => {
            const number = i + 1;
            const path = number === 1 ? "/" : "/page/" + number + "/";
            return number === page ? (
              <span key={number} aria-current="page" className="page-numbers current">
                {number}
              </span>
            ) : (
              <Link key={number} className="page-numbers" href={path + "?s=" + encodeURIComponent(query)}>
                {number}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
