import React from 'react';
import { User } from '../types';
import { CURRENT_USER } from '../constants';

export const Suggestions: React.FC = () => {
  const suggestions: User[] = [
    { id: '101', username: 'tech_insider', avatar: 'https://picsum.photos/id/4/200/200' },
    { id: '102', username: 'nature_lover', avatar: 'https://picsum.photos/id/11/200/200' },
    { id: '103', username: 'art_gallery', avatar: 'https://picsum.photos/id/22/200/200' },
    { id: '104', username: 'travel_bug', avatar: 'https://picsum.photos/id/33/200/200', isVerified: true },
  ];

  return (
    <div className="hidden lg:block w-[320px] pt-8 pl-10 pr-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <img src={CURRENT_USER.avatar} alt="me" className="w-11 h-11 rounded-full object-cover" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white">{CURRENT_USER.username}</span>
            <span className="text-sm text-gray-500">Creative Mind</span>
          </div>
        </div>
        <button className="text-xs font-semibold text-blue-500 hover:text-white">Switch</button>
      </div>

      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-semibold text-gray-500">Suggested for you</span>
        <button className="text-xs font-semibold text-white hover:text-gray-400">See All</button>
      </div>

      <div className="flex flex-col gap-3">
        {suggestions.map((user) => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={user.avatar} alt={user.username} className="w-9 h-9 rounded-full object-cover" />
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                   <span className="text-sm font-semibold text-white">{user.username}</span>
                   {user.isVerified && (
                     <svg aria-label="Verified" fill="rgb(0, 149, 246)" height="10" role="img" viewBox="0 0 40 40" width="10"><title>Verified</title><path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.681 9.18-9.28Z" fillRule="evenodd"></path></svg>
                   )}
                </div>
                <span className="text-xs text-gray-500">Suggested for you</span>
              </div>
            </div>
            <button className="text-xs font-semibold text-blue-500 hover:text-white">Follow</button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-x-1 gap-y-0 text-xs text-gray-600">
        <a href="#" className="hover:underline">About</a> • 
        <a href="#" className="hover:underline">Help</a> • 
        <a href="#" className="hover:underline">Press</a> • 
        <a href="#" className="hover:underline">API</a> • 
        <a href="#" className="hover:underline">Jobs</a> • 
        <a href="#" className="hover:underline">Privacy</a> • 
        <a href="#" className="hover:underline">Terms</a>
      </div>
      <div className="mt-4 text-xs text-gray-600">
        © 2024 INSTAGEN AI
      </div>
    </div>
  );
};
