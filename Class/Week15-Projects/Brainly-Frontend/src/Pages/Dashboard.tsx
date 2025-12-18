import { Button } from "../Components/ui/Button";
import { PlusIcon } from "../icons/Plus";
import { ShareIcon } from "../icons/Share";
import { Card } from "../Components/ui/Card";
import { CreateContentModal } from "../Components/ui/CreateContentModal";
import { ShareModal } from "../Components/ui/ShareModel";
import { useState } from "react";
import { Sidebar } from "../Components/ui/Sidebar";
import { useContentContext } from "../context/ContentContext";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";
import { ContentType } from "../config/contentTypes";
import { useMemo } from "react";
import { useEffect } from "react";

export function Dashboard() {
  const [modalOpen, setModelOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [isSharing, setIsSharing] = useState(false);
  const [filterType, setFilterType] = useState<ContentType | "all">("all");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [contentSearch, setContentSearch] = useState("");
  const { contents } = useContentContext();
  const { logout } = useAuth();

  const counts = useMemo(() => {
    const map: Record<ContentType | "all", number> = {
      all: contents.length,
      text: 0,
      document: 0,
      image: 0,
      video: 0,
      link: 0,
      youtube: 0,
      twitter: 0,
      article: 0,
      audio: 0,
      reddit: 0,
      notion: 0,
      github: 0,
      medium: 0,
      book: 0,
      podcast: 0,
      course: 0
    };
    contents.forEach((item) => {
      const key = item.type as ContentType;
      if (map[key] !== undefined) {
        map[key] += 1;
      }
    });
    return map;
  }, [contents]);

  const filteredContents = useMemo(() => {
    const byType = filterType === "all"
      ? contents
      : contents.filter((item) => item.type === filterType);
    if (!contentSearch.trim()) return byType;
    const term = contentSearch.toLowerCase();
    return byType.filter((item) => item.title.toLowerCase().includes(term));
  }, [contents, filterType, contentSearch]);

  const handleShareBrain = async () => {
    setIsSharing(true);
    try {
      const response = await axiosInstance.post('/api/v1/brain/share', {
        share: true
      });

      const hash = response.data.hash;
      setShareUrl(hash);
      setShareModalOpen(true);
    } catch (error) {
      console.error("Error sharing brain:", error);
      alert('Failed to share brain')
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <Sidebar
        activeType={filterType}
        onFilterSelect={setFilterType}
        collapsed={sidebarCollapsed}
        onToggleCollapse={setSidebarCollapsed}
        counts={counts}
      />
      {/* main section */}
      <div
        className="p-8 pt-10 min-h-screen transition-all duration-200"
        style={{ marginLeft: sidebarCollapsed ? "4.5rem" : "19rem" }}
      >
  <CreateContentModal open={modalOpen} onClose={() => setModelOpen(false)} />
        <ShareModal 
          isOpen={shareModalOpen} 
          onClose={() => setShareModalOpen(false)} 
          shareUrl={shareUrl}
          username="Your" // You can get this from user context if available
        />
        
        {/* Header Section */}
        <div className="mb-4 sticky top-0 z-30 backdrop-blur-md bg-white/70 border-b border-gray-200/70 shadow-sm rounded-2xl mx-1">
          <div className="flex flex-wrap gap-4 items-center justify-between px-5 py-3">
            <div className="min-w-[240px]">
              <h1 className="text-3xl font-bold text-gray-800 leading-tight">Your Brain</h1>
              <p className="text-gray-600">Organize and access your saved content</p>
            </div>
            <div className="flex-1 flex flex-wrap items-center gap-3 min-w-[340px] justify-end">
              <div className="relative flex-1 min-w-[260px] max-w-xl">
                <input
                  type="text"
                  value={contentSearch}
                  onChange={(e) => setContentSearch(e.target.value)}
                  placeholder="Search content by title"
                  className="w-full h-11 rounded-full border border-gray-200 bg-gray-50 px-5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-300 shadow-sm"
                />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute right-4 top-2.5 text-gray-400"
                >
                  <circle cx="8" cy="8" r="6" />
                  <line x1="13" y1="13" x2="17" y2="17" />
                </svg>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  startIcon={<PlusIcon size="md" />}
                  variants="secondary"
                  text="Add Content"
                  size="sm"
                  onClick={() => {setModelOpen(true)}}
                />
                <Button
                  startIcon={<ShareIcon size="sm" />}
                  variants="primary"
                  text={isSharing ? "Sharing..." : "Share Brain"}
                  size="sm"
                  onClick={handleShareBrain}
                  disabled={isSharing}
                />
                <Button
                  variants="secondary"
                  text="Logout"
                  size="sm"
                  onClick={logout}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="masonry masonry-2">
          { filteredContents.map( ({title, type, link, _id}) => 
            <div key={_id} className="masonry-item">
              <Card 
                id = {_id}
                title={title}
                type={type}
                link={link}
              />
            </div>
           )}
        </div>

        {/* Empty State */}
        {filteredContents.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                <PlusIcon size="md" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No content yet</h3>
            <p className="text-gray-500 mb-6 max-w-md">Start building your second brain by adding your first piece of content</p>
            <Button
              startIcon={<PlusIcon size="md" />}
              variants="primary"
              text="Add Your First Content"
              size="md"
              onClick={() => {setModelOpen(true)}}
            />
          </div>
        )}
      </div>
    </div>
  );
}
