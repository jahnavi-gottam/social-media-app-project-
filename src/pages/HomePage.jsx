import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../redux/actions/postActions";
import PostCard from "../components/PostCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function HomePage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.posts);

  if (loading && items.length === 0) return <Loader />;
  if (error && items.length === 0) {
    return <ErrorMessage message={error} onRetry={() => dispatch(fetchPosts())} />;
  }

  return (
    <section className="home-page">
      <div className="page-heading">
        <h1>Latest Posts</h1>
        <p>Explore posts shared by the community</p>
      </div>

      {loading && <div className="refreshing">Updating posts...</div>}
      {error && <ErrorMessage message={error} onRetry={() => dispatch(fetchPosts())} />}

      <div className="posts-grid">
        {items.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </section>
  );
}
