import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Card } from "../Components/ui/Card";
import { BackendUrl } from "../Config";
import { ShareIcon } from "../icons/Share";
import { BrainIcon } from "../icons/BrainIcon"; 
import { ContentType } from "../config/contentTypes";

interface SharedContent {
  _id: string;
  title: string;
  type: ContentType;
  link: string;
}

interface SharedBrainData {
  username: string;
  content: SharedContent[];
}

export function SharedBrain() {
  const { shareLink } = useParams<{ shareLink: string }>();
  const [brainData, setBrainData] = useState<SharedBrainData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSharedBrain = async () => {
      if (!shareLink) {
        setError("Invalid share link");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${BackendUrl}/api/v1/brain/share/${shareLink}`);
        setBrainData(response.data);
      } catch (err: any) {
        console.error("Error fetching shared brain:", err);
        setError(err.response?.data?.message || "Failed to load shared brain");
      } finally {
        setLoading(false);
      }
    };

    fetchSharedBrain();
  }, [shareLink]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading shared brain...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center max-w-md mx-4">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <div className="w-12 h-12 bg-red-200 rounded-full flex items-center justify-center">
              <span className="text-red-600 text-2xl">!</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Brain Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <a 
            href="/" 
            className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mr-4">
              <BrainIcon />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {brainData?.username}'s Brain
              </h1>
              <p className="text-gray-600 flex items-center">
                <div className="mr-2">
                <ShareIcon size="sm"  />
                Shared collection • {brainData?.content.length || 0} items
                </div>
              </p>
            </div>
          </div>
          
          {/* Info Banner */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <ShareIcon size="sm" />
              </div>
              <div>
                <p className="font-medium text-gray-800">
                  You're viewing a shared brain
                </p>
                <p className="text-sm text-gray-600">
                  This is a read-only view of {brainData?.username}'s saved content collection
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        {brainData?.content && brainData.content.length > 0 ? (
          <div className="flex flex-wrap gap-6">
            {brainData.content.map((item) => (
              <Card
                key={item._id}
                id={item._id}
                title={item.title}
                type={item.type}
                link={item.link}
                isShared={true} // Add this prop to disable delete functionality
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                <BrainIcon />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No content shared yet
            </h3>
            <p className="text-gray-500 max-w-md">
              {brainData?.username} hasn't added any content to their brain yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
