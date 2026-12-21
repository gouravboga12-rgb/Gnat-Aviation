interface PartnerLogoTileProps {
  name: string;
  logo?: string;
  initials: string;
  size?: "sm" | "md" | "lg";
}

export default function PartnerLogoTile({
  name,
  logo,
  initials,
  size = "md",
}: PartnerLogoTileProps) {
  const sizeClasses =
    size === "sm"
      ? "w-24 h-11 px-2 py-1.5 rounded-md"
      : size === "lg"
      ? "w-full h-20 px-4 py-3 rounded-lg"
      : "w-32 h-14 px-3 py-2 rounded-lg";

  if (logo) {
    return (
      <div
        className={`${sizeClasses} bg-white border border-[#D5DFEA] flex items-center justify-center shrink-0 overflow-hidden shadow-2xs`}
      >
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          className="max-w-full max-h-full w-auto h-auto object-contain block"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${name} monogram`}
      className={`${sizeClasses} bg-[#EEF3F9] border border-[#C8D6E8] flex items-center justify-center shrink-0`}
    >
      <div className="inline-flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F0B000]" />
        <span className="font-display font-semibold tracking-wider text-[#0B2545] text-xs sm:text-sm">
          {initials}
        </span>
      </div>
    </div>
  );
}
