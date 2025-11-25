import { createAction, createReducer, current, nanoid } from "@reduxjs/toolkit"
import type { PostType } from "../../types/blog"
import { initialPostList } from "../../constants/blog"

type BlogState = {
  postList: Array<PostType>
  editingPost: PostType | null
}

const initialState: BlogState = {
  postList: initialPostList,
  editingPost: null,
}

export const addPost = createAction(
  "blog/addPost",
  function (post: Omit<PostType, "id">) {
    return {
      payload: {
        ...post,
        id: nanoid(),
      },
    }
  },
)
export const deletePost = createAction<PostType["id"]>("blog/deletePost")
export const startEditingPost = createAction<PostType["id"]>(
  "blog/startEditingPost",
)
export const cancelEditingPost = createAction("blog/cancelEditingPost")
export const finishEditingPost = createAction<PostType>(
  "blog/finishEditingPost",
)

const blogReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(addPost, (state, action) => {
      const post = action.payload
      state.postList.push(post)
    })
    .addCase(deletePost, (state, action) => {
      const postId = action.payload
      const foundPostIndex = state.postList.findIndex(
        (post) => post.id === postId,
      )

      if (foundPostIndex > -1) {
        state.postList.splice(foundPostIndex, 1)
      }
    })
    .addCase(startEditingPost, (state, action) => {
      const postId = action.payload
      state.editingPost =
        state.postList.find((post) => post.id === postId) || null
    })
    .addCase(cancelEditingPost, (state) => {
      state.editingPost = null
    })
    .addCase(finishEditingPost, (state, action) => {
      const postId = action.payload.id
      state.postList.some((post, index) => {
        if (post.id === postId) {
          state.postList[index] = action.payload
          return true
        }
        return false
      })
      state.editingPost = null
    })
    .addMatcher(
      (action) => action.type.includes("cancel"),
      (state) => {
        console.log(current(state))
      },
    )
})

export default blogReducer
