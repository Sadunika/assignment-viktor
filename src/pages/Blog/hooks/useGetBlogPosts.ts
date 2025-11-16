import { useEffect, useState } from "react"
import { fetchBlogPosts } from "../services/blogPostsService"
import type { BlogPost } from "../types"
import { toast } from "react-toastify"

export const useGetBlogPosts = (page: number, category: string, sortingType: string) => {
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {

        const getPosts = async () => {
            setLoading(true)
            try {
                //Get posts from API
                const posts = await fetchBlogPosts(page, category, sortingType)
                setBlogPosts(posts)
            } catch (error) {
                //Display static error message if any error occurred
                toast.error('An error occurred')
                setBlogPosts([])
            }
            finally {
                setLoading(false)
            }
        }

        getPosts()
    }, [page, category, sortingType])

    return { blogPosts, loading }
}