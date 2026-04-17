import React from 'react'
import img1 from '../assets/heroimg1.png'
import img2 from '../assets/heroimg2.png'

const Hero = () => {
    return (
        <div className="text-center py-16 px-6 bg-gray-50">

            <p className="text-sm text-gray-500 mb-2">
                Aligned with FYUGP norms.
            </p>

            <h1 className="text-4xl font-bold leading-tight">
                BUILD YOUR <br />
                SKILL <span className="text-blue-500">PORTFOLIO</span>
            </h1>

            <p className="text-gray-600 mt-4 max-w-xl mx-auto">
                Gain practical experience with real-world projects.
                Elevate your career with industry-relevant skills.
            </p>

            <button className="mt-6 bg-blue-500 text-white px-6 py-2 rounded-lg shadow">
                Start Internship →
            </button>

            {/* Images */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">

                <div className="h-64 rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 to-blue-500">
                    <img
                        src={img1}
                        alt="hero"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="h-64 rounded-2xl overflow-hidden bg-green-200">
                    <img
                        src={img2}
                        alt="hero"
                        className="w-full h-full object-cover"
                    />
                </div>

            </div>

        </div>
    )
}

export default Hero