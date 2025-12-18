import React from 'react';
import { motion } from "framer-motion";
import { Calendar, Brain, TrendingUp, Search, ShieldCheck, Zap } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Brain className="w-8 h-8 text-[#42cbf5]" />,
      title: "Умный AI-координатор",
      description: "Анализирует ваш GPA, IELTS и опыт, чтобы оценить реальные шансы на поступление и подобрать идеальные программы."
    },
    {
      icon: <Calendar className="w-8 h-8 text-[#42cbf5]" />,
      title: "Единый календарь дедлайнов",
      description: "Забудьте о пропущенных сроках. Все дедлайны FLEX, UWC, DAAD и других программ в одном удобном интерфейсе с уведомлениями."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[#42cbf5]" />,
      title: "Персональная стратегия",
      description: "Мы строим пошаговый план: от подбора летних школ (Stanford, Yale) до написания мотивационных писем."
    },
    {
      icon: <Search className="w-8 h-8 text-[#42cbf5]" />,
      title: "150+ Возможностей",
      description: "Гранты, стипендии, олимпиады (IZhO, Hippo) и программы обмена — всё собрано и отфильтровано под ваши нужды."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-[#42cbf5]" />,
      title: "Валидация профиля",
      description: "Система подскажет, каких сертификатов или активностей не хватает, чтобы сделать вашу заявку конкурентоспособной."
    },
    {
      icon: <Zap className="w-8 h-8 text-[#42cbf5]" />,
      title: "Генератор писем",
      description: "Используйте мощь AI для создания черновиков мотивационных и рекомендательных писем, экономя время и нервы."
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Decor elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#42cbf5]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-[#42cbf5] font-semibold tracking-wide uppercase mb-2">
            Почему мы меняем игру
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Больше, чем просто каталог
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Balam.kz решает главную проблему студентов — хаос в информации. Мы превращаем поиск грантов в структурированный путь к успеху.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#42cbf5] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}