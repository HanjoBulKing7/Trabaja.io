import HeroVideo from '../assets/hero_final.mp4'

const Login = () => {
  return (
    <div className='w-full h-full bg-[#0a1628] justify-between grid grid-cols-2'>

        <div className="h-full rounded-2xl justify-center flex flex-row">
            <video 
            autoPlay 
            loop 
            muted 
            className="w-50% h-fit"
            >
                <source src={HeroVideo} type="video/webm" />
            </video>
        </div>
        <div className='flex flex-row items-center justify-center'>
            <h1 className='text-3xl text-white'>Bienvenido de nuevo</h1>
        </div>

    </div>
  )
}

export default Login        