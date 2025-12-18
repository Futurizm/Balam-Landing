import React from 'react';
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const loginUrl = "https://balamkz-5bd65d38.base44.app/login?from_url=https%3A%2F%2Fbalamkz-5bd65d38.base44.app%2F";

  const navLinks = [
    { name: "Возможности", href: "#features" },
    { name: "Преимущества", href: "#benefits" },
    { name: "Отзывы", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-8 h-8 rounded-full bg-[#42cbf5] flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-bold text-2xl tracking-tight text-gray-900">
              Balam<span className="text-[#42cbf5]">.kz</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-[#42cbf5] transition-colors font-medium text-sm"
              >
                {link.name}
              </a>
            ))}
            <Button 
              asChild
              className="bg-[#42cbf5] hover:bg-[#3baecf] text-white rounded-full px-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <a href={loginUrl}>Войти</a>
            </Button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 absolute w-full"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#42cbf5] hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 pb-2">
                <Button 
                  asChild
                  className="w-full bg-[#42cbf5] hover:bg-[#3baecf] text-white"
                >
                  <a href={loginUrl}>Войти</a>
                </Button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}