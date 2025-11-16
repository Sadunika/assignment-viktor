import { Card as MUICard, CardContent, Typography, CardActions, Button, Stack, Avatar } from "@mui/material"
import type { BlogPost } from "../types"
import { ArrowForward } from "@mui/icons-material"

type Props = {
    post: BlogPost
}

export const Card = (props: Props) => {
    const { id, publication_date, author, title, intro } = props.post

    return (
        <MUICard key={id} variant='outlined' sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <CardContent sx={{ flexGrow: 1 }}>
                <Stack direction='column' spacing={6}>
                    <Typography variant='subtitle2' color='textSecondary'>
                        {publication_date}
                    </Typography>
                    <Stack direction='column' spacing={2}>
                        <Stack direction='row' spacing={2} alignItems='center'>
                            <Avatar sx={{ bgcolor: 'rgb(110, 113, 145)' }}>{author?.full_name?.charAt(0)}</Avatar>
                            <Typography variant='body2'>
                                {`By ${author?.full_name}`}
                            </Typography>
                        </Stack>

                        <Typography variant='h5' fontWeight='bold'>{title}</Typography>
                        <Typography variant='body2'>
                            {intro}
                        </Typography>
                    </Stack>
                </Stack>
            </CardContent>
            <CardActions sx={{ justifyContent: 'flex-end' }}>
                <Button size="small" variant='text' sx={{ textTransform: 'none' }}>Read more <ArrowForward sx={{ fontSize: 14 }} /></Button>
            </CardActions>
        </MUICard>
    )
}