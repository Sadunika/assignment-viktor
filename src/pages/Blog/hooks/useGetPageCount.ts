import { useEffect, useState } from "react"
import { fetchBlogPostsCount } from "../services/blogPostsService"
import { toast } from "react-toastify"
import { BLOGS_LIMIT_PER_PAGE } from "../constants"


export const useGetPageCount = (category: string, sortingType: string) => {
    const [pagesCount, setPagesCount] = useState<number>(0)

    useEffect(() => {

        const getPostsCount = async () => {
            try {
                //Get blogs count from API and calculate the number of pages that should be displayed on pagination
                const postsCount = await fetchBlogPostsCount(category, sortingType)
                const pageCount = Math.ceil(postsCount / BLOGS_LIMIT_PER_PAGE);
                setPagesCount(pageCount)
            } catch (error) {
                //Display static error message if any error occurred
                toast.error('An error occurred')
                setPagesCount(0)
            }
        }

        getPostsCount()
    }, [category, sortingType])

    return { pagesCount }

}