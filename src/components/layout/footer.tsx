"use client";

import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-[#4D869C] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
            {/* About Section */}
            <div>
            <h2 className="text-xl font-bold mb-4">Explore Vibe Tours & Transfers</h2>
            <p className="text-sm">
                Explore Vibe Tours & Transfers is your trusted partner for comfortable taxi rides and unforgettable tours across Sri Lanka. Let us take you where adventure awaits.
            </p>
            </div>

            {/* Quick Links */}
            <div>
            <h2 className="text-xl font-bold mb-4">Quick Links</h2>
            <ul className="space-y-2">
                <li><Link href="/" className="hover:text-yellow-300 transition">Home</Link></li>
                <li><Link href="/booking" className="hover:text-yellow-300 transition">Taxi Booking</Link></li>
                <li><Link href="/packages" className="hover:text-yellow-300 transition">Tour Packages</Link></li>
                <li><Link href="/contact" className="hover:text-yellow-300 transition">Contact Us</Link></li>
                <li><Link href="/reviews" className="hover:text-yellow-300 transition">Reviews</Link></li>
            </ul>
            </div>

            {/* Contact & Social */}
            <div>
            <h2 className="text-xl font-bold mb-4">Contact</h2>
            <ul className="mt-2 space-y-1 text-sm">
                <li>+94 77 307 1896</li>
                <li>info@explorevibetours.com</li>
                <li>Colombo, Sri Lanka</li>
            </ul>

            <h2 className="text-xl font-bold mt-6 mb-2">Follow Us</h2>
            <div className="flex items-center space-x-4">
                <Link href="#" aria-label="Facebook" className="hover:text-yellow-300">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.987h-2.54v-2.892h2.54V9.797c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.462h-1.26c-1.242 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.892h-2.33V21.88C18.343 21.128 22 16.991 22 12z" />
                </svg>
                </Link>
                <Link href="#" aria-label="Instagram" className="hover:text-yellow-300">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm5.25-.88a1.12 1.12 0 11-2.24 0 1.12 1.12 0 012.24 0z"/>
                </svg>
                </Link>
                <Link href="#" aria-label="WhatsApp" className="hover:text-yellow-300">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12.004 2C6.478 2 2 6.478 2 12c0 1.993.516 3.853 1.412 5.438L2 22l4.575-1.414A9.96 9.96 0 0012.004 22c5.526 0 10.004-4.478 10.004-10S17.53 2 12.004 2zm5.97 13.438c-.257.72-1.484 1.36-2.04 1.45-.547.092-1.297.131-3.167-.648-2.226-.91-3.644-3.26-3.748-3.413-.105-.154-.875-1.44-.875-2.744 0-1.305.672-1.947.907-2.212.236-.265.517-.331.69-.331.172 0 .343 0 .494.003.16.004.376-.06.588.443.21.503.711 1.738.776 1.862.064.124.107.27.014.437-.092.167-.14.27-.274.418-.135.149-.288.33-.41.443-.135.124-.27.263-.127.517.144.254.637 1.05 1.368 1.694.948.81 1.74 1.07 2.008 1.191.267.123.42.103.574-.063.155-.165.674-.77.854-1.04.18-.27.37-.223.62-.134.248.09 1.556.73 1.827.862.27.132.452.197.516.306.064.11.064.64-.193 1.36z"/>
                </svg>
                </Link>
                <Link href="#" aria-label="Twitter" className="hover:text-yellow-300">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M23 3a10.9 10.9 0 01-3.14.86 4.48 4.48 0 001.96-2.48 9.14 9.14 0 01-2.83 1.08A4.51 4.51 0 0016.11 2c-2.5 0-4.51 2.04-4.51 4.54 0 .36.04.71.12 1.05-3.75-.18-7.07-1.98-9.29-4.71a4.39 4.39 0 00-.61 2.28c0 1.57.8 2.96 2.01 3.77a4.48 4.48 0 01-2.05-.57v.06c0 2.2 1.55 4.03 3.61 4.45a4.5 4.5 0 01-2.04.08c.58 1.8 2.27 3.12 4.26 3.16A9.01 9.01 0 012 19.54 12.7 12.7 0 008.29 21c7.55 0 11.67-6.27 11.67-11.7 0-.18 0-.35-.01-.53A8.18 8.18 0 0023 3z"/>
                </svg>
                </Link>
                <Link href="#" aria-label="LinkedIn" className="hover:text-yellow-300">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.036-1.852-3.036-1.853 0-2.136 1.446-2.136 2.938v5.667H9.354V9h3.414v1.561h.047c.476-.9 1.637-1.852 3.37-1.852 3.6 0 4.264 2.368 4.264 5.451v6.292zM5.337 7.433a2.062 2.062 0 11.001-4.124 2.062 2.062 0 01-.001 4.124zm1.778 13.019H3.56V9h3.555v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.729v20.542C0 23.229.792 24 1.771 24h20.451C23.205 24 24 23.229 24 22.271V1.729C24 .771 23.205 0 22.225 0z"/>
                </svg>
                </Link>
                <Link href="#" aria-label="Telegram" className="hover:text-yellow-300">
                <svg viewBox="0 0 240 240" fill="currentColor" className="w-5 h-5">
                    <path d="M120 0C53.7 0 0 53.7 0 120s53.7 120 120 120 120-53.7 120-120S186.3 0 120 0zm55.2 80.6l-22.4 105c-1.7 7.9-6.2 9.9-12.5 6.2l-34.6-25.6-16.7 16.1c-1.8 1.8-3.3 3.3-6 3.3l2.1-30.1 54.7-49.5c2.4-2.1-.5-3.3-3.7-1.2l-67.5 42.5-29-9c-6.3-1.9-6.4-6.3 1.3-9.3l113.4-44c5.2-2 9.7.9 8.5 9.6z"/>
                </svg>
                </Link>
            </div>
            </div>
        </div>

        <div className="mt-10 border-t border-white/30 pt-4 text-center text-sm text-white/80">
            &copy; {new Date().getFullYear()} Explore Vibe Tours & Transfers Sri Lanka. All rights reserved.
        </div>
        </footer>
    );
};

export default Footer;
