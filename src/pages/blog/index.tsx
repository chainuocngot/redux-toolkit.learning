import CreatePost from "./components/create-post"
import PostList from "./components/post-list"

const Blog = () => {
  return (
    <div className="p-5">
      <CreatePost />
      <PostList />
    </div>
  )
}

export default Blog
