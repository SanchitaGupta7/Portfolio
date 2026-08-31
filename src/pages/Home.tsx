import Lanyard from "../components/Lanyard";
import profilePic from "../assets/lanyard/profilePic.jpg";

function Home() {

  return (
    <div className="flex flex-col md:flex-row mx-5 md:ml-30 mt-15  px-5 ">
        <div className="w-full h-full flex flex-col pt-17.5 md:pt-47.5 ">
          <div className="text-6xl pb-7.5 ">hi, <span className="text-(--hero-text) font-semibold ">sanchita</span> here. <span className=" bg-[#64baaa] w-0.5 h-15 inline-block justify-center align-middle rounded-lg animate-[blink_1s_steps(1)_infinite]"> </span></div>
          <div className="text-md leading-7 pb-10">Full-stack developer and craft enthusiast in Bhubaneswar. I build web-apps by day and make strange little projects by night. Occasionally both happen at the same time.</div>
          <a href="mailto:guptasanchitas851@gmail.com" className="btn border h-fit w-fit flex items-center gap-2 py-3 px-5 rounded cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
            Say hi!
         </a>
        </div>
        <Lanyard
          position={[0,0,24]}
          gravity={[0,-40,0]}
          frontImage={profilePic}
          backImage={profilePic}
          imageFit="cover"
          lanyardWidth={1}
        />
      </div>
  )
}

export default Home