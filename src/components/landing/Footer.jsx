import React from 'react';
import { Button } from "@/components/ui/button";

export default function Footer() {
  const loginUrl = "https://balamkz-5bd65d38.base44.app/login?from_url=https%3A%2F%2Fbalamkz-5bd65d38.base44.app%2F";

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-[#42cbf5] flex items-center justify-center">
                    <span className="text-white font-bold text-lg">B</span>
                </div>
                <span className="font-bold text-2xl tracking-tight text-white">
                Balam<span className="text-[#42cbf5]">.kz</span>
                </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Инновационная платформа для амбициозных студентов Казахстана. Твой проводник в мир глобального образования.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4 text-[#f2f542]">Навигация</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#features" className="hover:text-white transition-colors">Возможности</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Отзывы</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#f2f542]">Программы</h3>
            <ul className="space-y-3 text-gray-400">
              <li>Гранты и Стипендии</li>
              <li>Олимпиады</li>
              <li>Стажировки</li>
              <li>Летние школы</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-[#f2f542]">Начни сейчас</h3>
            <p className="text-gray-400 text-sm mb-4">
              Не упусти свой шанс на образование мечты.
            </p>
            <Button 
              asChild
              className="w-full bg-[#42cbf5] hover:bg-[#3baecf] text-white"
            >
              <a href={loginUrl}>Создать аккаунт</a>
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Balam.kz. Все права защищены.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Telegram</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}