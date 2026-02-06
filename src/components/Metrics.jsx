import { motion } from 'framer-motion';
import { TrendingUp, Clock, Users, Target, DollarSign, Zap } from 'lucide-react';

const Metrics = () => {
  const metrics = [
    {
      icon: Clock,
      value: "90%",
      label: "Reduction in Time-to-Hire",
      description: "From weeks to days"
    },
    {
      icon: TrendingUp,
      value: "3x",
      label: "More Qualified Candidates",
      description: "AI-powered matching"
    },
    {
      icon: Users,
      value: "500+",
      label: "Companies Trust Us",
      description: "From startups to enterprises"
    },
    {
      icon: Target,
      value: "95%",
      label: "Candidate Match Accuracy",
      description: "Better than manual screening"
    },
    {
      icon: DollarSign,
      value: "$50K",
      label: "Average Cost Savings",
      description: "Per year per company"
    },
    {
      icon: Zap,
      value: "24/7",
      label: "Automated Processing",
      description: "Never miss a candidate"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-purple-700">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Impact & Results
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Real metrics from companies that transformed their hiring with RecruiterAI
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon className="w-10 h-10 text-blue-200" />
                </div>
                <div className="text-5xl font-bold text-white mb-2">
                  {metric.value}
                </div>
                <div className="text-lg font-semibold text-white mb-1">
                  {metric.label}
                </div>
                <div className="text-sm text-blue-200">
                  {metric.description}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-2">10,000+</div>
              <div className="text-blue-200">Positions Filled</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">50M+</div>
              <div className="text-blue-200">Resumes Processed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-blue-200">Customer Satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Metrics;
