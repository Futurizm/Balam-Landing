import React from 'react';
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      content: "Это отличная платформа! Благодаря Balam.kz я не пропустил дедлайн подачи на программу FLEX и теперь учусь в США. AI-помощник реально оценил мои шансы.",
      name: "Алихан С.",
      role: "Финалист FLEX",
      rating: 5
    },
    {
      content: "Всегда мечтала о магистратуре в Европе, но путалась в документах. Balam составил мне четкий план, и я прошла на DAAD! Интерфейс очень удобный.",
      name: "Динара К.",
      role: "Стипендиат DAAD",
      rating: 5
    },
    {
      content: "Полезный ресурс для тех, кто хочет большего. Удобно, что все гранты в одном месте. AI подсказал, какие олимпиады подтянут мой профиль для MIT.",
      name: "Ержан М.",
      role: "Абитуриент MIT",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Истории успеха
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            Студенты, которые уже изменили свою жизнь с Balam.kz
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-8 relative hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#42cbf5]/20" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#f2f542] text-[#f2f542]" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-6 italic relative z-10">
                "{review.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#42cbf5] to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                    {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-sm text-[#42cbf5]">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}