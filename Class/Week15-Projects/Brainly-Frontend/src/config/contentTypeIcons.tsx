import type { ReactElement } from "react";
import { AllIcon } from "../icons/AllIcon";
import { ArticleIcon } from "../icons/ArticleIcon";
import { AudioIcon } from "../icons/AudioIcon";
import { BookIcon } from "../icons/BookIcon";
import { CourseIcon } from "../icons/CourseIcon";
import { DocumentIcon } from "../icons/DocumentIcon";
import { GithubIcon } from "../icons/GithubIcon";
import { ImageIcon } from "../icons/ImageIcon";
import { LinkIcon } from "../icons/LinkIcon";
import { MediumIcon } from "../icons/MediumIcon";
import { NotionIcon } from "../icons/NotionIcon";
import { PodcastIcon } from "../icons/PodcastIcon";
import { RedditIcon } from "../icons/RedditIcon";
import { TextIcon } from "../icons/TextIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { VideoIcon } from "../icons/VideoIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { ContentType } from "./contentTypes";

export const contentTypeIcons: Record<ContentType | 'all', ReactElement> = {
  all: <AllIcon />,
  [ContentType.Text]: <TextIcon />,
  [ContentType.Document]: <DocumentIcon />,
  [ContentType.Image]: <ImageIcon />,
  [ContentType.Video]: <VideoIcon />,
  [ContentType.Link]: <LinkIcon />,
  [ContentType.Youtube]: <YoutubeIcon />,
  [ContentType.Twitter]: <TwitterIcon />,
  [ContentType.Article]: <ArticleIcon />,
  [ContentType.Audio]: <AudioIcon />,
  [ContentType.Reddit]: <RedditIcon />,
  [ContentType.Notion]: <NotionIcon />,
  [ContentType.Github]: <GithubIcon />,
  [ContentType.Medium]: <MediumIcon />,
  [ContentType.Book]: <BookIcon />,
  [ContentType.Podcast]: <PodcastIcon />,
  [ContentType.Course]: <CourseIcon />
};
