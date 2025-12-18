import React from 'react';
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Globe, GraduationCap, Sparkles } from "lucide-react";

export default function Hero() {
  const loginUrl = "https://balamkz-5bd65d38.base44.app/login?from_url=https%3A%2F%2Fbalamkz-5bd65d38.base44.app%2F";

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#42cbf5]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#f2f542]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#f2f542]/20 text-gray-800 text-sm font-semibold mb-6 border border-[#f2f542]/50">
              <Sparkles className="w-4 h-4 mr-2 text-[#42cbf5]" />
              Твой путь к глобальному образованию
            </span>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 leading-tight">
              Открой мир возможностей с <span className="text-[#42cbf5] relative inline-block">
                Balam
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#f2f542]" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.6"/>
                </svg>
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Единый цифровой календарь с 50+ грантами, стипендиями и олимпиадами. 
              Умный AI-координатор построит твой персональный путь от заявки до приглашения.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                asChild
                size="lg"
                className="bg-[#42cbf5] hover:bg-[#3baecf] text-white text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <a href={loginUrl}>
                  Начать путешествие
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="text-gray-600 border-gray-200 hover:bg-gray-50 text-lg px-8 py-6 rounded-full"
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
              >
                Узнать больше
              </Button>
            </div>
          </motion.div>

          {/* Floating Stats/Elements */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <div className="p-6 rounded-2xl bg-white shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-[#42cbf5]" />
              </div>
              <h3 className="font-bold text-2xl text-gray-900">50+</h3>
              <p className="text-gray-500">Международных программ</p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-yellow-500" />
              </div>
              <h3 className="font-bold text-2xl text-gray-900">AI</h3>
              <p className="text-gray-500">Персональный анализ</p>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="font-bold text-2xl text-gray-900">80%+</h3>
              <p className="text-gray-500">Точность прогнозов</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}