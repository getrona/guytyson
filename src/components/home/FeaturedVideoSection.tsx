import { getFeaturedReleases } from "@/lib/queries";
import { FeaturedVideoClient } from "./FeaturedVideo";

export async function FeaturedVideoSection() {
  // Get featured releases and find one with a YouTube ID
  const featuredReleases = await getFeaturedReleases();
  const releaseWithVideo = featuredReleases.find((r) => r.youtubeId);

  // Fallback to hardcoded ID if no featured video found
  const youtubeId = releaseWithVideo?.youtubeId || "4tdHjr_JbQQ";
  const title = releaseWithVideo?.title;

  return <FeaturedVideoClient youtubeId={youtubeId} title={title} />;
}
