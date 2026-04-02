function Group() {
  return (
    <div className="absolute bottom-0 contents left-0 right-0">
      <div className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[56px] left-0 right-0" />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute bottom-[23px] contents font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[30px] not-italic right-[29px] text-[#fbfcf6] text-[15px] text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] tracking-[-0.75px]">
      <p className="-translate-x-1/2 absolute bottom-[42px] h-[19px] left-[50px] translate-y-full w-[40px]">home</p>
      <p className="absolute bottom-[43px] h-[19px] right-[197.5px] translate-x-1/2 translate-y-full w-[77px]">history</p>
      <p className="absolute bottom-[42px] h-[19px] right-[67.5px] translate-x-1/2 translate-y-full w-[77px]">profile</p>
    </div>
  );
}

function TabBar() {
  return (
    <div className="absolute bottom-0 contents left-0" data-name="tab-bar">
      <Group />
      <Group1 />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[242px] right-[41px] top-[635px]">
      <div className="absolute bg-[rgba(255,255,255,0.18)] h-[34.179px] left-[242px] right-[41px] rounded-[100px] top-[635px]" />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[242px] top-[635px]">
      <Group2 />
      <p className="absolute bottom-[188px] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[13.427px] leading-[normal] not-italic right-[87.5px] text-[10px] text-center text-white tracking-[-0.5px] translate-x-1/2 translate-y-full w-[57px]">{`reflect → `}</p>
    </div>
  );
}

function Questions() {
  return (
    <div className="absolute contents left-[28px] top-[474px]" data-name="questions">
      <div className="absolute bg-[rgba(0,0,0,0.3)] h-[211px] left-[28px] right-[27px] rounded-[13px] top-[474px]" />
      <div className="absolute bottom-[318px] font-['Inter:Light',sans-serif] font-light h-[125px] leading-[0] not-italic right-[326px] text-[12px] text-white tracking-[-0.6px] translate-x-full translate-y-full w-[278px] whitespace-pre-wrap">
        <p className="leading-[normal] mb-0">When did you last truly stop and let yourself just be?</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">
          What tends to pull you back from moments like this one?
          <br aria-hidden="true" />
          <br aria-hidden="true" />
        </p>
        <p className="leading-[normal]">If you designed one small ritual for presence, what would it look like?</p>
      </div>
      <Group3 />
      <p className="absolute bottom-[343.67px] font-['Inter:Light',sans-serif] font-light h-[9.879px] leading-[normal] not-italic right-[326px] text-[10px] text-[rgba(251,252,246,0.42)] tracking-[-0.5px] translate-x-full translate-y-full w-[167.698px]">questions</p>
    </div>
  );
}

function Transcript() {
  return (
    <div className="absolute contents left-[28px] top-[121px]" data-name="transcript">
      <div className="absolute bg-[rgba(0,0,0,0.3)] h-[332.934px] left-[28px] right-[27px] rounded-[12px] top-[121px]" />
      <p className="absolute bottom-[695.16px] font-['Inter:Light',sans-serif] font-light h-[12.479px] leading-[normal] not-italic right-[326px] text-[10px] text-[rgba(251,252,246,0.42)] tracking-[-0.5px] translate-x-full translate-y-full w-[167.698px]">transcript</p>
      <div className="absolute bottom-[673.36px] font-['Inter:Light',sans-serif] font-light h-[276.454px] leading-[0] not-italic right-[326px] text-[12px] text-white tracking-[-0.6px] translate-x-full translate-y-full w-[278px] whitespace-pre-wrap">
        <p className="leading-[normal] mb-0">
          Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me. I felt like a chicken.
          <br aria-hidden="true" />
          <br aria-hidden="true" />
          {`I've been thinking about this a lot lately... the way certain moments just seem to expand when you're actually present for them. Like this morning, I noticed the light through the window and just... stopped. I don't do that enough. Stop, I mean. There's always something pulling at attention — a notification, a task, a worry about tomorrow. But in that moment with the light, none of it mattered.`}
          <br aria-hidden="true" />
          <br aria-hidden="true" />
          Test on a mobile device to experience touch gestures and native features.
        </p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal]">{`Shake your device to open Expo Go's menu, then tap Reload to see your changes.`}</p>
      </div>
    </div>
  );
}

export default function ViewEntry() {
  return (
    <div className="bg-[#fbfcf6] relative size-full" data-name="view-entry">
      <TabBar />
      <Questions />
      <Transcript />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[18.891px] leading-[normal] left-[32px] not-italic text-[15px] text-white top-[77px] tracking-[-0.75px] w-[167.698px]">evening reflections</p>
      <p className="absolute bottom-[782px] font-['Inter:Light',sans-serif] font-light h-[12.594px] leading-[normal] not-italic right-[343px] text-[#d9d9d9] text-[10px] tracking-[-0.5px] translate-x-full translate-y-full w-[167.698px]">March 28, 9:32pm</p>
    </div>
  );
}