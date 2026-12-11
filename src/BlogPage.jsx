import { Link } from "react-router-dom";
import { blogPosts } from "./blogData";
import "./BlogPage.css";

export default function BlogPage() {
  return (
    <main className="blog-page">
      <div className="dot-band" aria-hidden="true" />
      <div className="divider" aria-hidden="true" />

      <header className="blog-page-heading">
        <Link
          to="/"
          className="icon-btn blog-page-back"
          aria-label="Back to home"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </Link>
        <p className="blog-page-kicker">WRITING & NOTES</p>
        <h1 className="blog-page-title">Notes from the workbench.</h1>
        <p className="blog-page-lead">
          Ideas and lessons from building interfaces and learning new tools.
        </p>
      </header>

      <div className="divider" aria-hidden="true" />

      <div className="blog-page-list">
        {blogPosts.map((post, index) => (
          <article className="blog-page-item" key={post.slug}>
            <p className="blog-page-post-heading">
              {String(index + 1).padStart(2, "0")} / {post.category}
            </p>
            <Link className="blog-page-item-link" to={`/blog/${post.slug}`}>
              <div className={`blog-page-image blog-page-image-${post.slug}`}>
                <img src={post.image} alt="" loading="lazy" />
              </div>
              <div className="blog-page-copy">
                <h2>{post.title}</h2>
                <p className="blog-page-summary">{post.summary}</p>
                <span className="blog-page-read-link">
                  Read article <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="divider" aria-hidden="true" />
    </main>
  );
}
