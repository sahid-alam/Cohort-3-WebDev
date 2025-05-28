import { SidebarItem } from "./SidebarItem";
import { BrainIcon } from "../../icons/BrainIcon";
import { contentTypesConfig, ContentType } from "../../config/contentTypes";
import { contentTypeIcons } from "../../config/contentTypeIcons";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface SidebarProps {
    activeType: ContentType | "all";
    onFilterSelect: (type: ContentType | "all") => void;
    collapsed?: boolean;
    onToggleCollapse?: (collapsed: boolean) => void;
    counts?: Record<ContentType | "all", number>;
}

export const Sidebar = ({ activeType, onFilterSelect, collapsed: collapsedProp, onToggleCollapse, counts }: SidebarProps) => {
    const navigate = useNavigate();
    const [internalCollapsed, setInternalCollapsed] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const collapsed = collapsedProp !== undefined ? collapsedProp : internalCollapsed;

    const handleToggle = () => {
        const next = !collapsed;
        setInternalCollapsed(next);
        onToggleCollapse?.(next);
    };

    const fileUploadTypes: (ContentType | "all")[] = [
        ContentType.Image,
        ContentType.Video,
        ContentType.Document,
        ContentType.Audio
    ];

    const sidebarItems = [
        { label: "All Content", type: "all" as const, icon: contentTypeIcons.all },
        // non-upload types first
        ...contentTypesConfig
            .filter((item) => !fileUploadTypes.includes(item.value))
            .map((item) => ({
                label: item.label,
                type: item.value,
                icon: contentTypeIcons[item.value]
            })),
        // upload types later
        ...contentTypesConfig
            .filter((item) => fileUploadTypes.includes(item.value))
            .map((item) => ({
                label: item.label,
                type: item.value,
                icon: contentTypeIcons[item.value]
            }))
    ].filter((item) => {
        if (!searchTerm.trim()) return true;
        return item.label.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return(
        <div className={`h-screen fixed left-0 top-0 border-r border-gray-100 shadow-lg shadow-purple-100/50 flex flex-col bg-white/80 backdrop-blur-xl transition-all duration-200 overflow-hidden ${collapsed ? "w-20 pl-3" : "w-[19rem] pl-6"}`}>
            <div className="flex items-center justify-between mt-6 mb-4 pr-2">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                        <BrainIcon />
                    </div>
                    {!collapsed && (
                        <span className="text-2xl font-noto-sans font-bold text-purple-600 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            Brainly
                        </span>
                    )}
                </div>
                <button
                    type="button"
                    onClick={handleToggle}
                        className="p-2 rounded-lg hover:bg-purple-50 text-gray-500 hover:text-purple-700 transition-colors"
                        aria-label="Toggle sidebar"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`${collapsed ? "rotate-180" : ""} transition-transform duration-200`}
                        >
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                </button>
            </div>
            
            {/* Fixed search and label */}
            {!collapsed && (
                <div className="pb-3 mr-6">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Content Types
                    </div>
                    <div className="relative">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search types"
                            className="w-full rounded-full border border-gray-200 bg-white/90 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-300 shadow-sm"
                        />
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="absolute right-3 top-3 text-gray-400"
                        >
                            <circle cx="7" cy="7" r="5" />
                            <line x1="11" y1="11" x2="15" y2="15" />
                        </svg>
                    </div>
                </div>
            )}

            {/* Scrollable types only */}
            <div className="flex-1 min-h-0">
                <div className={`mr-6 space-y-2 ${collapsed ? "mr-1" : ""} h-full overflow-y-auto pr-4 sidebar-scroll pt-1`}>
                    {sidebarItems.map((item) => (
                        <SidebarItem
                            key={item.type}
                            text={item.label}
                            icon={item.icon}
                            active={activeType === item.type}
                            onClick={() => onFilterSelect(item.type)}
                            collapsed={collapsed}
                            count={counts?.[item.type]}
                            badgeText={fileUploadTypes.includes(item.type) ? "Upload coming soon" : undefined}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
