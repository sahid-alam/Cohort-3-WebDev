import { CrossIcon } from "../../icons/CrossIcon"
import { Input } from "./Input";
import { Button } from "./Button";
import { useRef, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useContentContext } from "../../context/ContentContext";
import { contentTypesConfig, ContentType } from "../../config/contentTypes";
import { contentTypeIcons } from "../../config/contentTypeIcons";

interface CreateContentModalProps {
    open: boolean;
    onClose: () => void;
}

// Controlled component
export const CreateContentModal = ({ open, onClose }: CreateContentModalProps) => {
    const { fetchdata } = useContentContext();
    const titleRef = useRef<HTMLInputElement>(null)
    const linkRef = useRef<HTMLInputElement>(null)
    const [type, setType] = useState<ContentType>(ContentType.Text)

    const comingSoonTypes: ContentType[] = [
        ContentType.Image,
        ContentType.Video,
        ContentType.Document,
        ContentType.Audio
    ];

    async function addContent() {
        const title = titleRef.current?.value
        const link = linkRef.current?.value

        if (!title || !link) {
            alert('Please fill in all fields')
            return
        }

        try {
            await axiosInstance.post('/api/v1/content', {
                title,
                link,
                type
            })
            await fetchdata()
            onClose();
        } catch (err) {
            console.error('Error adding content:', err)
            alert('Failed to add content. Please try again.')
        }
    }

    return <div>
        {open && <div className="w-screen h-screen top-0 left-0 fixed bg-slate-900/70 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="bg-white/95 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-gray-100 min-w-96 max-w-md mx-4">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-gray-800">Add Content</h2>
                    <div onClick={onClose} className="cursor-pointer p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <CrossIcon />
                    </div>
                </div>

                {/* Form */}
                <div className="space-y-4">
                    <Input reference={titleRef} placeholder="Enter title" variant="gradient" label="Title" />
                    <Input reference={linkRef} placeholder="Enter link or content" variant="gradient" label="Link or Text" />
                </div>

                {/* Type Selection */}
                <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">Content Type</label>
                    <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                        {[...contentTypesConfig]
                          .sort((a, b) => {
                            const aSoon = comingSoonTypes.includes(a.value);
                            const bSoon = comingSoonTypes.includes(b.value);
                            if (aSoon === bSoon) return 0;
                            return aSoon ? 1 : -1; // move coming soon to bottom
                          })
                          .map((item) => {
                            const isComingSoon = comingSoonTypes.includes(item.value);
                            return (
                            <button
                                type="button"
                                key={item.value}
                                onClick={() => !isComingSoon && setType(item.value)}
                                disabled={isComingSoon}
                                className={`text-left p-3 rounded-xl border transition-all duration-200 flex gap-3 items-start ${
                                    type === item.value
                                        ? "border-purple-300 bg-purple-50 shadow-sm"
                                        : "border-gray-200 hover:border-purple-200 hover:bg-purple-50/50"
                                } ${isComingSoon ? "opacity-60 cursor-not-allowed" : ""}`}
                            >
                                <div className={`p-2 rounded-lg bg-white shadow-sm ${item.color}`}>
                                    {contentTypeIcons[item.value]}
                                </div>
                                <div>
                                    <p className="font-medium text-gray-800">{item.label}</p>
                                    <p className="text-xs text-gray-600">{item.description}</p>
                                    {isComingSoon && (
                                      <p className="text-[11px] text-gray-400 mt-1">Upload coming soon</p>
                                    )}
                                </div>
                            </button>
                          );
                        })}
                    </div>
                </div>

                {/* Add Button */}
                <div className="mt-8">
                    <Button 
                        onClick={addContent} 
                        variants="primary" 
                        size="md" 
                        text="Add Content" 
                        fullWidth={true} 
                    />
                </div>
            </div>
        </div>}
    </div>
}
