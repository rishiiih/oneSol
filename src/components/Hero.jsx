import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  const conversationCards = [
    {
      name: "Sarah Chen",
      role: "Tech Recruiter",
      quote: "I used to spend 20 hours a week screening resumes. Now it takes 2.",
      position: "top-left",
      avatar: "https://i.pravatar.cc/150?img=5"
    },
    {
      name: "Marcus Johnson",
      role: "HR Director",
      quote: "We filled 3 senior roles in half the time. The quality of candidates improved dramatically.",
      position: "top-right",
      avatar: "https://i.pravatar.cc/150?img=12"
    },
    {
      name: "Emily Rodriguez",
      role: "Startup Founder",
      quote: "RecruiterAI feels like having a full recruiting team without the overhead.",
      position: "bottom-left",
      avatar: "https://i.pravatar.cc/150?img=9"
    },
    {
      name: "David Kim",
      role: "Hiring Manager",
      quote: "The automated screening caught qualified candidates I would have missed.",
      position: "bottom-right",
      avatar: "https://i.pravatar.cc/150?img=15"
    }
  ];

  const getPositionClasses = (position) => {
    const baseClasses = "absolute bg-white rounded-xl shadow-lg p-6 max-w-xs";
    switch(position) {
      case 'top-left':
        return `${baseClasses} top-0 left-0 lg:top-20 lg:left-10`;
      case 'top-right':
        return `${baseClasses} top-0 right-0 lg:top-20 lg:right-10`;
      case 'bottom-left':
        return `${baseClasses} bottom-0 left-0 lg:bottom-20 lg:left-10`;
      case 'bottom-right':
        return `${baseClasses} bottom-0 right-0 lg:bottom-20 lg:right-10`;
      default:
        return baseClasses;
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50 px-4 py-20 pt-24">
      {/* Conversation Cards - Hidden on mobile, visible on large screens */}
      <div className="hidden lg:block">
        {conversationCards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
            className={getPositionClasses(card.position)}
          >
            <div className="flex items-start space-x-3">
              <img 
                src={card.avatar} 
                alt={card.name}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-gray-900">{card.name}</p>
                <p className="text-xs text-gray-500 mb-2">{card.role}</p>
                <p className="text-sm text-gray-700 italic">&ldquo;{card.quote}&rdquo;</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="text-gray-900">Every Hire,</span>
          <br/>
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-purple-600 bg-clip-text text-transparent">
            Faster and Better
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
        >
          RecruiterAI automates resume screening, schedules interviews, and re-engages passive candidates—so you can focus on hiring the best talent, not managing the process.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl">
            Start Hiring Smarter
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center gap-2 border-2 border-gray-200 hover:border-gray-300">
            <Play className="w-5 h-5" />
            See How It Works
          </button>
        </motion.div>

        {/* Mobile Conversation Cards Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="lg:hidden mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto"
        >
          {conversationCards.slice(0, 2).map((card, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-start space-x-3">
                <img 
                  src={card.avatar} 
                  alt={card.name}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-900">{card.name}</p>
                  <p className="text-xs text-gray-500 mb-2">{card.role}</p>
                  <p className="text-sm text-gray-700 italic">&ldquo;{card.quote}&rdquo;</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
