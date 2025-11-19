import React from 'react'
import Link from "next/link"
const Navbar = () => {
    return(
        <div>
            <nav className="bg-white p-4">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="text-green-600  font-bold text-xl">
                        SHABANGU
                    </div>
                    <div className='px-10 gap-6 text-sm flex font-semibold'>
                        <Link href="/" className="text-gray-700 hover:text-green-600 mx-2">Home</Link>
                        <Link href="/about" className="text-gray-700 hover:text-green-600 mx-2">About</Link>
                        <Link href="/contact" className="text-gray-700 hover:text-green-600 mx-2">Contact</Link>
                    </div>
                    <div>
                        <button className="bg-white text-gray-700 text-sm font-semibold px-4 py-2 rounded hover:bg-green-700 hover:text-white border border-1 border-green-600">Get Started</button>
                    </div>
                </div>
            </nav>
            
        </div>
    )
}
export default Navbar;