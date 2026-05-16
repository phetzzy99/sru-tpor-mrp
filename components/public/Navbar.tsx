"use client";

import { useEffect, useState } from "react";

export default function Navbar({ subtitle }: { subtitle: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-40 top-0 start-0 border-b border-gray-200 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
            <i className="fas fa-university" />
          </div>
          <div>
            <span className="self-center text-xl font-bold whitespace-nowrap text-primary">
              ทปอ.มรภ.
            </span>
            <p className="text-xs text-gray-500 hidden sm:block">{subtitle}</p>
          </div>
        </a>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <a
            href="#documents"
            className="text-white bg-primary hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center transition-colors"
          >
            <i className="fas fa-file-download mr-2" /> เอกสารการประชุม
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-expanded={open}
          >
            <span className="sr-only">เปิดเมนู</span>
            <i className="fas fa-bars text-xl" />
          </button>
        </div>
        <div
          className={`${open ? "" : "hidden"} items-center justify-between w-full md:flex md:w-auto md:order-1`}
        >
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent">
            <li>
              <a
                href="#home"
                className="block py-2 px-3 text-primary bg-blue-100 rounded md:bg-transparent md:text-primary md:p-0 font-semibold"
                aria-current="page"
              >
                หน้าแรก
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="block py-2 px-3 text-gray-700 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-primary md:p-0 transition-colors"
              >
                เกี่ยวกับงาน
              </a>
            </li>
            <li>
              <a
                href="#schedule"
                className="block py-2 px-3 text-gray-700 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-primary md:p-0 transition-colors"
              >
                กำหนดการ
              </a>
            </li>
            <li>
              <a
                href="#location"
                className="block py-2 px-3 text-gray-700 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-primary md:p-0 transition-colors"
              >
                สถานที่
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
