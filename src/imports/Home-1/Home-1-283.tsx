function Group() {
  return (
    <div className="absolute contents right-[49px] top-[673px]">
      <div className="absolute bg-[rgba(0,0,0,0)] h-[51px] right-[49px] rounded-[18px] top-[673px] w-[267px]" />
      <p className="absolute bottom-[143px] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[18px] leading-[normal] not-italic right-[182px] text-[15px] text-center text-white tracking-[-0.75px] translate-x-1/2 translate-y-full w-[168px]">hold to talk</p>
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

export default function Home() {
  return (
    <div className="bg-[#fbfcf6] relative size-full" data-name="Home">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[36px] leading-[normal] not-italic right-[182.5px] text-[#fbfcf6] text-[40px] text-center text-shadow-[0px_4px_10px_rgba(0,0,0,0.25)] top-[327px] tracking-[-2px] translate-x-1/2 w-[261px]">how are you?</p>
      <Group />
      <Group1 />
      <Group2 />
    </div>
  );
}