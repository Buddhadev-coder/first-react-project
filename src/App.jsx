import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header className='bg-black py-3'>
        <div className='container mx-auto'>
          <div className='flex justify-between items-center'>
            <div className='logo'>
              <h1 className='text-3xl font-bold  text-white uppercase'>
                News App
              </h1>
            </div>
            <nav>
              <ul className='flex space-x-4 items-center'>

                <li><a href="#" className="text-white uppercase">Home</a></li>
                <li><a href="#" className="text-white uppercase">About</a></li>
                <li><a href="#" className="text-white uppercase">Contact</a></li>
                <li><a href="#" className="text-white uppercase">Categories</a></li>

              </ul>
            </nav>

            <div className='flex gap-3'>
              <a href="#" className="text-black uppercase px-8 py-2 rounded-[15px] bg-white hover:bg-[#219ebc] transition-all 0.3s ease-in">Login</a>
              <a href="#" className="text-black uppercase px-8 py-2 rounded-[15px] bg-white hover:bg-[#219ebc] transition-all 0.3s ease-in">Register</a>
            </div>
          </div>
        </div>
      </header>

    </>
  )
}

export default App
