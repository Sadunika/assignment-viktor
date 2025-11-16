import { Stack, Typography, Box } from "@mui/material"
import { BlogPosts } from "./components/BlogPosts"

export const Blog = () => {
    return (
        <Box padding={4}>
            <Stack direction='column' alignItems='center' spacing={3}>
                <Typography variant='h2' fontWeight='bold'>VIKTOR Blog</Typography>
                <BlogPosts />
            </Stack>
        </Box>
    )
}