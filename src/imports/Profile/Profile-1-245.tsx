function BottomNavigation1() {
  return (
    <div className="absolute bottom-0 contents left-[-1px] right-px" data-name="Bottom Navigation">
      <div className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[56px] left-[-1px] right-px" data-name="Bottom Navigation Background" />
    </div>
  );
}

function BottomNavigation() {
  return (
    <div className="absolute bottom-0 contents left-[-1px] right-px" data-name="Bottom Navigation">
      <BottomNavigation1 />
      <p className="-translate-x-1/2 absolute bottom-[42px] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[19px] leading-[normal] left-[58px] not-italic text-[#fbfcf6] text-[15px] text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] tracking-[-0.75px] translate-y-full w-[40px]">home</p>
      <p className="absolute bottom-[43px] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[19px] leading-[normal] not-italic right-[189.5px] text-[#fbfcf6] text-[15px] text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] tracking-[-0.75px] translate-x-1/2 translate-y-full w-[77px]">history</p>
      <p className="absolute bottom-[42px] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[19px] leading-[normal] not-italic right-[59.5px] text-[#fbfcf6] text-[15px] text-center text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] tracking-[-0.75px] translate-x-1/2 translate-y-full w-[77px]">profile</p>
    </div>
  );
}

function EditAppearanceButton1() {
  return (
    <div className="absolute contents left-[27px] right-[27px] top-[191px]" data-name="Edit Appearance Button">
      <div className="absolute bg-[rgba(255,255,255,0.18)] h-[51.542px] left-[27px] right-[27px] rounded-[12px] top-[191px]" data-name="Edit Appearance Button Background" />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[18.891px] leading-[normal] left-[calc(50%-133.85px)] not-italic text-[15px] text-white top-[208px] tracking-[-0.75px] w-[194.336px]">Edit Appearance</p>
    </div>
  );
}

function EditAppearanceButton() {
  return (
    <div className="absolute contents left-[27px] right-[27px] top-[191px]" data-name="Edit Appearance Button">
      <EditAppearanceButton1 />
    </div>
  );
}

function FeedbackFormButton() {
  return (
    <div className="absolute contents left-[28px] right-[26px] top-[263px]" data-name="Feedback Form Button">
      <div className="absolute bg-[rgba(255,255,255,0.18)] h-[51.542px] left-[28px] right-[26px] rounded-[12px] top-[263px]" data-name="Feedback Form Button Background" />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[18.891px] leading-[normal] left-[calc(50%-132.85px)] not-italic text-[15px] text-white top-[280px] tracking-[-0.75px] w-[194.336px]">Feedback Form</p>
    </div>
  );
}

export default function Profile() {
  return (
    <div className="bg-[#fbfcf6] relative size-full" data-name="profile">
      <BottomNavigation />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[47px] leading-[normal] left-[57px] not-italic right-[57px] text-[#fbfcf6] text-[40px] text-center top-[92px] tracking-[-2px]">profile</p>
      <EditAppearanceButton />
      <FeedbackFormButton />
    </div>
  );
}