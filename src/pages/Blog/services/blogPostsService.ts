import { BLOGS_LIMIT_PER_PAGE } from "../constants"
import type { BlogPost } from "../types"

const API_URL = import.meta.env.VITE_BASE_API_URL

//Fetch blog posts
export const fetchBlogPosts = async (page: number, category: string, sortingType: string): Promise<BlogPost[]> => {
    try {
        const params = new URLSearchParams()
        params.append('_start', String((page - 1) * BLOGS_LIMIT_PER_PAGE))
        params.append('_limit', String(BLOGS_LIMIT_PER_PAGE))

        if (category !== '') {
            params.append('blogpost_categories.id', category)
        }
        if (sortingType !== '') {
            params.append('_sort', `publication_date:${sortingType}`)
        }

        const res = await fetch(`${API_URL}/?${params.toString()}`)

        if (!res.ok) {
            throw new Error('An Error Occurred')
        }
        const paginatedBlogPost: BlogPost[] = await res.json()
        return paginatedBlogPost
    }
    catch (e) {
        throw new Error('An Error Occurred')
    }
}

//Fetch blog posts count
export const fetchBlogPostsCount = async (category: string, sortingType: string): Promise<number> => {
    try {
        const params = new URLSearchParams()
        if (category !== '') {
            params.append('blogpost_categories.id', category)
        }
        if (sortingType !== '') {
            params.append('_sort', `publication_date:${sortingType}`)
        }
        const res = await fetch(`${API_URL}/count?${params.toString()}`)

        if (!res.ok) {
            throw new Error('An Error Occurred')
        }

        const count = await res.json()
        return count
    }
    catch (e) {
        throw new Error('An Error Occurred')
    }
}