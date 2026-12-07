import type { Video } from '../data/videos';
import { VideoCard } from './cards';

export default function LatestVideos({ videos }: { videos: Video[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}