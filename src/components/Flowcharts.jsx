import { motion } from 'framer-motion';
import { ArrowDown, CheckCircle2, FileText } from 'lucide-react';

const Flowcharts = () => {
  const flowchartData = [
    {
      flowNumber: 1,
      title: "Automated Screening & Scheduling",
      subtitle: "From application to interview in minutes",
      benefit: "Screen 250+ applications in minutes vs. 8 hours manually",
      steps: [
        { type: "process", text: "New Application", icon: "file" },
        { type: "process", text: "AI Resume Screening", icon: "file" },
        { type: "process", text: "Auto-send Questions", icon: "file" },
        { type: "decision", text: "Score > 75%?", icon: "diamond" },
        { type: "process", text: "Interview Scheduled", icon: "file" }
      ]
    },
    {
      flowNumber: 2,
      title: "Multi-Stage Interview Automation",
      subtitle: "AI-powered assessment pipeline",
      benefit: "Reduce time-to-hire from 42 days to 12 days",
      steps: [
        { type: "process", text: "Candidate Accepts", icon: "file" },
        { type: "process", text: "AI Video Interview", icon: "file" },
        { type: "process", text: "AI Scores Responses", icon: "file" },
        { type: "decision", text: "Score > 80%?", icon: "diamond" },
        { type: "process", text: "Advance to Final", icon: "file" }
      ]
    },
    {
      flowNumber: 3,
      title: "Passive Candidate Re-engagement",
      subtitle: "Never lose a promising candidate",
      benefit: "Build a qualified talent pipeline automatically",
      steps: [
        { type: "process", text: "Candidate Scored 60-74%", icon: "file" },
        { type: "process", text: "Add to Talent Pool", icon: "file" },
        { type: "process", text: "Wait 3 Months", icon: "file" },
        { type: "decision", text: "New Role Opens?", icon: "diamond" },
        { type: "process", text: "Re-engage Candidate", icon: "file" }
      ]
    }
  ];

  const FlowchartNode = ({ step }) => {
    if (step.icon === "diamond") {
      return (
        <div className="flex flex-col items-center my-1">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div className="absolute w-24 h-24 bg-purple-100 border-2 border-purple-300 transform rotate-45 rounded-sm"></div>
            <span className="relative z-10 text-sm font-medium text-gray-800 text-center px-2">
              {step.text}
            </span>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center my-1">
        <div className="w-full max-w-[280px] bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 flex items-center gap-3">
          <FileText className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <span className="text-sm font-medium text-gray-800">{step.text}</span>
        </div>
      </div>
    );
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full">
              How It Works
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            <span className="text-gray-900">AI Recruiting Software That Works,</span>
            <br />
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-purple-600 bg-clip-text text-transparent">
              Like Your Own HR Team
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            Build custom hiring workflows in minutes. No coding required.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {flowchartData.map((workflow, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-lg transition-shadow"
            >
              {/* Flow Number Badge */}
              <div className="inline-block mb-4">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded">
                  Flow {workflow.flowNumber}
                </span>
              </div>

              {/* Title and Subtitle */}
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {workflow.title}
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                {workflow.subtitle}
              </p>

              {/* Flowchart Steps */}
              <div className="flex flex-col items-center space-y-2 mb-6">
                {workflow.steps.map((step, stepIdx) => (
                  <div key={stepIdx} className="flex flex-col items-center w-full">
                    <FlowchartNode step={step} />
                    {stepIdx < workflow.steps.length - 1 && (
                      <ArrowDown className="w-5 h-5 text-gray-300 my-1" />
                    )}
                  </div>
                ))}
              </div>

              {/* Benefit */}
              <div className="flex items-start gap-2 pt-4 border-t border-gray-100">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600">
                  {workflow.benefit}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Flowcharts;
