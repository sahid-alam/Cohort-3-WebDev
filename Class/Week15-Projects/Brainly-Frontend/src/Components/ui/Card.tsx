import axios from "axios";
import { useEffect } from "react";
import { DeleteIcon } from "../../icons/DeleteIcon";
import { ShareIcon } from "../../icons/Share";
import { useContentContext } from "../../context/ContentContext";
import { BackendUrl } from "../../Config";
import { contentTypesConfig, ContentType } from "../../config/contentTypes";
import { contentTypeIcons } from "../../config/contentTypeIcons";

interface cardProps {
    title: string;
    link: string;
    type: ContentType;
    id: string;
    isShared?: boolean; // New prop to indicate if this is a shared view
}

export function Card({ title, link, type, id, isShared = false }: cardProps) {

  const getDomainFromUrl = (url: string) => {
    try {
      const hostname = new URL(url).hostname;
      return hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  };

  const getVideoId = (link: string) => {
    // Extract YouTube video id from common URL formats
    const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = link.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getVideoId(link);

  const { fetchdata } = useContentContext();

  const domain = getDomainFromUrl(link);
  const isGenericPreview = ![
    ContentType.Youtube,
    ContentType.Twitter,
    ContentType.Image,
    ContentType.Document,
    ContentType.Text
  ].includes(type);

  const handleDelete = async (contentId: string) => {
    // Don't allow delete in shared view
    if (isShared) return;
    
    try {
      const res = await axios.delete(`${BackendUrl}/api/v1/content`, {
        headers: {
          "Authorization": localStorage.getItem("token") || ""
        },
        data: {
          contentId
        }
      });

      if (res.status === 200) {
        fetchdata();
      }
    } catch (err) {
      console.error('Error deleting item:', err);
    }

    fetchdata();
  };

  const typeLabel = contentTypesConfig.find((c) => c.value === type)?.label || type;

  // Load Reddit embed script once and re-init when Reddit card renders
  useEffect(() => {
    if (type !== ContentType.Reddit) return;
    const existing = document.getElementById("reddit-embed-script");
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://embed.reddit.com/widgets.js";
      script.async = true;
      script.id = "reddit-embed-script";
      document.body.appendChild(script);
      return;
    }
    // If script already present, trigger re-init
    if ((window as any).__redditEmbed?.init) {
      (window as any).__redditEmbed.init();
    }
  }, [type, link]);

  // Load Twitter embed script once and re-init when Twitter card renders
  useEffect(() => {
    if (type !== ContentType.Twitter) return;
    const existing = document.getElementById("twitter-wjs");
    if (!existing) {
      const script = document.createElement("script");
      script.id = "twitter-wjs";
      script.src = "https://platform.twitter.com/widgets.js";
      script.async = true;
      document.body.appendChild(script);
      return;
    }
    if ((window as any).twttr?.widgets?.load) {
      (window as any).twttr.widgets.load();
    }
  }, [type, link]);

  return (
    <div className="group">
      <div className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 max-w-96 min-h-48 min-w-72 hover:shadow-xl hover:shadow-purple-100/50 transition-all duration-300 hover:scale-[1.02] hover:border-purple-200">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center font-noto-sans">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center mr-3">
              <div className="text-purple-600">
                {contentTypeIcons[type]}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                {typeLabel}
              </p>
              <h3 className="font-semibold text-gray-800 truncate max-w-48">{title}</h3>
            </div>
          </div>
          
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="p-2 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer">
              <a href={link} target="_blank" rel="noopener noreferrer">
                <ShareIcon size="md" />
              </a>
            </div>
            {/* Only show delete button if not in shared view */}
            {!isShared && (
              <div className="p-2 hover:bg-red-50 rounded-lg transition-colors cursor-pointer text-red-500" onClick={() => handleDelete(id)}>
                <DeleteIcon size="md" />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="rounded-xl overflow-hidden bg-gray-50">
            {type === ContentType.Youtube && videoId && (
              <iframe
                className="w-full h-48 rounded-xl"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            )}

            {type === ContentType.Youtube && !videoId && (
              <div className="p-4 text-sm text-red-600">
                Invalid YouTube link. Please check the URL.
              </div>
            )}

            {type === ContentType.Twitter && (
              <div className="p-3 bg-white">
                <blockquote
                  className="twitter-tweet"
                  data-media-max-width="560"
                >
                  <a href={link.replace("x.com", "twitter.com")}>{title}</a>
                </blockquote>
              </div>
            )}

            {type === ContentType.Reddit && (
              <div className="p-3 bg-white">
                <blockquote className="reddit-embed-bq" data-embed-height="740" style={{ height: "480px" }}>
                  <a href={link}>{title}</a>
                </blockquote>
              </div>
            )}

            {type === ContentType.Image && (
              <div className="bg-white p-2">
                <img
                  src={link}
                  alt={title}
                  className="w-full max-h-64 object-contain rounded-lg border border-gray-100"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="p-2">
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 hover:text-purple-900"
                  >
                    <ShareIcon size="md" />
                    Open
                  </a>
                </div>
              </div>
            )}

            {type === ContentType.Document && (
              <div className="p-4 space-y-3">
                {link.toLowerCase().includes(".pdf") ? (
                  <iframe
                    src={link}
                    className="w-full h-64 rounded-lg border border-gray-200"
                    title={title}
                  />
                ) : (
                  <div className="text-sm text-gray-700 break-words bg-white p-3 rounded-lg border border-gray-100">
                    {link}
                  </div>
                )}
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 hover:text-purple-900"
                >
                  <ShareIcon size="md" />
                  Open
                </a>
              </div>
            )}

            {type !== ContentType.Twitter && type !== ContentType.Youtube && type !== ContentType.Image && type !== ContentType.Document && type !== ContentType.Reddit && (
              <div className="p-4 space-y-3 bg-white">
                {isGenericPreview && domain && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 uppercase">
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                      alt={domain}
                      className="w-5 h-5 rounded"
                      loading="lazy"
                    />
                    <span>{domain}</span>
                  </div>
                )}
                <div className="text-sm text-gray-700 break-words bg-gray-50 rounded-lg p-3">
                  {link}
                </div>
                {type !== ContentType.Text && (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 hover:text-purple-900"
                  >
                    <ShareIcon size="md" />
                    Open
                  </a>
                )}
              </div>
            )}
        </div>

        {/* Shared indicator */}
        {isShared && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-center">
              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full flex items-center">
                <ShareIcon size="md" />
                Shared Content
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
