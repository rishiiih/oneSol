import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How does RecruiterAI integrate with my existing ATS?",
      answer: "RecruiterAI seamlessly integrates with all major Applicant Tracking Systems including Greenhouse, Lever, Workday, and BambooHR. Setup takes less than 15 minutes with our guided integration wizard, and we sync candidate data in real-time."
    },
    {
      question: "Is my candidate data secure and compliant with privacy regulations?",
      answer: "Absolutely. We're SOC 2 Type II certified and fully GDPR and CCPA compliant. All data is encrypted at rest and in transit using AES-256 encryption. We never share or sell your data, and candidates can request deletion at any time."
    },
    {
      question: "How accurate is the AI screening compared to manual review?",
      answer: "Our AI has been trained on millions of successful hires and maintains a 95% accuracy rate—often outperforming manual screening. The AI learns from your hiring decisions and improves over time. You maintain full control and can review any decision."
    },
    {
      question: "Can I customize the screening criteria for different roles?",
      answer: "Yes! You can create custom screening templates for each role, department, or seniority level. Set specific requirements for skills, experience, education, and even cultural fit indicators. Save templates to reuse for similar positions."
    },
    {
      question: "What happens if a candidate is incorrectly rejected?",
      answer: "Our system includes a feedback loop where you can flag incorrect decisions. The AI learns from these corrections and improves its accuracy. Rejected candidates receive constructive feedback automatically, maintaining a positive employer brand."
    },
    {
      question: "How long does implementation take?",
      answer: "Most teams are fully operational within 1 week. This includes ATS integration, email template customization, and team training. We provide a dedicated implementation specialist and ongoing support to ensure success."
    },
    {
      question: "Do I need technical expertise to set up RecruiterAI?",
      answer: "Not at all. Our platform is designed for HR teams, not engineers. The setup is fully guided with click-through wizards. If you need help, our support team is available 24/7 via chat, email, or phone."
    },
    {
      question: "What's included in the free trial?",
      answer: "The 14-day free trial includes full access to all features: unlimited candidates, automated screening, interview scheduling, and passive candidate re-engagement. No credit card required. Your dedicated success manager will help you get started."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about RecruiterAI
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-lg text-gray-900 pr-8">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-blue-600" />
                  ) : (
                    <Plus className="w-6 h-6 text-gray-400" />
                  )}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <button className="text-blue-600 hover:text-blue-700 font-semibold text-lg underline">
            Contact our support team
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
