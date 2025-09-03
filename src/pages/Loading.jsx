const Loading = ({ count }) => {
  
    return(
        <>
        {/* ✅ Loading Skeleton */}
            <div className="w-[80%] m-auto grid grid-cols-4 gap-4 pt-[10%]">
              {Array.from({ length: count }).map((_, i) => (
                <div
                  key={`skeleton-${i}`}
                  className="shadow rounded-lg p-2 animate-pulse bg-gray-200 h-[180px]"
                ></div>
              ))}
            </div>
        </>
    )
}

export default Loading;