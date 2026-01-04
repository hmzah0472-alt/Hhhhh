
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="fade-in max-w-4xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold mb-8">من نحن</h1>
      <div className="relative h-96 rounded-3xl overflow-hidden mb-12">
        <img src="https://images.unsplash.com/photo-1550966841-3ee7ad6b1088?auto=format&fit=crop&q=80&w=2070" className="w-full h-full object-cover" alt="Our Kitchen" />
      </div>
      <div className="prose prose-lg mx-auto text-gray-600 text-right">
        <p className="text-xl leading-relaxed mb-6">
          بدأت رحلتنا في عالم الطهي منذ عام 2010، حيث وضعنا هدفاً واحداً أمام أعيننا: تقديم نكهات لا تُنسى تجمع بين الأصالة والابتكار. نحن في مطعم النخبة نؤمن بأن الطعام ليس مجرد وجبة، بل هو تجربة إنسانية تربط الناس ببعضهم البعض.
        </p>
        <p className="text-xl leading-relaxed mb-6">
          نحن نختار كل قطعة لحم، وكل حبة خضار بعناية فائقة لنضمن لك ولعائلتك جودة غذائية عالية وطعماً أصيلاً. طهاتنا هم فنانون يسعون جاهدين لتحويل كل طبق إلى لوحة فنية تشبع الحواس.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="p-6 bg-white rounded-2xl shadow-sm">
            <h4 className="font-bold text-amber-600 text-2xl mb-2">14+</h4>
            <p>سنة من الخبرة</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm">
            <h4 className="font-bold text-amber-600 text-2xl mb-2">50k+</h4>
            <p>عميل سعيد</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm">
            <h4 className="font-bold text-amber-600 text-2xl mb-2">100%</h4>
            <p>جودة وطزاجة</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
