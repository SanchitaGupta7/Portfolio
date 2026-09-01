import Folder from '../components/Folder'
import FuzzyText from '../components/FuzzyText';
import yapai from '../assets/projects/yapai.jpg'
import proconnect from '../assets/projects/proconnect.png'
import confera from '../assets/projects/confera.png'
import { useState } from 'react'

function Projects() {
  const [projectId,setProjectId]=useState(0);

  return (
    <div className="px-15 md:px-25 md:pb-16">
      <h1 className="flex  items-center gap-1 pb-12 text-4xl font-semibold">/ projects &nbsp;<hr className="flex-1"/></h1>
      <div className='w-full md:h-100 flex flex-col md:flex-row justify-around items-center  align-middle pb-8 pt-4 '>
        <Folder setProjectId={setProjectId} color="#D2B48C" size={2} className="custom-folder pt-24 md:ml-10"/>
        
        <div className='card md:w-[50%] p-2 rounded-lg md:h-full mt-30 w-full mb-22 '>
            {projectId==0&&
            <div className=' flex flex-col text-center gap-4 justify-center align-middle items-center pt-[19%] w-full text-wrap pb-[19%] md:pb-0 h-78.5 md:h-auto'>
              <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover>404</FuzzyText>
              <FuzzyText baseIntensity={0.2} hoverIntensity={0.5} enableHover fontSize="3rem" letterSpacing={2}>Not Found</FuzzyText>
            </div>
            }
            {projectId==1&&
            <div className='flex '>
              <div>
                <div className='h-auto object-cover pb-1 w-full' ><img className='rounded' src={yapai}></img></div>
                <div className=''>Real-time context-aware conversation with Gemini 3.1 Flash Lite API. Create multiple threads with independent chat history, formatted responses and voice-to-text input using AssemblyAI API.</div>
              </div>
              <div className='flex flex-col justify-between pl-1 w-full md:w-[11%]'>
                <div className='[writing-mode:vertical-rl] font-semibold tracking-wide text-2xl'>Y
                  a
                  p
                  A
                  I</div>
                <div  className='[writing-mode:vertical-rl] text-2xl flex font-semibold tracking-widest gap-3'>
                  <a href="https://github.com/SanchitaGupta7/YapAI" target="_blank"><svg className='hover:scale-110' xmlns="http://w3.org" viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12.5.75C6.146.75 1 5.896 1 12.25c0 5.083 3.292 9.396 7.854 10.917.573.104.781-.25.781-.552 0-.271-.01-1.052-.015-2.062-3.198.698-3.875-1.542-3.875-1.542-.521-1.323-1.271-1.677-1.271-1.677-1.042-.719.083-.703.083-.703 1.156.083 1.766 1.198 1.766 1.198 1.021 1.75 2.677 1.245 3.333.953.104-.74.401-1.245.729-1.531-2.552-.292-5.234-1.276-5.234-5.698 0-1.26.448-2.292 1.188-3.099-.115-.292-.515-1.469.115-3.057 0 0 .969-.313 3.177 1.188a10.975 10.975 0 0 1 5.75 0c2.208-1.505 3.172-1.188 3.172-1.188.63 1.588.23 2.765.115 3.057.74.807 1.183 1.839 1.183 3.099 0 4.432-2.688 5.401-5.25 5.688.411.359.781 1.063.781 2.146 0 1.552-.016 2.8-.016 3.177 0 .307.203.661.786.547C19.708 21.641 23 17.333 23 12.25 23 5.896 17.854.75 12.5.75Z"/>
                  </svg></a>
                  <a href="https://yap-ai.vercel.app/" target="_blank"><svg className='hover:scale-110' xmlns="http://w3.org" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
                    <path d="M2 12h20"/>
                  </svg></a>
                </div>
              </div>
            </div>
            }
            {projectId==2&&
            <div className='flex '>
              <div>
                <div className='w-full h-auto object-cover pb-1' ><img className='rounded' src={confera}></img></div>
                <div className=''>Real-time video conferencing app featuring peer-to-peer video communication using WebRTC, instant messaging inside rooms and seamless switching between camera and screen sharing streams.</div>
              </div>
              <div className='flex flex-col justify-between  pl-1 w-[11%]'>
                <div className='[writing-mode:vertical-rl] font-semibold tracking-wide text-2xl'>C
                  o
                  n
                  f
                  e
                  r
                  a</div>
                <div  className='[writing-mode:vertical-rl] text-2xl flex font-semibold tracking-widest gap-3'>
                  <a href="https://github.com/SanchitaGupta7/Confera" target="_blank"><svg className='hover:scale-110' xmlns="http://w3.org" viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12.5.75C6.146.75 1 5.896 1 12.25c0 5.083 3.292 9.396 7.854 10.917.573.104.781-.25.781-.552 0-.271-.01-1.052-.015-2.062-3.198.698-3.875-1.542-3.875-1.542-.521-1.323-1.271-1.677-1.271-1.677-1.042-.719.083-.703.083-.703 1.156.083 1.766 1.198 1.766 1.198 1.021 1.75 2.677 1.245 3.333.953.104-.74.401-1.245.729-1.531-2.552-.292-5.234-1.276-5.234-5.698 0-1.26.448-2.292 1.188-3.099-.115-.292-.515-1.469.115-3.057 0 0 .969-.313 3.177 1.188a10.975 10.975 0 0 1 5.75 0c2.208-1.505 3.172-1.188 3.172-1.188.63 1.588.23 2.765.115 3.057.74.807 1.183 1.839 1.183 3.099 0 4.432-2.688 5.401-5.25 5.688.411.359.781 1.063.781 2.146 0 1.552-.016 2.8-.016 3.177 0 .307.203.661.786.547C19.708 21.641 23 17.333 23 12.25 23 5.896 17.854.75 12.5.75Z"/>
                  </svg></a>
                  <a href="https://conferafrontend-9maa.onrender.com" target="_blank"><svg className='hover:scale-110' xmlns="http://w3.org" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
                    <path d="M2 12h20"/>
                  </svg></a>
                </div>
              </div>
            </div>
            }
            {projectId==3&&
            <div className='flex '>
              <div>
                <div className='h-auto object-cover pb-1 w-full' ><img className='rounded' src={proconnect}></img></div>
                <div className=''>Networking platform where users can create professional profiles, connect with others, share posts, interact through comments and likes, and generate resumes directly from their profile data.</div>
              </div>
              <div className='flex flex-col justify-between  pl-1 w-[11%]'>
                <div className='[writing-mode:vertical-rl] font-semibold tracking-wide  text-2xl'>P
                  r
                  o
                  C
                  o
                  n
                  n
                  e
                  c
                  t</div>
                <div  className='[writing-mode:vertical-rl] text-2xl flex font-semibold tracking-widest gap-3'>
                  <a href="https://github.com/SanchitaGupta7/ProConnect" target="_blank"><svg className='hover:scale-110' xmlns="http://w3.org" viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <path d="M12.5.75C6.146.75 1 5.896 1 12.25c0 5.083 3.292 9.396 7.854 10.917.573.104.781-.25.781-.552 0-.271-.01-1.052-.015-2.062-3.198.698-3.875-1.542-3.875-1.542-.521-1.323-1.271-1.677-1.271-1.677-1.042-.719.083-.703.083-.703 1.156.083 1.766 1.198 1.766 1.198 1.021 1.75 2.677 1.245 3.333.953.104-.74.401-1.245.729-1.531-2.552-.292-5.234-1.276-5.234-5.698 0-1.26.448-2.292 1.188-3.099-.115-.292-.515-1.469.115-3.057 0 0 .969-.313 3.177 1.188a10.975 10.975 0 0 1 5.75 0c2.208-1.505 3.172-1.188 3.172-1.188.63 1.588.23 2.765.115 3.057.74.807 1.183 1.839 1.183 3.099 0 4.432-2.688 5.401-5.25 5.688.411.359.781 1.063.781 2.146 0 1.552-.016 2.8-.016 3.177 0 .307.203.661.786.547C19.708 21.641 23 17.333 23 12.25 23 5.896 17.854.75 12.5.75Z"/>
                  </svg></a>
                  <a href="https://pro-connect-six-sooty.vercel.app/" target="_blank"><svg xmlns="http://w3.org" className='hover:scale-110' viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
                    <path d="M2 12h20"/>
                  </svg></a>
                </div>
              </div>
            </div>
            }
        </div>
      </div>
    </div>
  )
}

export default Projects
