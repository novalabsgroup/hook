import { Composition, Still } from "remotion";
import { REEL01_SECONDS, Reel01 } from "./Reel01";
import { BrandTest } from "./BrandTest";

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
      <Still id="BrandTest" component={BrandTest} width={1080} height={1920} />
    </>
  );
};
