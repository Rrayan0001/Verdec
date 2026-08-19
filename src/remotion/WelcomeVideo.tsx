import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  AbsoluteFill,
} from "remotion";

export const WelcomeVideo = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Timeline (3 seconds = 90 frames @ 30fps):
  // 0-25: Glowing chevron emergence & scale-up
  // 20-50: "VERDEK" text reveals and expands
  // 35-65: "INFORMATIK" + Tagline fades and shines
  // 65-90: Ambient holographic particle pulse & finale

  // 1. Logo Chevron Spring
  const chevronProgress = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const chevronScale = interpolate(chevronProgress, [0, 1], [0.6, 1]);
  const chevronOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 2. Title Text Slide & Fade
  const textProgress = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 90 },
  });

  const textY = interpolate(textProgress, [0, 1], [30, 0]);
  const textOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 3. Tagline Emergence
  const taglineOpacity = interpolate(frame, [35, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineWidth = interpolate(frame, [35, 65], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 4. Glow Pulse
  const glowIntensity = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1],
    [15, 35]
  );

  // Responsive scale factor based on resolution
  const isMobile = width < 768;
  const baseScale = isMobile ? 0.75 : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#07120a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background Holographic Grid & Radial Aura */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.15) 0%, transparent 65%),
            linear-gradient(to right, rgba(34, 197, 94, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34, 197, 94, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 40px 40px, 40px 40px",
          opacity: 0.8,
        }}
      />

      {/* Main Content Container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${baseScale})`,
          zIndex: 10,
          padding: "20px",
        }}
      >
        {/* Animated Chevron Symbol */}
        <div
          style={{
            transform: `scale(${chevronScale})`,
            opacity: chevronOpacity,
            filter: `drop-shadow(0 0 ${glowIntensity}px rgba(74, 222, 128, 0.6))`,
            marginBottom: "24px",
          }}
        >
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            {/* Outer Chevron */}
            <path
              d="M30 20 L75 60 L30 100 L48 100 L93 60 L48 20 Z"
              fill="url(#greenGradient)"
            />
            {/* Inner Chevron */}
            <path
              d="M15 35 L45 60 L15 85 L28 85 L58 60 L28 35 Z"
              fill="url(#limeGradient)"
            />
            <defs>
              <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0e4826" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
              <linearGradient id="limeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#48bb44" />
                <stop offset="100%" stopColor="#86efac" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Brand Name */}
        <div
          style={{
            transform: `translateY(${textY}px)`,
            opacity: textOpacity,
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: isMobile ? "44px" : "64px",
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              margin: 0,
              lineHeight: 1,
              textShadow: "0 4px 20px rgba(0, 0, 0, 0.8)",
            }}
          >
            Verdek{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #4ade80 0%, #22c55e 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: 800,
                letterSpacing: "0.15em",
                fontSize: isMobile ? "28px" : "40px",
                display: "block",
                marginTop: "6px",
              }}
            >
              INFORMATIK
            </span>
          </h1>
        </div>

        {/* Animated Divider Line */}
        <div
          style={{
            width: `${taglineWidth}%`,
            maxWidth: "320px",
            height: "2px",
            background: "linear-gradient(90deg, transparent, #4ade80, transparent)",
            margin: "20px auto 14px auto",
            opacity: taglineOpacity,
          }}
        />

        {/* Tagline */}
        <p
          style={{
            fontSize: isMobile ? "14px" : "18px",
            fontWeight: 600,
            color: "#9eb6a8",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            margin: 0,
            opacity: taglineOpacity,
            textAlign: "center",
          }}
        >
          Strategic Intelligence &bull; Innovation &bull; Technology
        </p>
      </div>

      {/* Floating Ambient Light Rings */}
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          border: "1px solid rgba(74, 222, 128, 0.2)",
          transform: `scale(${interpolate(frame, [0, 90], [0.8, 1.3])}) rotate(${frame}deg)`,
          opacity: interpolate(frame, [0, 45, 90], [0, 0.6, 0.2]),
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
