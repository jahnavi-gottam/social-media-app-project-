import {
  FETCH_POSTS_REQUEST,
  FETCH_POSTS_SUCCESS,
  FETCH_POSTS_FAILURE
} from "../actionTypes";

const fetchPostsRequest = () => ({ type: FETCH_POSTS_REQUEST });
const fetchPostsSuccess = (posts) => ({
  type: FETCH_POSTS_SUCCESS,
  payload: posts
});
const fetchPostsFailure = (error) => ({
  type: FETCH_POSTS_FAILURE,
  payload: error
});

// Redux Thunk action: performs the API request and dispatches lifecycle actions.
export const fetchPosts = () => async (dispatch, getState) => {
  const { posts } = getState();

  // Avoid requesting the same data again after it has already loaded.
  if (posts.items.length > 0) return;

  dispatch(fetchPostsRequest());

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    const postsWithImages = data.map((post) => ({
      ...post,
      imgSrc: `https://picsum.photos/200?random=${post.id}`
    }));

    dispatch(fetchPostsSuccess(postsWithImages));
  } catch (error) {
    dispatch(fetchPostsFailure(error.message || "Something went wrong."));
  }
};
