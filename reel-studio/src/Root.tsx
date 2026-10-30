import { Composition, Still } from "remotion";
import { REEL01_SECONDS, Reel01 } from "./Reel01";
import { BrandTest } from "./BrandTest";
import { REEL01V2_SECONDS, Reel01v2 } from "./Reel01v2";
import { REEL02_SECONDS, Reel02 } from "./Reel02";
import { CAROUSEL03_SLIDES, Carousel03 } from "./Carousel03";
import { REEL05_SECONDS, Reel05 } from "./Reel05";
import { REEL04_SECONDS, Reel04 } from "./Reel04";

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
      <Composition
        id="Reel02"
        component={Reel02}
        durationInFrames={Math.round(REEL02_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel04"
        component={Reel04}
        durationInFrames={Math.round(REEL04_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel05"
        component={Reel05}
        durationInFrames={Math.round(REEL05_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Carousel03"
        component={Carousel03}
        durationInFrames={CAROUSEL03_SLIDES}
        fps={30}
        width={1080}
        height={1350}
      />
      <Still id="BrandTest" component={BrandTest} width={1080} height={1920} />
    </>
  );
};
