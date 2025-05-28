import type { ReactElement } from "react";

interface SidebarItemProps {
    text: string;
    icon: ReactElement;
    active?: boolean;
    onClick?: () => void;
    collapsed?: boolean;
    count?: number;
    badgeText?: string;
}

export const SidebarItem = ({ text, icon, active = false, onClick, collapsed = false, count, badgeText }: SidebarItemProps) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`w-full flex items-center ${collapsed ? "justify-center" : ""} p-3 rounded-xl transition-all duration-200 group hover:shadow-sm ${
                active
                    ? "bg-gradient-to-r from-purple-50 to-blue-50 shadow-md border border-purple-200/80 ring-2 ring-purple-200/70"
                    : "hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 border border-transparent hover:border-purple-100"
            }`}
        >
            <div className={`${collapsed ? "mr-0" : "mr-4"} transition-colors duration-200 p-2 rounded-lg ${
                active ? "bg-white shadow-sm text-purple-700" : "text-gray-600 group-hover:text-purple-600 group-hover:bg-white group-hover:shadow-sm"
            }`}>
                {icon}
            </div>
            {!collapsed && (
                <div className="flex-1 flex items-start justify-between gap-3">
                    <div className="flex flex-col text-left">
                        <span className={`font-medium transition-colors duration-200 ${
                            active ? "text-purple-800" : "text-gray-700 group-hover:text-purple-700"
                        }`}>
                            {text}
                        </span>
                        {badgeText && (
                            <span className="text-[11px] text-gray-400 mt-0.5">
                                {badgeText}
                            </span>
                        )}
                    </div>
                    {typeof count === "number" && (
                        <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${
                            active ? "bg-white text-purple-700" : "bg-gray-100 text-gray-700 group-hover:bg-white group-hover:text-purple-700"
                        }`}>
                            {count}
                        </span>
                    )}
                </div>
            )}
        </button>
    );
};
