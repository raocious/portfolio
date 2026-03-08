import React from 'react';

export default function Footer() {
    return (
        <footer className="min-h-screen w-full flex items-center justify-cente">
            <div className="w-full ">
                <div className="p-8 sm:p-12 md:p-16 lg:p-20 bg-amber-500">
                    {/* Contact Information */}
                    <div className="text-gray-600 text-sm sm:text-base space-y-1 mb-12 sm:mb-16 md:mb-20 self-end">
                        <p>Email: raoayyan670@gmail.com</p>
                        <p>+92 335 7070044</p>
                        <p>Punjab, Pakistan</p>
                        <p>Near Post Office, Lodhran</p>
                        <p className="mt-4 sm:mt-6">
                            gmt+1 / gmt+2 (same as london, berlin,<br />
                            madrid, warsaw, and amsterdam)
                        </p>
                    </div>

                    {/* Signature */}
                    <div className="flex justify-center my-16 sm:my-20 md:my-24">
                        <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-signature">
                            <svg viewBox="0 0 400 120" className="w-full max-w-md" xmlns="http://www.w3.org/2000/svg">
                                <text x="10" y="80" fill="currentColor" style={{ fontFamily: 'Brush Script MT, cursive', fontSize: '72px' }}>
                                    e.borisova
                                </text>
                            </svg>
                        </div>
                    </div>

                    {/* Bottom Section */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 sm:gap-4 text-xs sm:text-sm text-gray-500 mt-12 sm:mt-16 md:mt-20">
                        <div className="max-w-xs">
                            <p>Hands on English, Urdu and Arabic</p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start sm:items-end w-full sm:w-auto">
                            <p className="order-2 sm:order-1">Rao Ayyan Akhtar</p>
                            <p className="order-1 sm:order-2">© 2024</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}