import logo from '../assets/logo.png'
import { format } from 'date-fns'

function Header() {
  return (
    <div >
    <div className="flex justify-center ">
      <img className='w-[400px] ' src={logo} alt="" />
      </div>
      <p className='text-accent text-[16px] text-center mt-5'>Journalism Without Fear or Favour</p>
      <p className="font-medium text-center text-[18px]">{format(new Date(),"EEEE, LLLL LL yyyy")}</p>
    </div>
  )
}

export default Header