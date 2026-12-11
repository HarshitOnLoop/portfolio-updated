import { Link, Navigate, useParams } from "react-router-dom";
import { blogPosts } from "./blogData";
import "./BlogPostPage.css";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <main className="blog-post-page">
      <div className="dot-band" aria-hidden="true" />
      <div className="divider" aria-hidden="true" />

      <article className="blog-post">
        <Link to="/blog" className="blog-post-back">
          <span aria-hidden="true">←</span> All writing
        </Link>
        <p className="blog-post-category">{post.category}</p>
        <h1 className="blog-post-title">{post.title}</h1>
        <p className="blog-post-summary">{post.summary}</p>
        <div className={`blog-post-image blog-post-image-${post.slug}`}>
          <img src={post.image} alt="" />
        </div>
        <div className="blog-post-content">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>

      <div className="divider" aria-hidden="true" />
    </main>
  );
}
