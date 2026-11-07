import { Composition, Still } from "remotion";
import { REEL01_SECONDS, Reel01 } from "./Reel01";
import { BrandTest } from "./BrandTest";
import { REEL01V2_SECONDS, Reel01v2 } from "./Reel01v2";
import { REEL01DE_SECONDS, Reel01De } from "./Reel01De";
import { REEL02_SECONDS, Reel02 } from "./Reel02";
import { CAROUSEL03_SLIDES, Carousel03 } from "./Carousel03";
import { REEL05_SECONDS, Reel05 } from "./Reel05";
import { REEL04_SECONDS, Reel04 } from "./Reel04";
import { VOICETEST_SECONDS, VoiceTest } from "./VoiceTest";
import { REEL06TEST_SECONDS, Reel06Test } from "./Reel06Test";
import { REEL06PHONE_SECONDS, Reel06Phone } from "./Reel06Phone";
import { REEL06CINE_SECONDS, Reel06Cine } from "./Reel06Cine";
import { REEL06BOLD_SECONDS, Reel06Bold } from "./Reel06Bold";
import { REELPHOTO_SECONDS, ReelPhotoTest } from "./ReelPhotoTest";
import { REELSALAH_SECONDS, ReelSalahTest } from "./ReelSalahTest";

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
        id="Reel01De"
        component={Reel01De}
        durationInFrames={Math.round(REEL01DE_SECONDS * 30)}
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
        id="Reel06Bold"
        component={Reel06Bold}
        durationInFrames={Math.round(REEL06BOLD_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel06Cine"
        component={Reel06Cine}
        durationInFrames={Math.round(REEL06CINE_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel06CineB"
        component={Reel06Cine}
        defaultProps={{ hook: "b" as const }}
        durationInFrames={Math.round(REEL06CINE_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel06Phone"
        component={Reel06Phone}
        durationInFrames={Math.round(REEL06PHONE_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel06Test"
        component={Reel06Test}
        durationInFrames={Math.round(REEL06TEST_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelSalahTest"
        component={ReelSalahTest}
        durationInFrames={Math.round(REELSALAH_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelPhotoTest"
        component={ReelPhotoTest}
        durationInFrames={Math.round(REELPHOTO_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VoiceTest"
        component={VoiceTest}
        durationInFrames={Math.round(VOICETEST_SECONDS * 30)}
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
