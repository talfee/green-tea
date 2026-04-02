function Group() {
  return (
    <div className="absolute contents right-[57px] top-[672px]">
      <div className="absolute bg-[rgba(0,0,0,0)] h-[51px] right-[57px] rounded-[18px] top-[672px] w-[267px]" />
      <p className="absolute bottom-[144px] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[18px] leading-[normal] not-italic right-[187px] text-[15px] text-center text-white tracking-[-0.75px] translate-x-1/2 translate-y-full w-[168px]">release to end</p>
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

export default function RecordingScreen() {
  return (
    <div className="bg-[#fbfcf6] relative size-full" data-name="recording-screen">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[36px] leading-[normal] left-[57px] not-italic right-[57px] text-[#fbfcf6] text-[40px] text-center top-[228px] tracking-[-2px]">listening...</p>
      <Group />
      <Group1 />
      <Group2 />
      <p className="-translate-x-1/2 absolute font-['Inter:Light',sans-serif] font-light h-[276px] leading-[normal] left-[184.5px] not-italic text-[12px] text-center text-white top-[321px] tracking-[-0.6px] w-[217px] whitespace-pre-wrap">
        Today felt like a turning point. I finally said what I needed to say and it felt like relief washing over me. I felt like a chicken.
        <br aria-hidden="true" />
        <br aria-hidden="true" />
        {`I've been thinking about this a lot lately... the way certain moments just seem to expand when you're actually present for them. Like this morning, I noticed the light through the window and just... stopped. I don't do that enough. Stop, I mean. There's always something pulling at attention — a notification, a task, a worry about tomorrow...`}
      </p>
    </div>
  );
}