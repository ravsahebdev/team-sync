import { memo, useEffect, useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Pencil,
  UserRound,
  Building2,
  ShieldCheck,
} from "lucide-react";
import ElectricBlueWaveGlow from "../../../../assets/ElectricBlueWaveGlow.png";

const ProfileCard = ({
  name,
  avatar,
  role,
  department,
  status,
  fileInputRef,
  uploading,
  handleImageUpload,
  onImagesReady,
}) => {
  const isActive = status?.toLowerCase() === "active";

  const [displayedAvatar, setDisplayedAvatar] = useState(null);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const initialImagesReady = useRef(false);
  const displayedAvatarRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    const decodeImage = async (src) => {
      const image = new Image();
      image.src = src;

      try {
        await image.decode();
        return true;
      } catch {
        return false;
      }
    };

    const loadInitialImages = async () => {
      const [, avatarLoaded] = await Promise.all([
        decodeImage(ElectricBlueWaveGlow),
        avatar ? decodeImage(avatar) : Promise.resolve(true),
      ]);

      if (cancelled) return;

      // Avatar successfully decoded
      if (avatar && avatarLoaded) {
        displayedAvatarRef.current = avatar;
        setDisplayedAvatar(avatar);
        setAvatarFailed(false);
      } else if (avatar && !avatarLoaded) {
        setAvatarFailed(true);
      }

      // Notify parent after initial image loading attempt
      if (!initialImagesReady.current) {
        initialImagesReady.current = true;
        onImagesReady?.();
      }
    };

    loadInitialImages();

    return () => {
      cancelled = true;
    };
  }, [avatar, onImagesReady]);

  const handleAvatarError = () => {
    setAvatarFailed(true);
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) shadow-sm">
      {/* Cover */}
      <div className="relative h-36 overflow-hidden border-b border-(--border-color) sm:h-30">
        <img
          src={ElectricBlueWaveGlow}
          alt="Profile Cover"
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      {/* Profile Content */}
      <div className="px-7 pt-5 pb-6 sm:px-9">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          {/* Avatar + Details */}
          <div className="-mt-16 flex min-w-0 items-end gap-6 sm:-mt-21.5 sm:gap-8">
            {/* Avatar */}
            <div className="relative size-28 shrink-0 rounded-2xl border-[5px] border-(--bg-surface) bg-(--bg-card) shadow-lg sm:size-38">
              <div className="size-full overflow-hidden rounded-xl">
                {displayedAvatar && !avatarFailed ? (
                  <img
                    src={displayedAvatar}
                    alt={name || "Profile picture"}
                    onError={handleAvatarError}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <UserRound size={48} className="text-(--text-muted)" />
                  </div>
                )}
              </div>

              {/* Change Avatar */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                title="Change profile picture"
                className="absolute -bottom-2 -right-2 flex size-10 items-center justify-center rounded-full border-[3px] border-(--bg-surface) bg-(--primary-button-bg) text-white shadow-md transition hover:scale-105 disabled:opacity-60"
              >
                {uploading ? (
                  <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : avatar ? (
                  <Pencil size={16} />
                ) : (
                  <Camera size={17} />
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* Profile Details */}
            <div className="mb-2 min-w-0 pb-0.5">
              <h2 className="relative z-10 max-w-full truncate text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {name || "Unnamed User"}
              </h2>

              {/* Department and Role */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-(--text-secondary)">
                <span className="flex items-center gap-1.5 capitalize">
                  <ShieldCheck size={17} />
                  {role || "Not assigned"}
                </span>

                <span className="hidden sm:inline text-(--text-muted)">•</span>

                <span className="flex items-center gap-1.5 capitalize">
                  <Building2 size={17} />
                  {department || "Not assigned"}
                </span>
              </div>

              {/* Status */}
              <div
                className={`mt-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${
                  isActive
                    ? "bg-(--status-active-bg) text-(--status-active-text)"
                    : "bg-(--bg-hover) text-(--text-secondary)"
                }`}
              >
                <CheckCircle2 size={16} />
                <span className="capitalize">{status || "Unknown"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(ProfileCard);
