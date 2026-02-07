import React, { useState, useRef, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles, Loader2, Wand2 } from 'lucide-react';
import { CURRENT_USER } from '../constants';
import { Post } from '../types';
import * as geminiService from '../services/geminiService';

interface CreatePostModalProps {
  onClose: () => void;
  onPostCreated: (post: Post) => void;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ onClose, onPostCreated }) => {
  const [step, setStep] = useState<'create' | 'details'>('create');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'ai'>('ai');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Focus prompt input when AI tab is active
  const promptInputRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (activeTab === 'ai' && promptInputRef.current) {
        promptInputRef.current.focus();
    }
  }, [activeTab]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setStep('details');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateImage = async () => {
    if (!prompt.trim()) return;
    setIsGeneratingImage(true);
    try {
      const imageUrl = await geminiService.generateImage(prompt);
      setSelectedImage(imageUrl);
      // Don't auto advance, let them see it first
    } catch (error) {
      alert("Failed to generate image. Please try again.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleGenerateCaption = async () => {
    if (!selectedImage) return;
    setIsGeneratingCaption(true);
    try {
      const generatedCaption = await geminiService.generateCaption(selectedImage, "Write a short, trendy Instagram caption for this image with emojis and hashtags.");
      setCaption(generatedCaption);
    } catch (error) {
      console.error(error);
      alert("Failed to generate caption.");
    } finally {
      setIsGeneratingCaption(false);
    }
  };

  const handleShare = () => {
    if (!selectedImage) return;

    const newPost: Post = {
      id: Date.now().toString(),
      user: CURRENT_USER,
      imageUrl: selectedImage,
      caption: caption,
      likes: 0,
      comments: [],
      timestamp: 'Just now',
      isLiked: false,
    };

    onPostCreated(newPost);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-gray-300">
        <X size={32} />
      </button>

      <div className="bg-[#262626] w-full max-w-[800px] max-h-[90vh] rounded-xl overflow-hidden flex flex-col md:flex-row shadow-2xl border border-gray-700">
        
        {/* Mobile: Top Bar */}
        <div className="md:hidden border-b border-gray-700 p-3 flex justify-between items-center">
            <span className="font-semibold text-white">Create new post</span>
            {step === 'details' && (
                <button onClick={handleShare} className="text-blue-500 font-semibold">Share</button>
            )}
        </div>

        {/* Content Area */}
        <div className={`flex-1 flex flex-col relative h-[50vh] md:h-[600px] transition-all bg-black ${step === 'details' ? 'md:w-[60%]' : 'w-full'}`}>
            
            {!selectedImage ? (
                // Initial State: Choose Method
                <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                    <div className="flex gap-4 mb-8">
                        <button 
                            onClick={() => setActiveTab('upload')}
                            className={`pb-2 px-4 text-sm font-semibold transition-colors ${activeTab === 'upload' ? 'text-white border-b-2 border-white' : 'text-gray-400'}`}
                        >
                            Upload
                        </button>
                        <button 
                            onClick={() => setActiveTab('ai')}
                            className={`pb-2 px-4 text-sm font-semibold transition-colors flex items-center gap-2 ${activeTab === 'ai' ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 border-b-2 border-purple-500' : 'text-gray-400'}`}
                        >
                            <Sparkles size={14} className={activeTab === 'ai' ? 'text-purple-500' : ''}/> AI Gen
                        </button>
                    </div>

                    {activeTab === 'upload' ? (
                        <div className="animate-fade-in">
                            <ImageIcon size={64} className="text-white mb-4 mx-auto stroke-1" />
                            <h3 className="text-xl text-white mb-4">Drag photos and videos here</h3>
                            <button 
                                onClick={() => fileInputRef.current?.click()}
                                className="bg-[#0095F6] text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-blue-600 transition"
                            >
                                Select from computer
                            </button>
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleFileSelect} 
                                className="hidden" 
                                accept="image/*"
                            />
                        </div>
                    ) : (
                        <div className="w-full max-w-sm animate-fade-in">
                             <h3 className="text-xl text-white mb-2">Imagine anything</h3>
                             <p className="text-gray-400 text-sm mb-4">Describe what you want to see, and AI will create it.</p>
                             <textarea
                                ref={promptInputRef}
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="A cyberpunk cat eating ramen in Tokyo at night..."
                                className="w-full h-32 bg-[#121212] border border-gray-700 rounded-lg p-3 text-white text-sm focus:border-gray-500 focus:outline-none resize-none mb-4"
                             />
                             <button
                                onClick={handleGenerateImage}
                                disabled={isGeneratingImage || !prompt.trim()}
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 rounded-lg font-semibold text-sm disabled:opacity-50 flex items-center justify-center gap-2 hover:opacity-90 transition"
                             >
                                {isGeneratingImage ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                                {isGeneratingImage ? "Dreaming..." : "Generate Image"}
                             </button>
                        </div>
                    )}
                </div>
            ) : (
                // Image Preview Mode
                <div className="relative w-full h-full bg-black flex items-center justify-center">
                    <img src={selectedImage} alt="Preview" className="max-h-full max-w-full object-contain" />
                    {step === 'create' && (
                        <div className="absolute bottom-4 right-4 flex gap-2">
                             <button 
                                onClick={() => { setSelectedImage(null); }} 
                                className="bg-black/60 text-white p-2 rounded-full hover:bg-black/80 backdrop-blur-sm"
                                title="Discard"
                             >
                                <X size={20} />
                             </button>
                             <button 
                                onClick={() => setStep('details')} 
                                className="bg-[#0095F6] text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-blue-600 shadow-lg"
                             >
                                Next
                             </button>
                        </div>
                    )}
                </div>
            )}
        </div>

        {/* Sidebar Details Area (Desktop Only visible when step is details) */}
        {step === 'details' && (
            <div className="hidden md:flex flex-col w-[340px] border-l border-gray-700 bg-[#262626]">
                <div className="border-b border-gray-700 p-3 flex justify-between items-center">
                    <button onClick={() => setStep('create')} className="text-gray-300 hover:text-white">Back</button>
                    <span className="font-semibold text-white">Create info</span>
                    <button onClick={handleShare} className="text-[#0095F6] font-semibold hover:text-white">Share</button>
                </div>
                
                <div className="p-4 flex-1 overflow-y-auto">
                    <div className="flex items-center gap-3 mb-4">
                        <img src={CURRENT_USER.avatar} alt="me" className="w-8 h-8 rounded-full" />
                        <span className="font-semibold text-white text-sm">{CURRENT_USER.username}</span>
                    </div>
                    
                    <textarea 
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        placeholder="Write a caption..." 
                        className="w-full h-40 bg-transparent text-white resize-none outline-none text-sm placeholder-gray-500 mb-4"
                    />

                    <div className="relative mb-4">
                        <button 
                            onClick={handleGenerateCaption}
                            disabled={isGeneratingCaption}
                            className="absolute right-0 top-0 text-xs font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1 bg-[#121212] px-2 py-1 rounded border border-gray-700"
                        >
                           {isGeneratingCaption ? <Loader2 className="animate-spin" size={12}/> : <Wand2 size={12}/>}
                           AI Caption
                        </button>
                    </div>

                    <div className="border-t border-gray-700 pt-3">
                         <div className="flex justify-between items-center py-2 text-white">
                             <span className="text-sm">Add location</span>
                             <span className="text-gray-400 text-lg">›</span>
                         </div>
                         <div className="flex justify-between items-center py-2 text-white">
                             <span className="text-sm">Accessibility</span>
                             <span className="text-gray-400 text-lg">›</span>
                         </div>
                         <div className="flex justify-between items-center py-2 text-white">
                             <span className="text-sm">Advanced settings</span>
                             <span className="text-gray-400 text-lg">›</span>
                         </div>
                    </div>
                </div>
            </div>
        )}

        {/* Mobile Caption Input (Shows below image if details step) */}
         <div className={`md:hidden p-4 bg-[#262626] ${step === 'details' ? 'block' : 'hidden'}`}>
             <div className="flex items-start gap-3">
                 <img src={CURRENT_USER.avatar} alt="me" className="w-8 h-8 rounded-full" />
                 <textarea 
                     value={caption}
                     onChange={(e) => setCaption(e.target.value)}
                     placeholder="Write a caption..." 
                     className="flex-1 bg-transparent text-white resize-none outline-none text-sm h-20 placeholder-gray-500"
                 />
             </div>
             <button 
                onClick={handleGenerateCaption}
                disabled={isGeneratingCaption}
                className="mt-2 text-xs font-semibold text-purple-400 flex items-center gap-1"
            >
                <Wand2 size={12}/> Generate Caption
            </button>
         </div>
      </div>
    </div>
  );
};
