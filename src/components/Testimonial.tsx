import React, { useState, useRef } from 'react';

interface YouTubeCardProps {
  title: string;
  channel: string;
  views: string;
  timestamp: string;
  duration: string;
  thumbnail: string;
  channelAvatar: string;
  percentage?: string;
  quote?: string;
  isActive?: boolean;
}

const YouTubeCard: React.FC<YouTubeCardProps> = ({
  title,
  channel,
  views,
  timestamp,
  duration,
  thumbnail,
  channelAvatar,
  percentage,
  quote,
  isActive = false
}) => {
  return (
    <div
      className={`
        bg-white rounded-xl shadow-lg overflow-hidden 
        hover:shadow-xl transition-all duration-300 cursor-pointer 
        min-w-[300px] md:min-w-[350px] flex-shrink-0 mx-3
        ${isActive ? 'scale-110 shadow-2xl ring-2 ring-blue-500 z-10' : ''}
      `}
    >
      {/* Thumbnail */}
      <div className="relative">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-48 object-cover"
        />

        {/* Percentage Badge */}
        {percentage && (
          <div className="absolute top-4 left-4 bg-black/80 text-white text-xl font-bold px-3 py-2 rounded-lg">
            {percentage}
          </div>
        )}

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {duration}
        </div>

        {/* Play Button Hover */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/20 transition-all duration-300">
          <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        {quote && (
          <p className="text-sm text-gray-600 italic line-clamp-2 mb-3">"{quote}"</p>
        )}

        <div className="flex space-x-3">
          <img src={channelAvatar} alt={channel} className="w-10 h-10 rounded-full flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1">{title}</h3>
            <p className="text-sm text-gray-600 truncate">{channel}</p>
            <div className="flex items-center text-xs text-gray-500 space-x-2">
              <span>{views}</span>
              <span>•</span>
              <span>{timestamp}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const YouTubeCardSlider: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const youtubeVideos: YouTubeCardProps[] = [
    {
      title: "The volunteer walking app revolutionized our ground game - Campaign Success Story",
      channel: "Michael Thompson",
      views: "15K views",
      timestamp: "2 weeks ago",
      duration: "15:30",
      thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
      channelAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      percentage: "40%",
      quote: "The volunteer walking app revolutionized our ground game. We knocked 40% more doors with the same number of volunteers."
    },
    {
      title: "How We Increased Voter Turnout by 35% in Local Elections",
      channel: "Sarah Johnson",
      views: "12K views",
      timestamp: "3 weeks ago",
      duration: "22:15",
      thumbnail: "https://images.unsplash.com/photo-1551135049-8a33b42738b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      channelAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      percentage: "35%",
      quote: "Digital outreach strategies helped us achieve record voter turnout in traditionally low-participation areas."
    },
    {
      title: "Campaign Fundraising Secrets: Raising 50% More in 30 Days",
      channel: "David Chen",
      views: "25K views",
      timestamp: "1 month ago",
      duration: "18:45",
      thumbnail: "https://images.unsplash.com/photo-1551836026-d5c2c0c65c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      channelAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      percentage: "50%",
      quote: "Our innovative fundraising approach helped us exceed targets while building stronger donor relationships."
    },
    {
      title: "From Underdog to Winner: A Grassroots Campaign Story",
      channel: "Maria Garcia",
      views: "8K views",
      timestamp: "5 days ago",
      duration: "28:20",
      thumbnail: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      channelAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      percentage: "60%",
      quote: "Community organizing and digital tools helped us overcome significant funding disadvantages."
    },
    {
      title: "The Future of Political Campaigning: Tech & Strategy",
      channel: "James Wilson",
      views: "30K views",
      timestamp: "2 months ago",
      duration: "32:10",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      channelAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
      percentage: "45%",
      quote: "Integrating traditional campaigning with modern technology created unprecedented efficiency gains."
    }
  ];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -350, behavior: 'smooth' });
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
      setCurrentIndex((prev) => Math.min(youtubeVideos.length - 1, prev + 1));
    }
  };

  const scrollToIndex = (index: number) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: index * 350, behavior: 'smooth' });
      setCurrentIndex(index);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Trusted by Winning Candidates</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Watch how successful campaigns are using our platform to achieve remarkable results
          </p>
        </div>

        {/* Slider */}
        <div className="relative">
          {/* Arrows */}
          <button
            onClick={scrollLeft}
            disabled={currentIndex === 0}
            className={`absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-4 shadow-lg border transition-all duration-200 hover:scale-110 ${
              currentIndex === 0 ? 'opacity-40 cursor-not-allowed' : ''
            }`}
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={scrollRight}
            disabled={currentIndex === youtubeVideos.length - 1}
            className={`absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-4 shadow-lg border transition-all duration-200 hover:scale-110 ${
              currentIndex === youtubeVideos.length - 1 ? 'opacity-40 cursor-not-allowed' : ''
            }`}
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-4 py-4 px-2 no-scrollbar scroll-smooth"
          >
            {youtubeVideos.map((video, index) => (
              <YouTubeCard key={index} {...video} isActive={index === currentIndex} />
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center space-x-3 mt-8">
          {youtubeVideos.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 text-center max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">40%</div>
              <div className="text-sm text-gray-600">More Doors Knocked</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">35%</div>
              <div className="text-sm text-gray-600">Voter Turnout Increase</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">50%</div>
              <div className="text-sm text-gray-600">Fundraising Growth</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">60%</div>
              <div className="text-sm text-gray-600">Volunteer Retention</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default YouTubeCardSlider;
