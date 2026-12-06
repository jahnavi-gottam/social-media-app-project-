import { useSelector, useDispatch } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchPosts } from "../redux/actions/postActions";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function DetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.posts);
  const post = items.find((item) => item.id === Number(id));

  if (loading && items.length === 0) return <Loader />;
  if (error && items.length === 0) {
    return <ErrorMessage message={error} onRetry={() => dispatch(fetchPosts())} />;
  }

  if (!post) {
    return (
      <div className="status-panel">
        <h2>Post not found</h2>
        <p>The post you are looking for does not exist.</p>
        <Link className="back-link" to="/">Back to home</Link>
      </div>
    );
  }

  return (
    <article className="detail-page">
      <Link to="/" className="back-link">← Back to posts</Link>
      <h1>Details Page For Post With ID {post.id}</h1>
      <img className="detail-image" src={post.imgSrc} alt="Landscape" />
      <div className="detail-copy">
        <p><strong>User Id :</strong> {post.userId}</p>
        <p><strong>Title :</strong> {post.title}</p>
        <p><strong>Body :</strong> {post.body}</p>
      </div>
    </article>
  );
}
