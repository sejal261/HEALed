export default function ImageCarousel() {
  // Use 4 unique images, repeated to ensure smooth scrolling
  const images = [1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4];

  return (
    <div className="w-full py-6 overflow-hidden bg-gray-50">
      <div
        className="flex gap-[5px] animate-scroll"
        style={{ width: 'max-content' }}
      >
        {images.map((imgId, index) => (
          <div
            key={index}
            className="flex-shrink-0"
            style={{ width: 'calc((100vw - 4rem - 10px) / 3)' }}
          >
            <img
              src={`/assets/carousel-${imgId}.jpg`}
              alt="Relaxing view"
              className="w-full rounded-xl shadow-lg object-cover"
              style={{ height: '300px' }}
            />
          </div>
        ))}
      </div>
      <style>{`
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); } /* Move by 1 set of images */
        }
      `}</style>
    </div>
  );
}
