import { useState } from "react";
import { Button } from "../ui/Button";
import { ShareIcon } from "../../icons/Share";
import { CopyIcon } from "../../icons/CopyIcon"; // You'll need to create this icon
import { CheckIcon } from "../../icons/CheckIcon"; // You'll need to create this icon

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareUrl: string;
  username?: string;
}

export function ShareModal({ isOpen, onClose, shareUrl, username }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fullShareUrl = `${window.location.origin}/brain/${shareUrl}`;

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(fullShareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = fullShareUrl;
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackErr) {
        console.error('Fallback copy failed: ', fallbackErr);
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-500/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        {/* Header */}
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-xl flex items-center justify-center mr-4">
            <ShareIcon size="md" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Share Your Brain</h2>
            <p className="text-sm text-gray-600">
              {username ? `Share ${username}'s brain` : "Share your collection"}
            </p>
          </div>
        </div>

        {/* Share URL */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Shareable Link
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={fullShareUrl}
              readOnly
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-mono text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-400"
            />
            <Button
              startIcon={copied ? <CheckIcon size="sm" /> : <CopyIcon size="sm" />}
              variants={copied ? "success" : "secondary"}
              text={copied ? "Copied!" : "Copy"}
              size="sm"
              onClick={handleCopyToClipboard}
            />
          </div>
        </div>

        {/* Info */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <div className="w-5 h-5 rounded-full bg-purple-200 flex items-center justify-center mr-3 mt-0.5">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
            </div>
            <div>
              <p className="text-sm text-purple-800 font-medium mb-1">
                Anyone with this link can view your brain
              </p>
              <p className="text-xs text-purple-600">
                They'll be able to see all your saved content but won't be able to edit or delete anything.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variants="secondary"
            text="Close"
            size="md"
            onClick={onClose}
            className="flex-1"
          />
          <Button
            startIcon={<ShareIcon size="sm" />}
            variants="primary"
            text="Copy & Close"
            size="md"
            onClick={() => {
              handleCopyToClipboard();
              setTimeout(() => onClose(), 1000);
            }}
            className="flex-1"
          />
        </div>
      </div>
    </div>
  );
}