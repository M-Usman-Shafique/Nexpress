// app/components/PostSkeleton.jsx
const PostSkeleton = () => {
  return (
    <div className="max-w-[70%] mx-auto p-5">
      <div className="border border-[#30363d] rounded-lg overflow-hidden shadow-md p-5 mb-5 bg-slate-950">
        <div className="h-60 bg-gray-700 animate-pulse mb-4"></div>
        <div className="h-8 bg-gray-700 animate-pulse mb-4"></div>
        <div className="h-4 bg-gray-700 animate-pulse mb-4"></div>
        <div className="h-4 bg-gray-700 animate-pulse mb-4"></div>
        <div className="h-4 bg-gray-700 animate-pulse mb-4"></div>
        <div className="h-4 bg-gray-700 animate-pulse mb-4"></div>
        <div className="h-4 bg-gray-700 animate-pulse mb-4"></div>
        <div className="h-4 bg-gray-700 animate-pulse mb-4"></div>
      </div>
      <div className="relative flex justify-between items-center">
        <div className="post-info absolute bottom-7 right-4 text-white px-3 py-1 rounded-md flex items-center space-x-4">
          <div className="flex items-center text-gray-500">
            <div className="w-4 h-4 bg-gray-700 animate-pulse mr-2"></div>
            <div className="w-16 h-4 bg-gray-700 animate-pulse"></div>
          </div>
          <div className="flex items-center text-gray-500">
            <div className="w-4 h-4 bg-gray-700 animate-pulse mr-2"></div>
            <div className="w-16 h-4 bg-gray-700 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostSkeleton;
