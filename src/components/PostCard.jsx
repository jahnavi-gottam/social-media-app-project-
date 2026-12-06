import { Link } from "react-router-dom";

const TITLE_LIMIT = 26;
const BODY_LIMIT = 78;

function shorten(value, limit) {
  if (!value || value.length <= limit) return value;
  return `${value.slice(0, limit).trim()}...`;
}

export default function PostCard({ post }) {
  const bodyIsLong = post.body.length > BODY_LIMIT;

  return (
    <Link to={`/item/${post.id}`} className="post-card" aria-label={`Read post ${post.id}: ${post.title}`}>
      <img className="post-image" src={post.imgSrc} alt="Landscape" loading="lazy" />
      <div className="post-card-content">
        <p className="post-meta">User ID: {post.userId}</p>
        <p className="post-title">Title : {shorten(post.title, TITLE_LIMIT)}</p>
        <p className="post-body">Body : {shorten(post.body, BODY_LIMIT)}</p>
        {bodyIsLong && <span className="read-more">Read More...</span>}
      </div>
    </Link>
  );
}
