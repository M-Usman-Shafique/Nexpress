// app/components/PostSkeleton.jsx
const PostSkeleton = () => {
  return (
    <div className="mx-auto max-w-[90%] p-5 lg:max-w-[75%]">
      <div className="mb-5 overflow-hidden rounded-lg border border-[#30363d] bg-slate-950 p-5 shadow-md">
        <div className="mb-4 h-60 animate-pulse bg-gray-700"></div>
        <div className="mb-4 h-8 animate-pulse bg-gray-700"></div>
        <div className="mb-4 h-4 animate-pulse bg-gray-700"></div>
        <div className="mb-4 h-4 animate-pulse bg-gray-700"></div>
        <div className="mb-4 h-4 animate-pulse bg-gray-700"></div>
      </div>
      <div className="relative flex items-center justify-between">
        <div className="post-info absolute bottom-7 right-4 flex items-center space-x-4 rounded-md px-3 py-1 text-white">
          <div className="flex items-center text-gray-500">
            <div className="mr-2 h-4 w-4 animate-pulse bg-gray-700"></div>
            <div className="h-4 w-16 animate-pulse bg-gray-700"></div>
          </div>
          <div className="flex items-center text-gray-500">
            <div className="mr-2 h-4 w-4 animate-pulse bg-gray-700"></div>
            <div className="h-4 w-16 animate-pulse bg-gray-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostSkeleton;
