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
import { REEL06HOOK3D_SECONDS, Reel06Hook3D } from "./Reel06Hook3D";
import { REEL06PRO_SECONDS, Reel06Pro } from "./Reel06Pro";
import { REELMENU_SECONDS, ReelMenuPro } from "./ReelMenuPro";
import { REELAD_SECONDS, ReelAdPro } from "./ReelAdPro";
import { CAROUSEL10_SLIDES, Carousel10 } from "./Carousel10";
import { BBFontTest } from "./bushra/FontTest";
import { BBConcept, BBOverview } from "./bushra/Logo";
import { BBSvgPng, type SvgPngProps } from "./bushra/SvgPng";
import { BBHighlight, BBPost, BBProfile, BBStory, type PostKind } from "./bushra/Social";
import { BBGuide } from "./bushra/Guide";
import { REELEP01_SECONDS, ReelEp01 } from "./ReelEp01";
import { REELEP01PRO_SECONDS, ReelEp01Pro } from "./ReelEp01Pro";
import { REELPROCESS_SECONDS, ReelProcess } from "./ReelProcess";
import { REELPROCESS2_SECONDS, ReelProcess2 } from "./ReelProcess2";
import { CLONETEST_SECONDS, ReelCloneTest } from "./ReelCloneTest";
import { REELJOURNEY_SECONDS, ReelJourney } from "./ReelJourney";
import { REELCLAUDE_SECONDS, ReelClaudeStack } from "./ReelClaudeStack";
import { REELWATCH_SECONDS, ReelClaudeWatch } from "./ReelClaudeWatch";
import { REELPIXEL_SECONDS, ReelPixel } from "./ReelPixel";
import { REELBOT_SECONDS, ReelBot } from "./ReelBot";
import { REELASK_SECONDS, ReelAiAsk } from "./ReelAiAsk";
import { REELDECOY_SECONDS, ReelDecoy } from "./ReelDecoy";
import { REELDEBATE_SECONDS, ReelDebate } from "./ReelDebate";
import { REELEMP_SECONDS, ReelEmployees } from "./ReelEmployees";
import { REELREC_SECONDS, ReelAiRecommend } from "./ReelAiRecommend";
import { REELACC_SECONDS, ReelAccount } from "./ReelAccount";
import { REELNET_SECONDS, ReelNet } from "./ReelNet";
import { REELNETPOD_SECONDS, ReelNetPod } from "./ReelNetPod";
import { REELNET3_SECONDS, ReelNet3 } from "./ReelNet3";
import { REELDOOR_SECONDS, ReelDoor } from "./ReelDoor";
import { REELTOOLADLIB_SECONDS, ReelToolAdLib } from "./ReelToolAdLib";
import { REELTOOLPHOTO_SECONDS, ReelToolPhoto } from "./ReelToolPhoto";
import { REELMETAAI_SECONDS, ReelMetaAi } from "./ReelMetaAi";
import { REELPOSTING_SECONDS, ReelPosting } from "./ReelPosting";
import { CHIKIWIKI_SECONDS, ReelChikiWiki } from "./ReelChikiWiki";
import { ONKELSAMI_SECONDS, ReelOnkelSami } from "./ReelOnkelSami";
import { StoryNoGoal } from "./StoryNoGoal";
import { MetaAiSteps } from "./MetaAiSteps";
import { REELADMANAGE_SECONDS, ReelAdManage } from "./ReelAdManage";
import { REELADFLOOD_SECONDS, ReelAdFlood } from "./ReelAdFlood";
import { REELADWEB_SECONDS, ReelAdWeb } from "./ReelAdWeb";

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
        id="ReelAdPro"
        component={ReelAdPro}
        durationInFrames={Math.round(REELAD_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ hook: false }}
      />
      <Composition
        id="ReelMenuPro"
        component={ReelMenuPro}
        durationInFrames={Math.round(REELMENU_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ hook: false }}
      />
      <Composition
        id="Reel06Pro"
        component={Reel06Pro}
        durationInFrames={Math.round(REEL06PRO_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ hook: false }}
      />
      <Composition
        id="Reel06Hook3D"
        component={Reel06Hook3D}
        durationInFrames={Math.round(REEL06HOOK3D_SECONDS * 30)}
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
      <Composition
        id="ReelCloneTest"
        component={ReelCloneTest}
        durationInFrames={Math.round(CLONETEST_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelProcess"
        component={ReelProcess}
        defaultProps={{ hook: false }}
        durationInFrames={Math.round(REELPROCESS_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelAiRecommend"
        component={ReelAiRecommend}
        durationInFrames={Math.round(REELREC_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelDoor"
        component={ReelDoor}
        durationInFrames={Math.round(REELDOOR_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelNetPod"
        component={ReelNetPod}
        durationInFrames={Math.round(REELNETPOD_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelNet3"
        component={ReelNet3}
        durationInFrames={Math.round(REELNET3_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelNet"
        component={ReelNet}
        durationInFrames={Math.round(REELNET_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelAccount"
        component={ReelAccount}
        durationInFrames={Math.round(REELACC_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelEmployees"
        component={ReelEmployees}
        durationInFrames={Math.round(REELEMP_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelDebate"
        component={ReelDebate}
        durationInFrames={Math.round(REELDEBATE_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelDecoy"
        component={ReelDecoy}
        durationInFrames={Math.round(REELDECOY_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelAiAsk"
        component={ReelAiAsk}
        durationInFrames={Math.round(REELASK_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelBot"
        component={ReelBot}
        durationInFrames={Math.round(REELBOT_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelPixel"
        component={ReelPixel}
        durationInFrames={Math.round(REELPIXEL_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelClaudeWatch"
        component={ReelClaudeWatch}
        durationInFrames={Math.round(REELWATCH_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelClaudeStack"
        component={ReelClaudeStack}
        durationInFrames={Math.round(REELCLAUDE_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelJourney"
        component={ReelJourney}
        defaultProps={{ hook: true }}
        durationInFrames={Math.round(REELJOURNEY_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelToolAdLib"
        component={ReelToolAdLib}
        durationInFrames={Math.round(REELTOOLADLIB_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelToolPhoto"
        component={ReelToolPhoto}
        durationInFrames={Math.round(REELTOOLPHOTO_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelMetaAi"
        component={ReelMetaAi}
        durationInFrames={Math.round(REELMETAAI_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition id="MetaAiSteps" component={MetaAiSteps} durationInFrames={1} fps={30} width={1080} height={1350} />
      <Composition id="ReelOnkelSami" component={ReelOnkelSami} durationInFrames={Math.round(ONKELSAMI_SECONDS * 30)} fps={30} width={1080} height={1920} />
      <Composition id="ReelChikiWiki" component={ReelChikiWiki} durationInFrames={Math.round(CHIKIWIKI_SECONDS * 30)} fps={30} width={1080} height={1920} />
      <Composition
        id="ReelPosting"
        component={ReelPosting}
        durationInFrames={Math.round(REELPOSTING_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelAdManage"
        component={ReelAdManage}
        durationInFrames={Math.round(REELADMANAGE_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelAdFlood"
        component={ReelAdFlood}
        durationInFrames={Math.round(REELADFLOOD_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelAdWeb"
        component={ReelAdWeb}
        durationInFrames={Math.round(REELADWEB_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelProcess2"
        component={ReelProcess2}
        defaultProps={{ hook: true }}
        durationInFrames={Math.round(REELPROCESS2_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelEp01"
        component={ReelEp01}
        defaultProps={{ hook: false }}
        durationInFrames={Math.round(REELEP01_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelEp01Pro"
        component={ReelEp01Pro}
        defaultProps={{ hook: true }}
        durationInFrames={Math.round(REELEP01PRO_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Carousel10"
        component={Carousel10}
        durationInFrames={CAROUSEL10_SLIDES}
        fps={30}
        width={1080}
        height={1350}
      />
      <Still id="StoryNoGoal" component={StoryNoGoal} width={1080} height={1920} />
      <Still id="BBConcept" component={BBConcept} width={1920} height={1240} defaultProps={{ concept: "mirror" as const, title: "", idea: "" }} />
      <Still id="BBSvgPng" component={BBSvgPng} width={1000} height={1000} defaultProps={{ src: "bb-monogram-mulberry.svg", w: 1000, h: 1000 } as SvgPngProps}
        calculateMetadata={({ props }) => ({ width: props.w, height: props.h })} />
      <Still id="BBPost" component={BBPost} width={1080} height={1350} defaultProps={{ kind: "offer" as PostKind }} />
      <Still id="BBHighlight" component={BBHighlight} width={1080} height={1080} defaultProps={{ icon: "laser" as const }} />
      <Still id="BBStory" component={BBStory} width={1080} height={1920} />
      <Still id="BBProfile" component={BBProfile} width={1080} height={1920} />
      <Still id="BBGuide" component={BBGuide} width={2400} height={1500} />
      <Still id="BBOverview" component={BBOverview} width={1920} height={1080} />
      <Still id="BBFontTest" component={BBFontTest} width={1600} height={1400} />
      <Still id="BrandTest" component={BrandTest} width={1080} height={1920} />
    </>
  );
};
