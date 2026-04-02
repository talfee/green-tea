function Transcript() {
  return (
    <div className="absolute contents left-[30px] right-[25px] top-[162px]" data-name="transcript">
      <div className="absolute bg-[rgba(0,0,0,0.3)] h-[332.934px] left-[30px] right-[25px] rounded-[12px] top-[162px]" />
      <p className="absolute bottom-[654.16px] font-['Inter:Light',sans-serif] font-light h-[12.479px] leading-[normal] not-italic right-[324px] text-[10px] text-[rgba(251,252,246,0.42)] tracking-[-0.5px] translate-x-full translate-y-full w-[167.698px]">transcript</p>
      <div className="absolute bottom-[632.36px] font-['Inter:Light',sans-serif] font-light h-[276.454px] leading-[0] not-italic right-[324px] text-[12px] text-white tracking-[-0.6px] translate-x-full translate-y-full w-[278px] whitespace-pre-wrap">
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

function Group1() {
  return (
    <div className="absolute bottom-0 contents left-0 right-0">
      <div className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[56px] left-0 right-0" />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute bottom-[23px] contents font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[30px] not-italic right-[29px] text-[#fbfcf6] text-[15px] text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] tracking-[-0.75px]">
      <p className="-translate-x-1/2 absolute bottom-[42px] h-[19px] left-[50px] translate-y-full w-[40px]">home</p>
      <p className="absolute bottom-[43px] h-[19px] right-[197.5px] translate-x-1/2 translate-y-full w-[77px]">history</p>
      <p className="absolute bottom-[42px] h-[19px] right-[67.5px] translate-x-1/2 translate-y-full w-[77px]">profile</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute bottom-[258px] contents right-[197px]">
      <div className="absolute bg-[rgba(0,0,0,0)] h-[51px] right-[197px] rounded-[30px] top-[524px] w-[142px]" />
      <p className="absolute bottom-[292px] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[18px] leading-[normal] not-italic right-[266.14px] text-[15px] text-center text-white tracking-[-0.75px] translate-x-1/2 translate-y-full w-[89.348px]">discard</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[198px] right-[36px] top-[524px]">
      <div className="absolute bg-[rgba(255,255,255,0.3)] h-[51.542px] left-[198px] right-[36px] rounded-[30px] top-[524px]" />
      <div className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[18.891px] leading-[0] left-[calc(50%+83.05px)] not-italic text-[15px] text-center text-white top-[541px] tracking-[-0.75px] w-[85.363px]">
        <p className="leading-[normal] mb-0">save entry</p>
        <p className="leading-[normal]">&nbsp;</p>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents right-[36px] top-[524px]">
      <Group3 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[36px] right-[36px] top-[524px]">
      <Group />
      <Group4 />
    </div>
  );
}

export default function EntryReview() {
  return (
    <div className="bg-[#fbfcf6] relative size-full" data-name="entry-review">
      <Transcript />
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[36px] leading-[normal] left-[184.5px] not-italic text-[#fbfcf6] text-[40px] text-center top-[73px] tracking-[-2px] w-[261px]">review entry</p>
      <Group1 />
      <Group2 />
      <Group5 />
    </div>
  );
}