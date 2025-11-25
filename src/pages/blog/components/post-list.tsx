import { useDispatch, useSelector } from "react-redux"
import PostItem from "./post-item"
import type { RootState } from "../../../store"
import type { PostType } from "../../../types/blog"
import { deletePost, startEditingPost } from "../reducer"

const PostList = () => {
  const dispatch = useDispatch()
  const postList = useSelector((state: RootState) => state.blog.postList)

  const handleDelete = (id: PostType["id"]) => {
    dispatch(deletePost(id))
  }

  const handleStartEditing = (id: PostType["id"]) => {
    dispatch(startEditingPost(id))
  }

  return (
    <div className="bg-white py-6 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-10 md:mb-16">
          <h2 className="mb-4 text-center text-2xl font-bold text-gray-800 md:mb-6 lg:text-3xl">
            Được Dev Blog
          </h2>
          <p className="mx-auto max-w-3xl text-center text-gray-500 md:text-lg">
            Đừng bao giờ từ bỏ. Hôm nay khó khăn, ngày mai sẽ trở nên tồi tệ.
            Nhưng ngày mốt sẽ có nắng
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-2 xl:grid-cols-2 xl:gap-8">
          {postList.map((post) => (
            <PostItem
              key={post.id}
              post={post}
              handleDelete={handleDelete}
              handleStartEditing={handleStartEditing}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default PostList
