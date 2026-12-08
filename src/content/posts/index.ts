import type { Post } from './types'
import { post as dontWaitForTheSlide } from './dont-wait-for-the-slide'

export const posts: Post[] = [dontWaitForTheSlide]

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}
