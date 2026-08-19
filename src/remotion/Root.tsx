import { Composition } from "remotion";
import { WelcomeVideo } from "./WelcomeVideo";

export const RemotionRoot = () => {
  return (
    <>
      {/* Laptop & Desktop 16:9 Welcome (3 Seconds) */}
      <Composition
        id="Welcome-Laptop"
        component={WelcomeVideo}
        durationInFrames={90}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Phone 9:16 Welcome (3 Seconds) */}
      <Composition
        id="Welcome-Mobile"
        component={WelcomeVideo}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
