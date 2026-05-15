import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Globe, ShieldAlert, Brain, Filter, Activity,
  Network, Droplets,
  Zap, Bot, Scan, Target, Eye, Database, Sparkles, Cpu
} from 'lucide-react';



export default function Home() {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Global Parallax values
  const yBg1 = useTransform(scrollYProgress, [0, 1], [0, 600]);
  const yBg2 = useTransform(scrollYProgress, [0, 1], [0, -600]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };

  // Typing effect for AI Preview
  const [aiText, setAiText] = useState('');
  const fullText = "DETECTION SUMMARY\nHigh concentration of plastic debris detected in coastal quadrant 4A.\n\nENVIRONMENTAL IMPACT\nSevere risk to local marine biodiversity. Entanglement hazard confirmed.\n\nCLEANUP RECOMMENDATIONS\nDispatch autonomous surface drone fleet immediately.";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setAiText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#050A15] min-h-screen text-white selection:bg-cyan selection:text-black font-sans relative overflow-hidden">
      
      {/* --- GLOBAL IMMERSIVE BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Animated Background Gradients & Particles - Edge-to-Edge */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-[#050A15] to-black opacity-80"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoOTEsMTkyLDE5MCwwLjA1KSIvPjwvc3ZnPg==')] opacity-60 mix-blend-screen"></div>
        
        {/* Floating Neural Network Graphics with Parallax */}
        <motion.div 
          style={{ y: yBg1, scale: scaleBg }}
          animate={{ rotate: 360 }} 
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }} 
          className="absolute -top-[10%] -right-[10%] opacity-30"
        >
          <Network className="w-[1000px] h-[1000px] text-cyan/30 drop-shadow-[0_0_50px_rgba(91,192,190,0.5)]" />
        </motion.div>
        
        <motion.div 
          style={{ y: yBg2, scale: scaleBg }}
          animate={{ rotate: -360 }} 
          transition={{ duration: 200, repeat: Infinity, ease: "linear" }} 
          className="absolute top-[40%] -left-[10%] opacity-20"
        >
          <Brain className="w-[800px] h-[800px] text-blue-500/20 drop-shadow-[0_0_50px_rgba(59,130,246,0.5)]" />
        </motion.div>

        <motion.div 
          style={{ y: yBg1, scale: scaleBg }}
          animate={{ rotate: 180 }} 
          transition={{ duration: 250, repeat: Infinity, ease: "linear" }} 
          className="absolute bottom-[-20%] right-[10%] opacity-10"
        >
          <Globe className="w-[900px] h-[900px] text-cyan/20 drop-shadow-[0_0_50px_rgba(91,192,190,0.5)]" />
        </motion.div>

        {/* Ambient Lighting Depth */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-cyan/5 rounded-full blur-[180px]"></div>
        <div className="absolute bottom-0 left-1/4 w-[60vw] h-[50vh] bg-blue-600/5 rounded-full blur-[150px]"></div>
      </div>
      {/* ------------------------------------- */}


      {/* 1. HERO SECTION */}
      <section className="relative z-10 w-full min-h-[100vh] flex flex-col justify-center items-center pt-20">
        <motion.div style={{ y: yHero, opacity: opacityHero }} className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-cyan text-xs sm:text-sm font-bold mb-10 shadow-[0_0_30px_rgba(91,192,190,0.15)] hover:bg-white/10 transition-colors cursor-default">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan"></span>
            </span>
            Gemini 2.5 Flash Intelligence Active
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight mb-8 leading-[1.1] w-full max-w-5xl">
            Marine Intelligence <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan via-blue-400 to-purple-500 drop-shadow-[0_0_40px_rgba(91,192,190,0.3)]">Powered by AI.</span>
          </motion.h1>
          
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-lg md:text-2xl text-gray-300 mb-14 max-w-3xl mx-auto leading-relaxed font-light">
            Utilizing Deep Learning, Computer Vision, and Explainable AI to autonomously monitor marine pollution and protect fragile ocean ecosystems globally.
          </motion.p>
          
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="flex flex-col sm:flex-row justify-center items-center gap-6 w-full sm:w-auto">
            <button onClick={() => navigate('/predict')} className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-cyan to-blue-600 text-[#050A15] font-black rounded-2xl hover:scale-105 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 shadow-[0_10px_40px_-10px_rgba(91,192,190,0.6)] group">
              <Scan className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" /> Start Engine
            </button>
            <button onClick={() => navigate('/analytics')} className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-3 backdrop-blur-xl shadow-xl hover:shadow-2xl">
              <Globe className="w-6 h-6 text-blue-400" /> Global Analytics
            </button>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-500 pointer-events-none">
          <span className="text-[10px] uppercase tracking-widest font-bold mb-3 text-cyan/50">Explore Platform</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} className="w-5 h-8 border-2 border-gray-600/50 rounded-full flex justify-center p-1">
            <div className="w-1 h-1.5 bg-cyan/50 rounded-full"></div>
          </motion.div>
        </motion.div>
      </section>



      {/* 3. ENVIRONMENTAL IMPACT SECTION */}
      <section className="relative z-20 w-full py-32 mb-40 overflow-hidden">
        {/* Soft local overlay gradient so it blends with global background */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1621451537084-482c73073e0f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-luminosity [mask-image:linear-gradient(to_left,black,transparent)] pointer-events-none"></div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20 backdrop-blur-md">
                <ShieldAlert className="w-8 h-8 text-red-500 animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold text-red-400 uppercase tracking-widest">The Ocean Crisis</h2>
            </div>
            <h3 className="text-6xl md:text-8xl font-black mb-8 leading-tight drop-shadow-2xl">11 Million Tons.</h3>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-light backdrop-blur-sm bg-black/20 p-6 rounded-2xl border border-white/5">
              Every year, over 11 million tons of plastic waste enter our oceans. Without immediate intervention and advanced monitoring, this number will triple by 2040, devastating marine ecosystems and global biodiversity.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-black/40 backdrop-blur-xl border border-red-500/30 px-5 py-3 rounded-xl text-sm font-bold text-red-300 flex items-center gap-3 shadow-[0_0_15px_rgba(239,68,68,0.2)]"><Target className="w-5 h-5"/> Severe Habitat Loss</div>
              <div className="bg-black/40 backdrop-blur-xl border border-orange-500/30 px-5 py-3 rounded-xl text-sm font-bold text-orange-300 flex items-center gap-3 shadow-[0_0_15px_rgba(249,115,22,0.2)]"><Activity className="w-5 h-5"/> Microplastic Toxicity</div>
              <div className="bg-black/40 backdrop-blur-xl border border-yellow-500/30 px-5 py-3 rounded-xl text-sm font-bold text-yellow-300 flex items-center gap-3 shadow-[0_0_15px_rgba(250,204,21,0.2)]"><Droplets className="w-5 h-5"/> Water Contamination</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. ENTERPRISE FEATURES GRID */}
      <section className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-40">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 drop-shadow-lg">Enterprise-Grade Architecture</h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto font-light leading-relaxed bg-black/20 backdrop-blur-sm p-4 rounded-xl">A seamless pipeline combining advanced computer vision with generative AI to produce actionable environmental intelligence.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {[
            { icon: Scan, title: "CNN Object Detection", desc: "MobileNetV2 identifies and localizes multiple marine debris types simultaneously with high precision.", color: "text-cyan", bg: "bg-cyan/10", border: "border-cyan/20", hover: "hover:border-cyan/50" },
            { icon: Eye, title: "Explainable AI (XAI)", desc: "Grad-CAM heatmaps visually explain exactly what the neural network focused on during prediction.", color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20", hover: "hover:border-purple-400/50" },
            { icon: Filter, title: "OpenCV Preprocessing", desc: "Automated CLAHE and contrast enhancement algorithms normalize murky underwater imagery.", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20", hover: "hover:border-blue-400/50" },
            { icon: Bot, title: "Gemini AI Analytics", desc: "Generative AI autonomously writes professional environmental impact and cleanup reports.", color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20", hover: "hover:border-green-400/50" },
            { icon: Globe, title: "Global Heatmaps", desc: "Interactive global monitoring dashboards visualize pollution density and hotspot tracking.", color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/20", hover: "hover:border-orange-400/50" },
            { icon: Zap, title: "Real-Time Processing", desc: "Optimized Flask backend ensures incredibly fast inference speeds for massive dataset processing.", color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20", hover: "hover:border-yellow-400/50" }
          ].map((feat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: i * 0.1, duration: 0.5 }} className={`bg-[#050A15]/40 backdrop-blur-xl rounded-2xl p-8 border ${feat.border} ${feat.hover} group hover:-translate-y-2 transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(91,192,190,0.1)] hover:bg-[#050A15]/60`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${feat.bg} ${feat.color}`}>
                <feat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white drop-shadow-md">{feat.title}</h3>
              <p className="text-gray-300 text-base leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. THE INTELLIGENCE PIPELINE */}
      <section className="relative z-20 w-full py-32 mb-20">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-5xl md:text-7xl font-black mb-6 drop-shadow-[0_0_20px_rgba(91,192,190,0.3)]">
              The Intelligence Pipeline
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-gray-400 text-xl max-w-3xl mx-auto font-light leading-relaxed">
              An autonomous, multi-stage neural workflow designed to ingest, normalize, and understand complex marine environments in milliseconds.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            {/* Animated Workflow Visualization */}
            <div className="relative">
              {/* Pulsing Neural Energy Line */}
              <div className="absolute left-8 md:left-12 top-10 bottom-10 w-1.5 bg-gray-800/50 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ y: ['-100%', '400%'] }} 
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }} 
                  className="w-full h-1/4 bg-gradient-to-b from-transparent via-cyan to-transparent shadow-[0_0_20px_rgba(91,192,190,1)]"
                ></motion.div>
              </div>

              <div className="space-y-12">
                {[
                  { step: "01", icon: Database, title: "Image Ingestion", desc: "High-res images are uploaded and securely routed to the Flask processing core.", color: "text-cyan", border: "border-cyan/50", glow: "shadow-[0_0_30px_rgba(91,192,190,0.3)]", bgGlow: "from-cyan" },
                  { step: "02", icon: Eye, title: "OpenCV Normalization", desc: "Color correction and CLAHE algorithms restore underwater visibility.", color: "text-blue-400", border: "border-blue-400/50", glow: "shadow-[0_0_30px_rgba(59,130,246,0.3)]", bgGlow: "from-blue-400" },
                  { step: "03", icon: Brain, title: "TensorFlow Inference", desc: "MobileNetV2 neural networks map and extract bounding box coordinates.", color: "text-purple-400", border: "border-purple-400/50", glow: "shadow-[0_0_30px_rgba(168,85,247,0.3)]", bgGlow: "from-purple-400" },
                  { step: "04", icon: Sparkles, title: "Gemini Generation", desc: "Detection metrics trigger Google Gemini to write an environmental report.", color: "text-green-400", border: "border-green-400/50", glow: "shadow-[0_0_30px_rgba(74,222,128,0.3)]", bgGlow: "from-green-400" }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -50 }} 
                    whileInView={{ opacity: 1, x: 0 }} 
                    viewport={{ once: true, margin: "-100px" }} 
                    transition={{ delay: i * 0.15, duration: 0.6 }}
                    className="relative flex items-center gap-8 group"
                  >
                    {/* Glowing Node */}
                    <div className={`relative flex items-center justify-center min-w-[4rem] w-16 md:min-w-[6rem] md:w-24 h-16 md:h-24 rounded-full border-2 ${item.border} bg-[#050A15] z-10 ${item.glow} group-hover:scale-110 transition-all duration-500`}>
                      <div className="absolute inset-0 rounded-full border border-white/20 animate-ping opacity-20"></div>
                      <item.icon className={`w-8 h-8 md:w-10 md:h-10 ${item.color}`} />
                    </div>
                    
                    {/* Glassmorphism Process Card */}
                    <div className="flex-1 bg-[#0A101E]/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 hover:border-white/30 transition-all shadow-2xl hover:-translate-y-1 relative overflow-hidden group-hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]">
                      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${item.bgGlow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                      <div className="flex items-center gap-4 mb-3">
                        <span className={`font-mono text-xs md:text-sm font-bold ${item.color} tracking-widest bg-white/5 px-3 py-1 rounded-md`}>STEP {item.step}</span>
                        <h4 className="font-bold text-lg md:text-2xl text-white">{item.title}</h4>
                      </div>
                      <p className="text-sm md:text-base text-gray-400 leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* AI Terminal Preview */}
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="p-1 rounded-3xl bg-gradient-to-br from-purple-500/30 via-transparent to-cyan/30 shadow-[0_0_80px_rgba(168,85,247,0.2)]">
              <div className="bg-[#0D1117]/95 backdrop-blur-3xl rounded-[23px] overflow-hidden h-full border border-white/10 shadow-2xl flex flex-col">
                <div className="bg-[#161B22]/90 px-6 py-4 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex gap-2.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-[#E0443E]"></div>
                      <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]"></div>
                      <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F] border border-[#1AAB29]"></div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-mono bg-black/50 px-4 py-1.5 rounded-lg border border-white/5 shadow-inner">
                      <Bot className="w-4 h-4 text-purple-400" /> gemini-2.5-flash.sh
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold hidden sm:block">Live Feed</span>
                  </div>
                </div>
                <div className="p-8 md:p-10 font-mono text-sm md:text-base text-gray-300 flex-1 flex flex-col justify-center min-h-[500px]">
                  <div className="flex items-center gap-3 text-cyan mb-8 border-b border-cyan/20 pb-4">
                    <Cpu className="w-6 h-6 animate-pulse" /> <span className="tracking-widest">Executing generative analysis...</span>
                  </div>
                  <div className="whitespace-pre-wrap leading-[1.8]">
                    {aiText.split('\n').map((line, i) => (
                      <span key={i} className={line.match(/^[A-Z\s]+$/) && line.length > 3 ? 'text-purple-400 font-bold block mt-8 mb-3 tracking-[0.2em] text-xs md:text-sm drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' : ''}>
                        {line}<br/>
                      </span>
                    ))}
                    <span className="inline-block w-3 h-6 bg-cyan animate-pulse ml-1 align-middle mt-1 shadow-[0_0_15px_cyan]"></span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
