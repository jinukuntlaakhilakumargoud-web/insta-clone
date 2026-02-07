import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Stories } from './components/Stories';
import { Post } from './components/Post';
import { CreatePostModal } from './components/CreatePostModal';
import { Suggestions } from './components/Suggestions';
import { INITIAL_POSTS, MOCK_STORIES, CURRENT_USER } from './constants';
import { Post as PostType } from './types';
import { Heart, MessageCircle } from 'lucide-react';

export default function App() {
  const [posts, setPosts] = useState<PostType[]>(INITIAL_POSTS);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handlePostCreated = (newPost: PostType) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
      {/* Navigation */}
      <Sidebar onCreateClick={() => setIsCreateModalOpen(true)} />

      {/* Main Content Area */}
      <div className="flex-1 flex justify-center md:ml-[72px] xl:ml-[245px]">
        
        {/* Feed Container */}
        <div className="w-full max-w-[630px] pt-4 md:pt-8 px-0 sm:px-4 pb-20 md:pb-0">
          
          {/* Mobile Top Bar */}
          <div className="md:hidden flex justify-between items-center px-4 mb-2 sticky top-0 bg-black z-30 py-2 border-b border-gray-800">
             <h1 className="font-serif text-xl italic">InstaGen</h1>
             <div className="flex gap-4">
                 <Heart size={24} />
                 <MessageCircle size={24} />
             </div>
          </div>

          <Stories stories={MOCK_STORIES} currentUserAvatar={CURRENT_USER.avatar} />
          
          <div className="flex flex-col gap-2">
            {posts.map(post => (
              <Post key={post.id} post={post} />
            ))}
          </div>

          {/* End of Feed */}
          <div className="flex flex-col items-center justify-center py-12 text-center">
             <div className="w-16 h-16 rounded-full border-2 border-green-500 flex items-center justify-center mb-4">
                 <svg aria-label="You've completely caught up" className="" fill="rgb(34, 197, 94)" height="48" role="img" viewBox="0 0 96 96" width="48"><title>You've completely caught up</title><circle cx="48" cy="48" fill="none" r="47" stroke="currentColor" strokeMiterlimit="10" strokeWidth="2"></circle><path d="M23.5 48.5L38.5 63.5L72.5 29.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
             </div>
             <h2 className="text-xl font-semibold mb-2">You're all caught up</h2>
             <p className="text-gray-500 text-sm">You've seen all new posts from the past 3 days.</p>
             <button className="text-blue-500 font-semibold text-sm mt-4 hover:text-white">View older posts</button>
          </div>
        </div>

        {/* Right Sidebar Suggestions */}
        <Suggestions />
      </div>

      {/* Create Modal */}
      {isCreateModalOpen && (
        <CreatePostModal 
          onClose={() => setIsCreateModalOpen(false)} 
          onPostCreated={handlePostCreated}
        />
      )}
    </div>
  );
}
