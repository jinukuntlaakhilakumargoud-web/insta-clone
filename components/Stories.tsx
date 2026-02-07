import React from 'react';
import { Story } from '../types';
import { Plus } from 'lucide-react';

interface StoriesProps {
  stories: Story[];
  currentUserAvatar: string;
}

export const Stories: React.FC<StoriesProps> = ({ stories, currentUserAvatar }) => {
  return (
    <div className="w-full flex gap-4 overflow-x-auto no-scrollbar py-4 mb-4">
       {/* My Story */}
       <div className="flex flex-col items-center gap-1 min-w-[64px] cursor-pointer">
        <div className="relative w-16 h-16">
            <div className="w-16 h-16 rounded-full p-[2px] bg-gray-800">
                <img src={currentUserAvatar} alt="My Story" className="w-full h-full rounded-full object-cover border-2 border-black" />
            </div>
            <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-0.5 border-2 border-black">
                <Plus size={14} className="text-white" />
            </div>
        </div>
        <span className="text-xs text-gray-400 truncate w-16 text-center">Your story</span>
      </div>

      {stories.map((story) => (
        <div key={story.id} className="flex flex-col items-center gap-1 min-w-[64px] cursor-pointer">
          <div className={`w-16 h-16 rounded-full p-[2px] ${story.hasUnseen ? 'bg-gradient-to-tr from-yellow-400 to-purple-600' : 'bg-gray-700'}`}>
            <div className="w-full h-full rounded-full border-2 border-black overflow-hidden bg-black">
                <img src={story.user.avatar} alt={story.user.username} className="w-full h-full object-cover" />
            </div>
          </div>
          <span className="text-xs text-white truncate w-16 text-center">{story.user.username}</span>
        </div>
      ))}
    </div>
  );
};
