/**
 * Square social tiles ("carreaux") with each platform's own logo and brand
 * colour. Rendered in the hero and again at the bottom of the footer.
 *
 * ── EDIT LINKS HERE ────────────────────────────────────────────────────────
 * All five destinations live in SOCIAL_LINKS below and nowhere else, so the
 * handles only ever need changing in one place.
 */

export const SOCIAL_LINKS = {
  // WhatsApp channels have an opaque ID that can't be guessed — until the real
  // channel URL is dropped in here, this points at the support chat that is
  // already used elsewhere on the site, so the tile is never a dead link.
  whatsapp: "https://wa.me/447882757784?text=Hello%2C%20I%27d%20like%20to%20know%20more%20about%20MY.4KTV.",
  facebook: "https://www.facebook.com/my4ktv",
  instagram: "https://www.instagram.com/my4ktvs/",
  tiktok: "https://www.tiktok.com/@my.4ktv",
  youtube: "https://www.youtube.com/@my4ktvs",
};

type Tile = {
  key: keyof typeof SOCIAL_LINKS;
  label: string;
  background: string;
  border?: string;
  path: string;
};

const TILES: Tile[] = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    background: "#25D366",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.465 3.488",
  },
  {
    key: "facebook",
    label: "Facebook",
    background: "#1877F2",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    key: "instagram",
    label: "Instagram",
    background: "linear-gradient(135deg, #F9CE34 0%, #EE2A7B 55%, #6228D7 100%)",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    key: "tiktok",
    label: "TikTok",
    background: "#010101",
    border: "1px solid rgba(255,255,255,0.22)",
    path: "M19.321 5.562a5.124 5.124 0 0 1-.443-.258 6.228 6.228 0 0 1-1.137-.966c-.849-.971-1.166-1.956-1.282-2.645h.004C16.362 1.333 16.4 1 16.4 1h-3.797v14.073c0 .189 0 .376-.008.561 0 .022-.002.042-.003.065v.017a3.22 3.22 0 0 1-1.615 2.516 3.164 3.164 0 0 1-1.574.42c-1.75 0-3.168-1.427-3.168-3.188 0-1.762 1.418-3.189 3.168-3.189.332 0 .65.052.95.147l.005-3.87a7.018 7.018 0 0 0-4.947 2.055A7.126 7.126 0 0 0 3.9 15.504c0 1.898.733 3.687 2.066 5.035A6.964 6.964 0 0 0 11 22.564a6.964 6.964 0 0 0 5.034-2.025 7.12 7.12 0 0 0 2.066-5.035V8.418a9.196 9.196 0 0 0 5.4 1.739V6.37c-1.079 0-3.393-.71-4.179-4.808z",
  },
  {
    key: "youtube",
    label: "YouTube",
    background: "#FF0000",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

interface SocialTilesProps {
  /** Tailwind size classes for one tile. */
  size?: string;
  className?: string;
}

export default function SocialTiles({ size = "w-11 h-11", className = "" }: SocialTilesProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {TILES.map(tile => (
        <a
          key={tile.key}
          href={SOCIAL_LINKS[tile.key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`MY.4KTV on ${tile.label}`}
          title={tile.label}
          className={`${size} rounded-xl flex items-center justify-center shrink-0 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110 active:translate-y-0 active:scale-95`}
          style={{ background: tile.background, border: tile.border }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="#ffffff"
            aria-hidden="true"
            focusable="false"
            className="w-1/2 h-1/2"
          >
            <path d={tile.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
