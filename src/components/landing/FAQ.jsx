import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "Как работает AI-координатор?",
      answer: "Наш алгоритм анализирует ваши данные (GPA, уровень языка, внеклассные активности) и сравнивает их с требованиями 150+ программ. Он выдает вероятность поступления и рекомендации по улучшению профиля."
    },
    {
      question: "Для кого подходит Balam.kz?",
      answer: "Платформа создана для школьников (9-12 классы), студентов бакалавриата и магистратуры, которые ищут гранты, стажировки и программы обмена за рубежом."
    },
    {
      question: "Это платно?",
      answer: "У нас есть базовый бесплатный тариф, который дает доступ к каталогу грантов. Расширенные функции AI-анализа и генерации документов доступны в премиум-подписке."
    },
    {
      question: "Какие программы есть в базе?",
      answer: "Мы агрегируем программы со всего мира: FLEX, UWC, DAAD, Fulbright, Chevening, стипендии университетов Лиги Плюща, а также олимпиады вроде IZhO и летние школы."
    },
    {
      question: "Помогает ли платформа с документами?",
      answer: "Да! Мы предоставляем чек-листы для каждой программы, а наш AI помогает сгенерировать структуру мотивационных писем и резюме."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Часто задаваемые вопросы
          </h2>
          <p className="mt-4 text-gray-500">
            Всё, что нужно знать перед началом пути
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200">
              <AccordionTrigger className="text-left text-lg font-medium text-gray-900 hover:text-[#42cbf5] hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-base leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}