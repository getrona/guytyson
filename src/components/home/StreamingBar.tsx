import { useTranslations } from "next-intl";
import { FadeUp } from "@/components/ui/FadeUp";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { streamingPlatforms } from "@/config/links";

// SVG icons for streaming platforms (monochrome with hover color)
const platformIcons = {
  spotify: {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    ),
    color: "hover:text-[#1DB954]",
  },
  apple: {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
        <path d="M23.994 6.124a8.23 8.23 0 00-2.223-5.879A8.23 8.23 0 0015.892-.001a8.23 8.23 0 00-7.223 4.335 8.23 8.23 0 00-2.223 5.879A8.23 8.23 0 007.669 12a8.23 8.23 0 005.879 2.223A8.23 8.23 0 0021.771 10a8.23 8.23 0 002.223-3.876zM12 19.001c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6z"/>
      </svg>
    ),
    color: "hover:text-[#FA243C]",
  },
  youtube: {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    color: "hover:text-[#FF0000]",
  },
  deezer: {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
        <path d="M18.81 4.16v3.03h5.19V4.16h-5.19zm0 4.08v3.03h5.19V8.24h-5.19zm0 4.08v3.03h5.19v-3.03h-5.19zm0 4.08v3.44h5.19v-3.44h-5.19zM12.68 12.32v3.03h5.19v-3.03h-5.19zm0 4.08v3.44h5.19v-3.44h-5.19zM6.56 16.4v3.44h5.19V16.4H6.56zM.44 16.4v3.44h5.19V16.4H.44z"/>
      </svg>
    ),
    color: "hover:text-[#FF0092]",
  },
  tidal: {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
        <path d="M12.012 3.992L8.008 7.996 4.004 3.992 0 7.996 4.004 12l4.004-4.004L12.012 12l-4.004 4.004 4.004 4.004 4.004-4.004L20.02 20.008 24.024 16.004 20.02 12l-4.004 4.004-4.004-4.004 4.004-4.004-4.004-4.004z"/>
      </svg>
    ),
    color: "hover:text-white",
  },
  amazon: {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
        <path d="M14.465 11.813c-1.75.712-4.98.887-6.433.228-.177-.08-.357.077-.277.254.683 1.521 2.464 2.902 4.814 2.902 1.902 0 3.045-.712 3.045-.712.149-.108.085-.394-.149-.672zm-10.598.52c-.16 0-.288.112-.288.252v1.165c0 .14.128.252.288.252h9.471c.16 0 .288-.112.288-.252v-1.165c0-.14-.128-.252-.288-.252H3.867zm17.067 3.062c-.512.397-1.291.642-1.952.642-1.195 0-2.141-.763-2.141-2.188 0-1.195.627-2.141 1.952-2.141.797 0 1.605.3 2.141.797v2.89zm-7.665-9.84c-.477 0-.884.397-.884.874v9.471c0 .477.407.874.884.874h2.045c.477 0 .884-.397.884-.874v-.797c.627.642 1.502 1.065 2.448 1.065 1.902 0 3.428-1.502 3.428-3.645 0-2.141-1.526-3.645-3.428-3.645-.946 0-1.821.423-2.448 1.065V6.429c0-.477-.407-.874-.884-.874h-2.045z"/>
      </svg>
    ),
    color: "hover:text-[#FF9900]",
  },
  soundcloud: {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
        <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c0-.057-.045-.1-.09-.1m-.899.828c-.06 0-.091.037-.104.094L0 14.479l.165 1.308c0 .055.045.094.09.094s.089-.045.104-.104l.21-1.319-.21-1.334c0-.061-.044-.09-.09-.09"/>
      </svg>
    ),
    color: "hover:text-[#FF5500]",
  },
  audiomack: {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.892 17.845c-.345.287-.862.287-1.207 0l-4.685-3.904-4.685 3.904c-.345.287-.862.287-1.207 0-.345-.287-.345-.746 0-1.033l5.289-4.408c.345-.287.862-.287 1.207 0l5.288 4.408c.345.287.345.746 0 1.033z"/>
      </svg>
    ),
    color: "hover:text-[#FFA200]",
  },
};

export function StreamingBar() {
  const t = useTranslations("home");

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 lg:px-12 bg-night">
      <div className="max-w-[1440px] mx-auto">
        <FadeUp>
          <MonoLabel className="mb-8 md:mb-12 text-center">
            {t("streamOn")}
          </MonoLabel>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {Object.entries(streamingPlatforms).map(([key, url]) => {
              const platform = platformIcons[key as keyof typeof platformIcons];
              if (!platform) return null;

              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-ash transition-colors duration-300 ${platform.color}`}
                  aria-label={key}
                >
                  {platform.icon}
                </a>
              );
            })}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
