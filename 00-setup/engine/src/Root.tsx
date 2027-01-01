import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
import { IranIsrael } from "./videos/iranisrael/Video";
import { IranIsraelShort } from "./videos/iranisrael/Short";
import { Mosaddegh1953 } from "./videos/mosaddegh1953/Video";
import { Shah1949 } from "./videos/shah1949/Video";
import { Khazal } from "./videos/khazal/Video";
import { TobaccoHarem } from "./videos/tobacco-harem/Video";
// VIDEO-REGISTRY: Claude adds one <Composition> per video below (id = slug in PascalCase, duration from timeline.json).
export const Root: React.FC = () => <>
  <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />
  <Composition id="TobaccoHarem" component={TobaccoHarem} width={1920} height={1080} fps={30} durationInFrames={3624} />
    <Composition id="Khazal" component={Khazal} width={1920} height={1080} fps={30} durationInFrames={3672} />
  <Composition id="Shah1949" component={Shah1949} width={1920} height={1080} fps={30} durationInFrames={1638} />
  <Composition id="IranIsrael" component={IranIsrael} width={1920} height={1080} fps={30} durationInFrames={45900} />
  <Composition id="IranIsraelShort" component={IranIsraelShort} width={1080} height={1920} fps={30} durationInFrames={1050} />
  <Composition id="Mosaddegh1953" component={Mosaddegh1953} width={1920} height={1080} fps={30} durationInFrames={1350} />
</>;
