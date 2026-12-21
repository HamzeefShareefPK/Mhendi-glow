import { allBlogPosts } from "./blogPosts";
import { extraBlogPosts } from "./blogPostsExtra";

// Merge the original posts with the new in-depth posts. Server components
// import `blogPosts` from "@/data"; client components must import
// categories/designs from "@/data/catalog" instead (see catalog.ts).
export const blogPosts = [...allBlogPosts, ...extraBlogPosts];

export { categories, designs } from "./catalog";
