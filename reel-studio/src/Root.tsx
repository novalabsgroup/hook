import { Composition, Still } from "remotion";
import { REEL01_SECONDS, Reel01 } from "./Reel01";
import { BrandTest } from "./BrandTest";
import { REEL01V2_SECONDS, Reel01v2 } from "./Reel01v2";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel01"
        component={Reel01}
        durationInFrames={Math.round(REEL01_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel01v2"
        component={Reel01v2}
        durationInFrames={Math.round(REEL01V2_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="BrandTest" component={BrandTest} width={1080} height={1920} />
    </>
  );
};
