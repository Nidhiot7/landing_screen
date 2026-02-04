import React from 'react'
import { Button } from './ui/button'

function Header() {
    return (
            <header className="bg-wheat-800 flex font-medium items-center border-y-1 border-gray-900 z-900">
                <Button className="border-none m-[3px] bg-inherit">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" className="w-[18px] text-gray">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>

                </Button>
                
                    <p className="text-[16px] text-gray-900 mb-[15px] font-bold">devtask</p>

                <Button className="border-none m-[3px] bg-inherit">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                        stroke-width="1.5" stroke="currentColor" className="w-[16px] text-gray">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>

                </Button>

                <h5>Landing Screen</h5>

            </header>
    )
}

export default Header