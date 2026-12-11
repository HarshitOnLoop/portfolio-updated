import { Link } from "react-router-dom";
import "./Blog.css";
import { blogPosts } from "./blogData";

export default function Blog() {
  return (
    <section id="blog" className="section" aria-labelledby="blog-title">
      <div className="dot-band" aria-hidden="true" />
      <div className="divider" aria-hidden="true" />

      <div className="blog-heading">
        <h2 className="section-title" id="blog-title">
          Blog
        </h2>
        <p>Short notes on the things I build and learn.</p>
      </div>

      <div className="blog-content">
        <div className="blog-grid">
          {blogPosts.slice(0, 3).map((post) => (
            <article className="blog-card" key={post.slug}>
              <div className="blog-card-image">
                <img src={post.image} alt="" loading="lazy" />
              </div>
              <div className="blog-card-content">
                <p className="blog-card-category">{post.category}</p>
                <h3>{post.title}</h3>
                <p className="blog-card-description">{post.summary}</p>
                <Link className="blog-card-link" to={`/blog/${post.slug}`}>
                  Read note <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <Link className="blog-all-link" to="/blog">
          View all writing <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="divider" aria-hidden="true" />
    </section>
  );
}
