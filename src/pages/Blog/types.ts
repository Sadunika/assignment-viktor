export type BlogPost = {
    id: number,
    title: string,
    author?: Author,
    intro: string,
    body: string;
    publication_date: string
}

type Author = {
    full_name?: string
}