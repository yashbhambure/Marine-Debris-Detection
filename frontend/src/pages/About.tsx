import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Network, Cpu, Layers, Database, Filter, Target, 
  Activity, Eye, Brain, Zap, ArrowRight,
  Globe, Droplets, Image as ImageIcon, BarChart, Server, CheckCircle2, Scan,
  MonitorSmartphone, ScanEye, BrainCircuit, UploadCloud, Code, LineChart as LineChartIcon, ArrowDown
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

// Data for charts
const trainingData = [
  { epoch: 1, accuracy: 45, loss: 1.2 },
  { epoch: 5, accuracy: 65, loss: 0.8 },
  { epoch: 10, accuracy: 78, loss: 0.5 },
  { epoch: 15, accuracy: 85, loss: 0.35 },
  { epoch: 20, accuracy: 91, loss: 0.2 },
  { epoch: 25, accuracy: 94.8, loss: 0.15 },
];

const performanceData = [
  { metric: "Accuracy", value: 94.8, color: "bg-green-400" },
  { metric: "Precision", value: 92.5, color: "bg-cyan" },
  { metric: "Recall", value: 95.1, color: "bg-blue-400" },
  { metric: "F1-Score", value: 93.8, color: "bg-purple-400" },
];

export default function About() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-20 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <motion.section 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
        className="relative min-h-[70vh] flex flex-col items-center justify-center text-center mb-20"
      >
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 100, repeat: Infinity, ease: "linear" }}>
            <Network className="w-[800px] h-[800px] text-cyan" />
          </motion.div>
        </div>
        
        <motion.div style={{ y }} className="relative z-10 max-w-4xl">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }} className="inline-block p-3 bg-cyan/10 border border-cyan/30 rounded-2xl mb-6">
            <Brain className="w-10 h-10 text-cyan" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            How Our AI Detects <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-blue-500">Marine Debris</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            Using Deep Learning, Computer Vision, and Convolutional Neural Networks (CNN) to automatically identify ocean pollution and protect marine ecosystems.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#workflow" className="px-8 py-4 bg-gradient-to-r from-cyan to-blue-500 text-deepOcean font-bold rounded-xl hover:scale-105 transition-transform flex items-center gap-2">
              Explore AI Workflow <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#architecture" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2">
              <Layers className="w-5 h-5" /> View Architecture
            </a>
          </div>
        </motion.div>
      </motion.section>

      {/* 2. TECHNOLOGY STACK SHOWCASE */}
      <motion.section id="tech-stack" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technology Stack Behind DeepOceanAI</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-6">Modern AI, Deep Learning, and Web Technologies powering marine pollution intelligence.</p>
          <div className="w-20 h-1 bg-cyan mx-auto rounded-full"></div>
        </div>

        {/* Tech Layered Architecture Visual */}
        <div className="grid lg:grid-cols-4 gap-6 mb-16">
          {[
            { layer: "Frontend Layer", icon: MonitorSmartphone, tech: [{ name: "React.js", desc: "Builds the interactive and responsive user interface." }, { name: "TypeScript", desc: "Provides type safety and scalable frontend architecture." }], color: "border-blue-500" },
            { layer: "Backend Layer", icon: Server, tech: [{ name: "Python", desc: "Handles robust backend logic and AI integration." }, { name: "Flask", desc: "Provides REST APIs for AI prediction and analytics." }], color: "border-cyan" },
            { layer: "AI / ML Layer", icon: BrainCircuit, tech: [{ name: "TensorFlow", desc: "Deep learning framework for training CNN models." }, { name: "Keras", desc: "Simplifies complex neural network development." }, { name: "MobileNetV2", desc: "Lightweight CNN architecture for efficient debris detection." }], color: "border-purple-500" },
            { layer: "Computer Vision", icon: ScanEye, tech: [{ name: "OpenCV", desc: "Performs high-performance image preprocessing and enhancement." }], color: "border-green-500" }
          ].map((item, i) => (
            <motion.div key={i} variants={fadeUp} className={`glass-card p-6 border-t-4 ${item.color} relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300`}>
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-500">
                <item.icon className="w-32 h-32" />
              </div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><item.icon className="w-6 h-6 text-cyan" /> {item.layer}</h3>
              <div className="space-y-4 relative z-10">
                {item.tech.map((t, idx) => (
                  <div key={idx} className="bg-black/30 p-4 rounded-xl border border-white/5 group-hover:border-white/20 transition-all hover:bg-white/5 cursor-pointer">
                    <h4 className="font-bold text-white mb-1 text-sm tracking-wide uppercase">{t.name}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{t.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Flow Diagram */}
        <div className="glass-card p-10 bg-gradient-to-br from-blue-900/10 to-cyan-900/10 relative overflow-hidden border-cyan/20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyan/5 blur-[120px] rounded-full pointer-events-none"></div>
          <h3 className="text-2xl font-bold mb-12 text-center flex items-center justify-center gap-3"><Network className="w-6 h-6 text-cyan" /> System Integration Flow</h3>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
            {[
              { label: "User Upload", icon: UploadCloud },
              { label: "React Frontend", icon: Code },
              { label: "Flask API", icon: Server },
              { label: "OpenCV", icon: Filter },
              { label: "MobileNetV2", icon: Brain },
              { label: "Analytics", icon: LineChartIcon }
            ].map((step, i, arr) => (
              <React.Fragment key={i}>
                <motion.div variants={fadeUp} className="flex flex-col items-center group cursor-pointer z-10">
                  <div className="w-16 h-16 rounded-2xl bg-deepOcean border-2 border-white/10 flex items-center justify-center mb-4 group-hover:border-cyan group-hover:bg-cyan/10 group-hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(91,192,190,0.4)]">
                    <step.icon className="w-7 h-7 text-gray-300 group-hover:text-cyan transition-colors" />
                  </div>
                  <span className="text-xs font-bold text-gray-300 text-center max-w-[80px] uppercase tracking-wider">{step.label}</span>
                </motion.div>
                {i < arr.length - 1 && (
                  <motion.div 
                    initial={{ width: 0, opacity: 0 }} whileInView={{ width: "100%", opacity: 1 }} transition={{ duration: 1, delay: i * 0.15 }}
                    className="hidden md:block flex-grow h-[2px] bg-gradient-to-r from-transparent via-cyan to-transparent mx-2 relative z-0"
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan shadow-[0_0_10px_#5BC0BE] animate-[pulse_2s_ease-in-out_infinite]" style={{ left: '50%', transform: 'translate(-50%, -50%)' }}></div>
                  </motion.div>
                )}
                {i < arr.length - 1 && (
                  <ArrowDown className="md:hidden w-6 h-6 text-cyan/50 my-2" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Tech Stack Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
           {[
             { title: "Model Accuracy", value: "94.8%", suffix: "Validation", color: "text-green-400" },
             { title: "Prediction Speed", value: "<150", suffix: "ms/image", color: "text-cyan" },
             { title: "API Response", value: "45", suffix: "ms latency", color: "text-blue-400" },
             { title: "Model Size", value: "14", suffix: "MB MobileNetV2", color: "text-purple-400" }
           ].map((stat, i) => (
             <motion.div key={i} variants={fadeUp} className="glass-card p-6 text-center border-t-2 border-t-white/10 hover:border-t-cyan transition-colors">
               <h3 className={`text-3xl font-black mb-1 ${stat.color}`}>{stat.value}</h3>
               <p className="text-white font-bold text-sm mb-1">{stat.title}</p>
               <p className="text-gray-500 text-xs">{stat.suffix}</p>
             </motion.div>
           ))}
        </div>
      </motion.section>

      {/* 3. AI OVERVIEW SECTION */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Core Technologies</h2>
          <div className="w-20 h-1 bg-cyan mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Eye, title: "Computer Vision", desc: "Allows the system to derive meaningful information from digital images and take action based on that visual data." },
            { icon: Network, title: "CNNs", desc: "Convolutional Neural Networks excel at grid-like data (images) by applying trainable filters to extract spatial hierarchies of features." },
            { icon: Cpu, title: "MobileNetV2", desc: "A highly efficient CNN architecture utilizing inverted residual blocks and depthwise separable convolutions for fast, accurate inference." }
          ].map((item, i) => (
            <motion.div key={i} variants={fadeUp} className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-cyan/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan/20 transition-colors">
                <item.icon className="w-8 h-8 text-cyan" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. CNN WORKFLOW VISUALIZATION */}
      <motion.section id="workflow" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-32">
        <div className="glass-card p-10 bg-gradient-to-br from-white/5 to-black/40 border-cyan/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan/10 blur-[100px] rounded-full pointer-events-none"></div>
          
          <h2 className="text-3xl font-bold mb-12 text-center">Step-by-Step Detection Workflow</h2>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 hidden lg:block">
              <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 1.5, delay: 0.5 }} className="h-full bg-cyan shadow-[0_0_15px_#5BC0BE]"></motion.div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
              {[
                { icon: ImageIcon, title: "1. Upload", desc: "Image Acquisition" },
                { icon: Filter, title: "2. Preprocess", desc: "CLAHE & Noise Reduction" },
                { icon: Layers, title: "3. Extract", desc: "Feature Maps" },
                { icon: Brain, title: "4. Classify", desc: "MobileNetV2 Inference" },
                { icon: BarChart, title: "5. Output", desc: "Analytics Generation" }
              ].map((step, i) => (
                <motion.div key={i} variants={fadeUp} className="flex flex-col items-center text-center bg-deepOcean/80 p-6 rounded-2xl border border-white/10 hover:border-cyan/50 transition-colors">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan to-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-cyan/20">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-bold mb-1">{step.title}</h4>
                  <p className="text-xs text-gray-400">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 5. PREPROCESSING SECTION */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUp}>
            <h2 className="text-3xl font-bold mb-6">OpenCV Preprocessing</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Underwater images suffer from color distortion, low contrast, and turbidity. Before feeding images into our CNN, they undergo a rigorous enhancement pipeline:
            </p>
            <ul className="space-y-4">
              {[
                { title: "Color Correction", desc: "Removes deep-blue/green underwater tints." },
                { title: "CLAHE", desc: "Contrast Limited Adaptive Histogram Equalization boosts visibility." },
                { title: "Gaussian Blur", desc: "Reduces high-frequency noise and artifacting." },
                { title: "RGB Normalization", desc: "Scales pixel values to [0,1] for optimal neural network ingestion." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start bg-white/5 p-4 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-6 h-6 text-cyan flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={fadeUp} className="relative aspect-square glass-card p-4 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan/20 to-blue-500/20 z-0"></div>
            <div className="relative z-10 w-full h-full border-2 border-dashed border-cyan/50 rounded-xl flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm p-6">
              <Filter className="w-16 h-16 text-cyan mb-4 animate-pulse" />
              <h3 className="text-xl font-bold text-center mb-2">Automated Optimization active</h3>
              <p className="text-gray-400 text-sm text-center">Every image uploaded to the Predict dashboard automatically passes through this OpenCV enhancement pipeline before entering the tensor block.</p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 6. MODEL ARCHITECTURE SHOWCASE */}
      <motion.section id="architecture" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">MobileNetV2 Architecture</h2>
          <div className="w-20 h-1 bg-cyan mx-auto rounded-full"></div>
        </div>
        
        <div className="glass-card p-8">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={fadeUp} className="bg-black/30 p-6 rounded-2xl border border-white/5">
              <Database className="w-8 h-8 text-cyan mb-4" />
              <h4 className="text-lg font-bold mb-2">Depthwise Separable Convolutions</h4>
              <p className="text-sm text-gray-400">Splits standard convolution into depthwise and pointwise layers, drastically reducing computational cost and model size.</p>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-black/30 p-6 rounded-2xl border border-white/5">
              <Layers className="w-8 h-8 text-blue-400 mb-4" />
              <h4 className="text-lg font-bold mb-2">Inverted Residual Blocks</h4>
              <p className="text-sm text-gray-400">Expands features to a higher dimension for filtering, then projects back to a lower dimension, preserving necessary information.</p>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-black/30 p-6 rounded-2xl border border-white/5">
              <Zap className="w-8 h-8 text-purple-400 mb-4" />
              <h4 className="text-lg font-bold mb-2">Custom Classification Head</h4>
              <p className="text-sm text-gray-400">Appends Global Average Pooling, Dropout (for regularization), and a Dense layer to classify specific marine waste categories with bounding boxes.</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 7. AI TRAINING & PERFORMANCE */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-32">
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div variants={fadeUp} className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Activity className="w-6 h-6 text-cyan" /> Training Progress (Epochs)</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trainingData}>
                  <defs>
                    <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#5BC0BE" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#5BC0BE" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="epoch" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip contentStyle={{ backgroundColor: '#1C2541', borderColor: 'rgba(255,255,255,0.1)' }} />
                  <Area type="monotone" dataKey="accuracy" stroke="#5BC0BE" fillOpacity={1} fill="url(#colorAcc)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
          
          <motion.div variants={fadeUp} className="glass-card p-8 flex flex-col justify-center">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2"><Target className="w-6 h-6 text-cyan" /> Performance Metrics</h3>
            <div className="space-y-6">
              {performanceData.map((stat, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-300">{stat.metric}</span>
                    <span className="font-bold text-white">{stat.value}%</span>
                  </div>
                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} whileInView={{ width: `${stat.value}%` }} transition={{ duration: 1, delay: i * 0.1 }}
                      className={`h-full ${stat.color} rounded-full relative`}
                    >
                      <div className="absolute inset-0 bg-white/20 w-full h-full animate-pulse"></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* 8. EXPLAINABLE AI SECTION */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="mb-32">
        <div className="glass-card p-10 bg-gradient-to-tr from-cyan/10 to-transparent border-cyan/20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Eye className="w-8 h-8 text-cyan" /> Explainable AI (XAI)</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Trust is crucial in automated environmental monitoring. Our system utilizes <strong>Grad-CAM (Gradient-weighted Class Activation Mapping)</strong> to visually demonstrate exactly which regions of an image led to a specific detection.
              </p>
              <div className="bg-black/30 p-6 rounded-xl border border-white/5 mb-6">
                <h4 className="font-bold mb-2">Confidence Scores</h4>
                <p className="text-sm text-gray-400">Every bounding box generated includes a Softmax probability score. Only predictions above our dynamically optimized threshold (80%) are committed to the analytics database, ensuring high precision.</p>
              </div>
            </div>
            <div className="relative h-64 bg-black/50 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621451537084-482c73073e0f?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-40 mix-blend-luminosity transition-all duration-500 group-hover:scale-110"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/40 via-yellow-500/40 to-transparent mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center pointer-events-none">
                <Scan className="w-16 h-16 text-white/50 mx-auto mb-2 group-hover:text-cyan transition-colors" />
                <p className="font-bold tracking-widest uppercase text-white/80">Grad-CAM Heatmap Active</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 9. ENVIRONMENTAL IMPACT */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Environmental Impact</h2>
          <div className="w-20 h-1 bg-cyan mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div variants={fadeUp} className="glass-card p-8 border-t-4 border-t-blue-500 flex flex-col items-center text-center">
            <Globe className="w-12 h-12 text-blue-500 mb-6" />
            <h3 className="text-xl font-bold mb-3">Global Tracking</h3>
            <p className="text-gray-400 text-sm">Aggregating geolocation data from uploaded images to map high-density plastic pollution zones globally.</p>
          </motion.div>
          <motion.div variants={fadeUp} className="glass-card p-8 border-t-4 border-t-cyan flex flex-col items-center text-center">
            <Droplets className="w-12 h-12 text-cyan mb-6" />
            <h3 className="text-xl font-bold mb-3">Marine Conservation</h3>
            <p className="text-gray-400 text-sm">Assisting NGOs and autonomous cleaning drones by providing real-time, highly accurate debris coordinates.</p>
          </motion.div>
          <motion.div variants={fadeUp} className="glass-card p-8 border-t-4 border-t-green-400 flex flex-col items-center text-center">
            <Server className="w-12 h-12 text-green-400 mb-6" />
            <h3 className="text-xl font-bold mb-3">Scalable Intelligence</h3>
            <p className="text-gray-400 text-sm">A continuously learning feedback loop where verified detections improve the master CNN model over time.</p>
          </motion.div>
        </div>
      </motion.section>

    </div>
  );
}
