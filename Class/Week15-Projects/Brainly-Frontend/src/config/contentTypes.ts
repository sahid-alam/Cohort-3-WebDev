export enum ContentType {
    Text = 'text',
    Document = 'document',
    Image = 'image',
    Video = 'video',
    Link = 'link',
    Youtube = 'youtube',
    Twitter = 'twitter',
    Article = 'article',
    Audio = 'audio',
    Reddit = 'reddit',
    Notion = 'notion',
    Github = 'github',
    Medium = 'medium',
    Book = 'book',
    Podcast = 'podcast',
    Course = 'course'
}

export interface ContentTypeConfig {
    value: ContentType;
    label: string;
    description: string;
    color: string;
}

export const contentTypesConfig: ContentTypeConfig[] = [
    {
        value: ContentType.Text,
        label: 'Text',
        description: 'Save notes, snippets, and plain text',
        color: 'text-gray-600'
    },
    {
        value: ContentType.Document,
        label: 'Document',
        description: 'PDFs, Word docs, and files',
        color: 'text-blue-600'
    },
    {
        value: ContentType.Image,
        label: 'Image',
        description: 'Photos, screenshots, and graphics',
        color: 'text-pink-600'
    },
    {
        value: ContentType.Video,
        label: 'Video',
        description: 'Video files and recordings',
        color: 'text-purple-600'
    },
    {
        value: ContentType.Link,
        label: 'Link',
        description: 'Web links and bookmarks',
        color: 'text-indigo-600'
    },
    {
        value: ContentType.Youtube,
        label: 'YouTube',
        description: 'YouTube videos and playlists',
        color: 'text-red-600'
    },
    {
        value: ContentType.Twitter,
        label: 'Twitter',
        description: 'Tweets and Twitter threads',
        color: 'text-sky-500'
    },
    {
        value: ContentType.Article,
        label: 'Article',
        description: 'Blog posts and articles',
        color: 'text-green-600'
    },
    {
        value: ContentType.Audio,
        label: 'Audio',
        description: 'Audio files and recordings',
        color: 'text-yellow-600'
    },
    {
        value: ContentType.Reddit,
        label: 'Reddit',
        description: 'Reddit posts and discussions',
        color: 'text-orange-600'
    },
    {
        value: ContentType.Notion,
        label: 'Notion',
        description: 'Notion pages and databases',
        color: 'text-gray-800'
    },
    {
        value: ContentType.Github,
        label: 'GitHub',
        description: 'Repos, issues, and pull requests',
        color: 'text-gray-900'
    },
    {
        value: ContentType.Medium,
        label: 'Medium',
        description: 'Medium articles and stories',
        color: 'text-green-700'
    },
    {
        value: ContentType.Book,
        label: 'Book',
        description: 'Book references and reviews',
        color: 'text-amber-700'
    },
    {
        value: ContentType.Podcast,
        label: 'Podcast',
        description: 'Podcast episodes and shows',
        color: 'text-violet-600'
    },
    {
        value: ContentType.Course,
        label: 'Course',
        description: 'Online courses and tutorials',
        color: 'text-cyan-600'
    }
];
