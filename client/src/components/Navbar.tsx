import React from 'react'
import { FiMenu } from 'react-icons/fi'

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-end px-6 py-6 border-none bg-transparent">
            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8">
                    {/* <a href="#team" className="text-sm font-semibold text-neutral-400 hover:text-white transition-colors">The Team</a>
                    <a href="#blog" className="text-sm font-semibold text-neutral-400 hover:text-white transition-colors">Blog</a>
                    <a href="#contact" className="text-sm font-semibold text-neutral-400 hover:text-white transition-colors">Contact</a> */}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
                <button className="text-neutral-400 hover:text-white transition-colors">
                    <FiMenu size={24} />
                </button>
            </div>
        </nav>
    )
}

export default Navbar