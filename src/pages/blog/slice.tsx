import {
  createSlice,
  current,
  nanoid,
  type PayloadAction,
} from "@reduxjs/toolkit"
import { initialPostList } from "../../constants/blog"
import type { PostType } from "../../types/blog"

type BlogState = {
  postList: Array<PostType>
  editingPost: PostType | null
}

const initialState: BlogState = {
  postList: initialPostList,
  editingPost: null,
}

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    addPost: {
      reducer: (state, action: PayloadAction<PostType>) => {
        const post = action.payload
        state.postList.push(post)
      },
      prepare: (post: Omit<PostType, "id">) => ({
        payload: {
          ...post,
          id: nanoid(),
        },
      }),
    },
    deletePost: (state, action: PayloadAction<PostType["id"]>) => {
      const postId = action.payload
      const foundPostIndex = state.postList.findIndex(
        (post) => post.id === postId,
      )

      if (foundPostIndex > -1) {
        state.postList.splice(foundPostIndex, 1)
      }
    },
    startEditingPost: (state, action: PayloadAction<PostType["id"]>) => {
      const postId = action.payload
      state.editingPost =
        state.postList.find((post) => post.id === postId) || null
    },
    cancelEditingPost: (state) => {
      state.editingPost = null
    },
    finishEditingPost: (state, action: PayloadAction<PostType>) => {
      const postId = action.payload.id
      state.postList.some((post, index) => {
        if (post.id === postId) {
          state.postList[index] = action.payload
          return true
        }
        return false
      })
      state.editingPost = null
    },
  },
  extraReducers: (builder) =>
    builder
      .addMatcher(
        (action) => action.type.includes("cancel"),
        (state) => {
          console.log(current(state))
        },
      )
      .addDefaultCase((state, action) => {
        console.log(`action type: ${action}`, current(state))
      }),
})

export const {
  addPost,
  cancelEditingPost,
  deletePost,
  finishEditingPost,
  startEditingPost,
} = blogSlice.actions

export default blogSlice.reducer
