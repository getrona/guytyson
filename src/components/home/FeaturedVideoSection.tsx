import { getFeaturedReleases } from "@/lib/queries";
import { FeaturedVideoClient } from "./FeaturedVideo";

export async function FeaturedVideoSection() {
  let featuredReleases: Awaited<ReturnType<typeof getFeaturedReleases>> = [];
  
  try {
    // Get featured releases and find one with a YouTube ID
    featuredReleases = await getFeaturedReleases();
  } catch (error) {
    console.error("Failed to fetch featured releases:", error);
    // Continue with empty array
  }

  const releaseWithVideo = featuredReleases.find((r) => r.youtubeId);

  // Fallback to hardcoded ID if no featured video found
  const youtubeId = releaseWithVideo?.youtubeId || "4tdHjr_JbQQ";
  const title = releaseWithVideo?.title;

  return <FeaturedVideoClient youtubeId={youtubeId} title={title} />;
}
