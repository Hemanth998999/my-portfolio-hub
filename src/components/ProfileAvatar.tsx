import { useState } from "react";

interface Props {
  size?: number;
  className?: string;
}

const ProfileAvatar = ({ size = 260, className = "" }: Props) => {
  const [errored, setErrored] = useState(false);
  return (
    <div
      className={`profile-avatar relative overflow-hidden ${className}`}
      style={{ width: size, height: size }}
    >
      {!errored ? (
        <picture className="block h-full w-full">
          <source srcSet="/profile.webp" type="image/webp" />
          <img
            src="/profile.jpg"
            alt="Hemanth Yembuluri"
            width={900}
            height={900}
            onError={() => setErrored(true)}
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </picture>
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-secondary text-foreground font-bold" style={{ fontSize: size * 0.32 }}>
          HN
        </div>
      )}
    </div>
  );
};

export default ProfileAvatar;
