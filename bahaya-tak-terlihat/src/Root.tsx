import React from "react";
import { Composition, Still } from "remotion";
import { Cover1, Cover2, Cover3, Cover4, Cover5, Cover6, Cover7, Cover8, Cover9, Cover10, Cover11, Cover12, Cover13, Cover14, Cover15, Cover16, Cover17, Cover18 } from "./Covers";
import { AvatarA, AvatarB, ProfilePicture } from "./Avatar";
import { CharTest } from "./CharTest";
import { Moodboard } from "./Moodboard";
import { CastLineup, CastSheet, HalusCreep } from "./CastLineup";
import { ConceptA } from "./castConcepts/ConceptA";
import { ConceptB, NaylaOptions } from "./castConcepts/ConceptB";
import { ConceptC } from "./castConcepts/ConceptC";
import { Cast25LineupA, Cast25LineupB, Cast25Sheet } from "./Cast25Lineup";
import { FPS, H, W } from "./brand";
import { Ep13Frame, EP13_BOARD_SHOTS } from "./story/Ep13Board";
import { HOOKCTA } from "./ep/hookcta";
import { Ep1 } from "./ep/Ep1";
import { Ep2 } from "./ep/Ep2";
import { Ep3 } from "./ep/Ep3";
import { Ep4 } from "./ep/Ep4";
import { Ep5 } from "./ep/Ep5";
import { Ep6 } from "./ep/Ep6";
import { Ep7 } from "./ep/Ep7";
import { Ep8 } from "./ep/Ep8";
import { Ep9 } from "./ep/Ep9";
import { Ep10 } from "./ep/Ep10";
import { Ep11 } from "./ep/Ep11";
import { Ep12 } from "./ep/Ep12";
import { Ep13 } from "./ep/Ep13";
import { Ep14 } from "./ep/Ep14";
import { Ep15 } from "./ep/Ep15";
import { Ep16 } from "./ep/Ep16";
import { Ep17 } from "./ep/Ep17";
import { Ep18 } from "./ep/Ep18";

/** 1080x1920 @60fps. Render 4K (2160x3840) dengan --scale=2. */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="EP1-CO2" component={Ep1} durationInFrames={Math.ceil(HOOKCTA[1].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP2-Getaran" component={Ep2} durationInFrames={Math.ceil(HOOKCTA[2].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP3-Bising" component={Ep3} durationInFrames={Math.ceil(HOOKCTA[3].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP4-Panas" component={Ep4} durationInFrames={Math.ceil(HOOKCTA[4].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP5-DebuSilika" component={Ep5} durationInFrames={Math.ceil(HOOKCTA[5].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP6-KarbonMonoksida" component={Ep6} durationInFrames={Math.ceil(HOOKCTA[6].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP7-Psikosomatik" component={Ep7} durationInFrames={Math.ceil(HOOKCTA[7].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP8-NotifMalam" component={Ep8} durationInFrames={Math.ceil(HOOKCTA[8].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP9-Doomscrolling" component={Ep9} durationInFrames={Math.ceil(HOOKCTA[9].total * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP10-Tersetrum" component={Ep10} durationInFrames={Math.ceil((HOOKCTA[10]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP11-BebanIbu" component={Ep11} durationInFrames={Math.ceil((HOOKCTA[11]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP12-Perundungan" component={Ep12} durationInFrames={Math.ceil((HOOKCTA[12]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP13-GasBocor" component={Ep13} durationInFrames={Math.ceil((HOOKCTA[13]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP14-BotolNyaru" component={Ep14} durationInFrames={Math.ceil((HOOKCTA[14]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP15-AirPanas" component={Ep15} durationInFrames={Math.ceil((HOOKCTA[15]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP16-SaladLicik" component={Ep16} durationInFrames={Math.ceil((HOOKCTA[16]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP17-GarisFinis" component={Ep17} durationInFrames={Math.ceil((HOOKCTA[17]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Composition id="EP18-BantalBara" component={Ep18} durationInFrames={Math.ceil((HOOKCTA[18]?.total ?? 70) * FPS)} fps={FPS} width={W} height={H} />
    <Still id="Cover-EP1" component={Cover1} width={W} height={H} />
    <Still id="Cover-EP2" component={Cover2} width={W} height={H} />
    <Still id="Cover-EP3" component={Cover3} width={W} height={H} />
    <Still id="Cover-EP4" component={Cover4} width={W} height={H} />
    <Still id="Cover-EP5" component={Cover5} width={W} height={H} />
    <Still id="Cover-EP6" component={Cover6} width={W} height={H} />
    <Still id="Cover-EP7" component={Cover7} width={W} height={H} />
    <Still id="Cover-EP8" component={Cover8} width={W} height={H} />
    <Still id="Cover-EP9" component={Cover9} width={W} height={H} />
    <Still id="Cover-EP10" component={Cover10} width={W} height={H} />
    <Still id="Cover-EP11" component={Cover11} width={W} height={H} />
    <Still id="Cover-EP12" component={Cover12} width={W} height={H} />
    <Still id="Cover-EP13" component={Cover13} width={W} height={H} />
    <Still id="Cover-EP14" component={Cover14} width={W} height={H} />
    <Still id="Cover-EP15" component={Cover15} width={W} height={H} />
    <Still id="Cover-EP16" component={Cover16} width={W} height={H} />
    <Still id="Cover-EP17" component={Cover17} width={W} height={H} />
    <Still id="Cover-EP18" component={Cover18} width={W} height={H} />
    <Still id="Avatar-A" component={AvatarA} width={1080} height={1080} />
    <Still id="Avatar-B" component={AvatarB} width={1080} height={1080} />
    <Still id="Moodboard-EP10-12" component={Moodboard} width={W} height={H} />
    <Still id="ProfilePicture" component={ProfilePicture} width={1080} height={1080} />
    <Still id="Cast-Lineup" component={CastLineup} width={W} height={H} />
    <Still id="Cast-Sheet" component={CastSheet} width={W} height={H} />
    <Still id="Concept-A" component={ConceptA} width={W} height={H} defaultProps={{ silhouette: false }} />
    <Still id="Concept-B" component={ConceptB} width={W} height={H} defaultProps={{ silhouette: false }} />
    <Still id="Concept-C" component={ConceptC} width={W} height={H} defaultProps={{ silhouette: false }} />
    <Still id="Concept-A-Silhouette" component={ConceptA} width={W} height={H} defaultProps={{ silhouette: true }} />
    <Still id="Concept-B-Silhouette" component={ConceptB} width={W} height={H} defaultProps={{ silhouette: true }} />
    <Still id="Concept-C-Silhouette" component={ConceptC} width={W} height={H} defaultProps={{ silhouette: true }} />
    <Still id="Concept-B-Final" component={ConceptB} width={W} height={H} defaultProps={{ silhouette: false }} />
    <Still id="Nayla-Options" component={NaylaOptions} width={W} height={H} />
    <Still id="Cast25-Lineup-A" component={Cast25LineupA} width={W} height={H} />
    <Still id="Cast25-Lineup-B" component={Cast25LineupB} width={W} height={H} />
    <Still id="Cast25-Sheet" component={Cast25Sheet} width={W} height={H} />
    <Still id="SiHalus-Creep" component={HalusCreep} width={1080} height={1080} />
    {EP13_BOARD_SHOTS.map((n) => (
      <Still key={n} id={`EP13-Board-${n}`} component={Ep13Frame} defaultProps={{ shot: n }} width={W} height={H} />
    ))}
    <Composition id="CharTest" component={CharTest} durationInFrames={60} fps={FPS} width={W} height={H} />
  </>
);
