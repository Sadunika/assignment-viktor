import { useCallback, useState } from "react"
import { useGetBlogPosts } from "../hooks/useGetBlogPosts"
import { CircularProgress, Pagination, Grid, Stack } from "@mui/material"
import { useGetPageCount } from "../hooks/useGetPageCount"
import { Card } from './Card'
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import { BLOG_POST_CATEGORIES, SORTING_TYPES } from "../constants"
import { useSearchParams } from "react-router-dom";

export const BlogPosts = () => {
    const [page, setPage] = useState<number>(1)
    const [category, setCategory] = useState<string>('')
    const [sortingType, setSortingType] = useState<string>('')

    const [searchParams, setSearchParams] = useSearchParams();

    //Get blog posts including filtering and sorting
    const { blogPosts, loading } = useGetBlogPosts(page, category, sortingType)

    //Get page count for pagination
    const { pagesCount } = useGetPageCount(category, sortingType)

    const changePage = useCallback((page: number) => {
        setPage(page)
    }, [])

    const filterByCategory = (event: SelectChangeEvent) => {
        const selectedCategory = event.target.value as string
        setPage(1)
        setCategory(selectedCategory);

        //Set search parameters in URL
        searchParams.set("categoryId", selectedCategory !== '' ? selectedCategory : 'all');
        setSearchParams(searchParams);

    };

    const sortByType = (event: SelectChangeEvent) => {
        const selectedType = event.target.value as string
        setPage(1)
        setSortingType(selectedType);

        //Set search parameters in URL
        searchParams.set("sortOrderByPublicationDate", selectedType !== '' ? selectedType : 'none');
        setSearchParams(searchParams);
    };

    return (
        <>
            {loading ?
                <CircularProgress />
                :
                <>
                    <Stack direction='row' spacing={4}>
                        <FormControl sx={{ minWidth: '400px' }}>
                            <InputLabel id="filter-by-categoryt-label">Filter By Category</InputLabel>
                            <Select
                                id="filter-by-categoryt"
                                value={category}
                                label="Filter By Category"
                                onChange={filterByCategory}
                            >
                                {BLOG_POST_CATEGORIES.map(category => <MenuItem value={category.id}>{category.label}</MenuItem>)}
                            </Select>
                        </FormControl>

                        <FormControl sx={{ minWidth: '400px' }}>
                            <InputLabel id="sorting-label">Sort By Publication Date</InputLabel>
                            <Select
                                id="sorting"
                                value={sortingType}
                                label="Sort By Publication Date"
                                onChange={sortByType}
                            >
                                {SORTING_TYPES.map(type => <MenuItem value={type.id}>{type.label}</MenuItem>)}
                            </Select>
                        </FormControl>
                    </Stack>

                    <Grid container spacing={4}>
                        {blogPosts.map(post =>
                            <Grid size={{ xs: 12, md: 3 }} sx={{ display: 'flex' }}>
                                <Card post={post} />
                            </Grid>
                        )}
                    </Grid>

                    <Pagination
                        onChange={(_, page) => changePage(page)}
                        page={page}
                        count={pagesCount}
                        color="primary"
                        size="large"
                        shape="rounded" />
                </>
            }
        </>
    )
}