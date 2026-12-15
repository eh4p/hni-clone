import { ContainerRow } from "@/app/components/Sections";
import Link from "next/link";
import { ArticleCards, AuthorArchive } from "@/app/components/Catalog";
import { PageFrame } from "@/app/components/PageFrame";

export function AuthorAdninHadeer() {
  return <AuthorArchive title="adnin-hadeer" />;
}

export function AuthorAiselHni() {
  return <AuthorArchive title="Aisel hni" />;
}

export function AuthorAmlMohammed() {
  return <AuthorArchive title="Aml Mohammed" />;
}

export function AuthorHebaHni() {
  return <AuthorArchive title="mohamed mabrouk" />;
}

export function AuthorImholdinguk() {
  return <AuthorArchive title="imholdingUk" />;
}

export function AuthorMostafaali() {
  return <AuthorArchive title="IM Company" />;
}

export function AuthorRanaMetwally() {
  return <AuthorArchive title="rana metwally" />;
}

export function AuthorShriene() {
  return <AuthorArchive title="Shriene Sultan" />;
}

export function AuthorTamer() {
  return <AuthorArchive title="Tamer Eid" />;
}

export function Blog() {
  return (
    <PageFrame
      title="Blog"
      current={
        <li>
          <span>Blog</span>
        </li>
      }
      sidebar="news"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row mt-5 pt-1 mb-5 pb-5 site-inner-container design-f46b441">
          <ContainerRow>
            <div className="mb-3 column col-md-12">
              <div className="column-content column-inner">
                <div className="site-posts-grid design-0824fee site-ajax-load load-more site-bloglxvk">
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

export function BlogPage2() {
  return (
    <PageFrame
      title="Blog"
      current={
        <li>
          <span>Blog</span>
        </li>
      }
      sidebar="news"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row mt-5 pt-1 mb-5 pb-5 site-inner-container design-f46b441">
          <ContainerRow>
            <div className="mb-3 column col-md-12">
              <div className="column-content column-inner" />
            </div>
          </ContainerRow>
        </div>
      </div>
    </PageFrame>
  );
}

export function CategoryBlog() {
  return (
    <PageFrame
      title="Blog"
      breadcrumbs={
        <li>
          <Link href="/blog/">
            <span>Blog</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="article"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row mt-5 pt-1 mb-5 pb-5 site-inner-container design-f46b441">
          <ContainerRow>
            <div className="mb-3 column col-md-12">
              <div className="column-content column-inner">
                <div className="site-posts-grid design-0824fee site-ajax-load load-more site-blogtvmv">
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

export function CategoryHome() {
  return (
    <PageFrame
      title="Home"
      breadcrumbs={
        <li>
          <Link href="/blog/">
            <span>Blog</span>
          </Link>
          <i className="delimiter" />
        </li>
      }
      sidebar="article"
    >
      <div className="site-block">
        <div className="section-row layout-row top-row mt-5 pt-1 mb-5 pb-5 site-inner-container design-f46b441">
          <ContainerRow>
            <div className="mb-3 column col-md-12">
              <div className="column-content column-inner">
                <div className="site-posts-grid design-0824fee site-ajax-load load-more site-blogcmgm">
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
