import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "./AuthContext";
import { ContentType } from "../config/contentTypes";

export interface ContentItem {
  _id: string;
  title: string;
  link: string;
  type: ContentType;
}

interface ContentContextType {
  contents: ContentItem[];
  fetchdata: () => Promise<void>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [contents, setContents] = useState<ContentItem[]>([]);
  const { isAuthenticated } = useAuth();

  const fetchdata = async () => {
    // Don't fetch if not authenticated
    if (!isAuthenticated) {
      return;
    }

    try {
      const response = await axiosInstance.get('/api/v1/content');
      setContents(response.data.content);
    } catch (err) {
      console.error("Error fetching data:", err);
      // Don't throw - axios interceptor handles auth errors
    }
  };

  useEffect(() => {
    // Only fetch if authenticated
    if (isAuthenticated) {
      fetchdata();
    }
  }, [isAuthenticated]);

  return (
    <ContentContext.Provider value={{ contents, fetchdata }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContentContext = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContentContext must be used within a ContentProvider");
  }
  return context;
};
