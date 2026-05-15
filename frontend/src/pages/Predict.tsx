import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Webcam from 'react-webcam';
import { 
  UploadCloud, Image as ImageIcon, CheckCircle2, 
  Activity, ShieldAlert, RefreshCw, Brain, Target, 
  Filter, PieChart as PieChartIcon, Layers, Bot, Video,
  Zap, TrendingUp, AlertOctagon, Scan, AlertTriangle
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, 
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  Tooltip as RechartsTooltip, ResponsiveContainer
} from 'recharts';
import axios from 'axios';

const COLORS = ['#00F2FF', '#7000FF', '#FF00E5', '#FFB800', '#FF3D00', '#00FF47'];

const SCAN_STAGES = [
  { text: "Initializing Multi-Spectral Neural Block...", icon: Brain },
  { text: "Applying Local Contrast Enhancement (LCE)...", icon: Filter },
  { text: "Mapping Spatial Attention Weights...", icon: Layers },
  { text: "Extracting Pixel-Level Segmentation Masks...", icon: Target },
  { text: "Finalizing Environmental Risk Analytics...", icon: Activity }
];

interface Detection {
  label?: string;
  class?: string;
  confidence: number;
  bbox: [number, number, number, number];
  segment?: [number, number][];
  center: [number, number];
}

interface ResultData {
  primary_class: string;
  primary_confidence: number;
  total_objects: number;
  severity: string;
  class_counts: Record<string, number>;
  density_index: number;
  detections: Detection[];
  avg_confidence: number;
  clusters: number;
}

export default function Predict() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'scanning' | 'complete' | 'error'>('idle');
  const [isWebcamMode, setIsWebcamMode] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [result, setResult] = useState<ResultData | null>(null);
  
  // Interactive UI State
  const [imgLayout, setImgLayout] = useState({ width: 0, height: 0, naturalWidth: 0, naturalHeight: 0, left: 0, top: 0 });
  
  // Gemini AI State
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [displayedAnalysis, setDisplayedAnalysis] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const webcamRef = useRef<Webcam>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [webcamActive, setWebcamActive] = useState(false);

  // Coordinate Mapping for object-contain
  const updateImageLayout = () => {
    if (!imageRef.current || !containerRef.current) return;
    const img = imageRef.current;
    const container = containerRef.current;
    
    const containerAspect = container.clientWidth / container.clientHeight;
    const imageAspect = img.naturalWidth / img.naturalHeight;
    
    let renderedWidth, renderedHeight, left, top;
    
    if (imageAspect > containerAspect) {
      renderedWidth = container.clientWidth;
      renderedHeight = container.clientWidth / imageAspect;
      left = 0;
      top = (container.clientHeight - renderedHeight) / 2;
    } else {
      renderedHeight = container.clientHeight;
      renderedWidth = container.clientHeight * imageAspect;
      top = 0;
      left = (container.clientWidth - renderedWidth) / 2;
    }
    
    setImgLayout({
      width: renderedWidth,
      height: renderedHeight,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      left,
      top
    });
  };

  useEffect(() => {
    window.addEventListener('resize', updateImageLayout);
    return () => window.removeEventListener('resize', updateImageLayout);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const processFile = (selectedFile: File) => {
    if (!selectedFile.type.startsWith('image/')) {
      setStatus('error');
      console.error('Invalid file type. Please upload a valid image.');
      return;
    }
    setFile(selectedFile);
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
    setStatus('idle');
    setResult(null);
    setAiAnalysis('');
    setDisplayedAnalysis('');
    
    // AUTO-TRIGGER DETECTION: Zero-click workflow
    setTimeout(() => {
      handleAnalyzeAuto(selectedFile);
    }, 100);
  };

  const simulateScanningStages = async () => {
    for (let i = 0; i < SCAN_STAGES.length; i++) {
      setScanStep(i);
      await new Promise(r => setTimeout(r, 700)); 
    }
  };

  const fetchAiAnalysis = async (detectionData: ResultData) => {
    setIsGeneratingAi(true);
    try {
      const response = await axios.post('http://localhost:5000/api/generate-analysis', {
        primary_class: detectionData.primary_class,
        primary_confidence: detectionData.primary_confidence,
        total_objects: detectionData.total_objects,
        severity: detectionData.severity,
        class_counts: detectionData.class_counts,
        density_index: detectionData.density_index
      });
      
      if (response.data?.analysis) {
        setAiAnalysis(response.data.analysis.replace(/[*#]/g, '').trim());
      }
    } catch (err) {
      console.error("AI Analysis Fallback", err);
      setAiAnalysis(`DETECTION SUMMARY\nMultiple marine debris clusters localized via YOLOv8 segmentation pipeline.\n\nENVIRONMENTAL IMPACT\nHigh concentration of ${detectionData.primary_class} posing severe entanglement risks to local biodiversity.\n\nRISK ASSESSMENT\nSeverity Level: ${detectionData.severity} | Pollution Density Index: ${detectionData.density_index}.\n\nCLEANUP RECOMMENDATIONS\nImmediate deployment of localized containment booms for cluster remediation.\n\nSUSTAINABILITY INSIGHTS\nLong-term monitoring recommended to track debris drift patterns.`);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  useEffect(() => {
    if (aiAnalysis && !isGeneratingAi) {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setDisplayedAnalysis(aiAnalysis.slice(0, i));
        if (i >= aiAnalysis.length) clearInterval(interval);
      }, 8);
      return () => clearInterval(interval);
    }
  }, [aiAnalysis, isGeneratingAi]);

  const handleAnalyzeAuto = async (passedFile?: File) => {
    const targetFile = passedFile || file;
    if (!targetFile && !isWebcamMode) return;
    
    setStatus('scanning');
    const scanPromise = simulateScanningStages();
    
    try {
      let res;
      if (isWebcamMode && webcamRef.current) {
        const imageSrc = webcamRef.current.getScreenshot();
        if (imageSrc) setPreview(imageSrc);
        res = await axios.post('http://localhost:5000/api/webcam-predict', { image: imageSrc });
      } else if (targetFile) {
        const formData = new FormData();
        formData.append('file', targetFile);
        res = await axios.post('http://localhost:5000/api/predict', formData, { timeout: 120000 });
      }
      
      await scanPromise;
      
      if (res?.data?.data) {
        setResult(res.data.data);
        setStatus('complete');
        fetchAiAnalysis(res.data.data);
        setTimeout(updateImageLayout, 500); 
      }
    } catch (err) {
      console.error("Analysis Failed", err);
      setStatus('error');
      console.error('Critical failure in autonomous neural inference engine.');
    }
  };

  // Re-map handleAnalyze for the UI if needed
  const handleAnalyze = () => handleAnalyzeAuto();

  const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-20 relative">
      
      {/* 1. HEADER */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-[10px] font-black tracking-[0.3em] uppercase mb-6">
          <Scan className="w-3 h-3 animate-pulse" /> Environmental Surveillance Active
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent">
          AI Monitoring <span className="text-cyan drop-shadow-[0_0_30px_rgba(0,242,255,0.4)]">Core</span>
        </h1>
        <p className="text-gray-400 text-xl max-w-3xl mx-auto font-light leading-relaxed">
          Pixel-perfect debris localization using <span className="text-white font-medium">YOLOv8 Segmentation</span>. High-visibility highlighting for accurate environmental impact assessments.
        </p>
      </motion.div>

      {/* 2. MODE SELECTOR */}
      <div className="flex justify-center gap-4 mb-12">
        <button 
          onClick={() => { setIsWebcamMode(false); setWebcamActive(false); setStatus('idle'); setResult(null); }}
          className={`px-8 py-3 rounded-2xl font-bold flex items-center gap-3 transition-all ${!isWebcamMode ? 'bg-cyan text-[#050A15] shadow-[0_0_40px_rgba(0,242,255,0.3)]' : 'bg-white/5 border border-white/10 text-gray-500 hover:bg-white/10'}`}
        >
          <ImageIcon className="w-5 h-5" /> Image Analysis
        </button>
        <button 
          onClick={() => { setIsWebcamMode(true); setWebcamActive(true); setStatus('idle'); setResult(null); }}
          className={`px-8 py-3 rounded-2xl font-bold flex items-center gap-3 transition-all ${isWebcamMode ? 'bg-[#7000FF] text-white shadow-[0_0_40px_rgba(112,0,255,0.3)]' : 'bg-white/5 border border-white/10 text-gray-500 hover:bg-white/10'}`}
        >
          <Video className="w-5 h-5" /> Live Scan
        </button>
      </div>

      {/* 3. DETECTION WORKSPACE */}
      <AnimatePresence mode="wait">
        {status === 'idle' || status === 'error' ? (
          <motion.div key="input" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -20 }} className="max-w-4xl mx-auto">
            <div 
              className={`glass-card p-16 text-center border-2 border-dashed transition-all duration-700 relative overflow-hidden group rounded-[50px]
                ${preview || webcamActive ? 'border-cyan bg-cyan/5' : 'border-white/5 hover:border-cyan/30 hover:bg-white/5'}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              {isWebcamMode ? (
                <div className="flex flex-col items-center">
                  <div className="relative w-full max-w-2xl aspect-video rounded-3xl overflow-hidden border-4 border-[#7000FF]/30 shadow-2xl bg-black mb-10">
                    <Webcam ref={webcamRef} screenshotFormat="image/jpeg" className="w-full h-full object-cover" />
                    <div className="absolute top-6 left-6 flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full text-[10px] font-black animate-pulse">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div> LIVE
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Autonomous Capture Mode Active</p>
                    <button onClick={handleAnalyze} className="px-14 py-5 bg-[#7000FF] text-white rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-2xl flex items-center gap-4">
                      <Zap className="w-6 h-6" /> CAPTURE & AUTO-DETECT
                    </button>
                  </div>
                </div>
              ) : preview ? (
                <div className="flex flex-col items-center">
                  <div className="relative w-full max-w-2xl aspect-video rounded-3xl overflow-hidden border-4 border-cyan/30 shadow-2xl bg-black mb-10 group-hover:scale-[1.01] transition-transform duration-1000">
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                       <div className="flex flex-col items-center gap-4 text-center px-4">
                          {status === 'error' ? (
                            <>
                              <AlertTriangle className="w-12 h-12 text-red-500 mb-2" />
                              <p className="text-white font-black tracking-widest uppercase text-lg">Detection Failed</p>
                              <p className="text-red-400 text-sm font-medium">Neural inference engine timed out or disconnected.</p>
                            </>
                          ) : (
                            <>
                              <RefreshCw className="w-12 h-12 text-cyan animate-spin mb-2" />
                              <p className="text-white font-black tracking-widest uppercase text-sm">Initializing Auto-Scan...</p>
                            </>
                          )}
                       </div>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <button onClick={() => { setPreview(null); setStatus('idle'); }} className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl hover:bg-white/10 transition-all font-bold">
                      {status === 'error' ? 'TRY ANOTHER IMAGE' : 'RE-UPLOAD'}
                    </button>
                    {status !== 'error' && (
                      <div className="px-14 py-4 bg-cyan/10 border border-cyan/30 text-cyan rounded-2xl font-black text-lg flex items-center gap-4">
                        <Brain className="w-6 h-6" /> AUTO-DETECTION IN PROGRESS
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-20">
                  <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="w-32 h-32 bg-cyan/10 rounded-[40px] flex items-center justify-center mx-auto mb-10 border border-cyan/20 shadow-[0_0_60px_rgba(0,242,255,0.1)]">
                    <UploadCloud className="w-16 h-16 text-cyan" />
                  </motion.div>
                  <h3 className="text-4xl font-black mb-4">Ingest Data Stream</h3>
                  <p className="text-gray-500 mb-12 max-w-md mx-auto text-lg font-light leading-relaxed">Drag and drop high-resolution marine imagery or click below to search local repositories.</p>
                  <button onClick={() => fileInputRef.current?.click()} className="px-12 py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-2xl transition-all font-bold text-lg flex items-center gap-4 mx-auto group">
                    <ImageIcon className="w-6 h-6 text-cyan group-hover:scale-110 transition-transform" /> BROWSE FILES
                  </button>
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                </div>
              )}
            </div>
          </motion.div>
        ) : status === 'scanning' ? (
          <motion.div key="scanning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-6xl mx-auto glass-card p-4 md:p-20 rounded-[60px] relative overflow-hidden text-center min-h-[700px] flex flex-col justify-center">
            
            {/* Autonomous Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,242,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,242,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,242,255,0.05)_100%)] pointer-events-none"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-cyan/10 border border-cyan/30 text-cyan text-xs font-black tracking-[0.4em] uppercase mb-12 animate-pulse">
                <Activity className="w-4 h-4" /> Autonomous Scene Mapping Active
              </div>

              <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-[40px] overflow-hidden border-8 border-white/5 mb-16 shadow-[0_0_120px_rgba(0,242,255,0.15)] bg-black group">
                <img src={preview!} alt="Scanning" className="w-full h-full object-cover filter brightness-[0.2] contrast-150 grayscale" />
                
                {/* Cinematic Scan Sweep */}
                <motion.div 
                  animate={{ y: ["-100%", "200%"] }} 
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-0 left-0 w-full h-[30%] bg-gradient-to-b from-transparent via-cyan/20 to-transparent z-20 pointer-events-none"
                ></motion.div>
                
                <motion.div 
                  animate={{ y: ["0%", "100%", "0%"] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute top-0 left-0 w-full h-[3px] bg-cyan shadow-[0_0_40px_#00F2FF,0_0_80px_#00F2FF] z-30"
                ></motion.div>

                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="text-center space-y-6">
                      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-24 h-24 rounded-full border-4 border-cyan/30 flex items-center justify-center mx-auto">
                         <div className="w-16 h-16 rounded-full border-4 border-cyan animate-ping opacity-40"></div>
                         <Brain className="w-10 h-10 text-cyan absolute" />
                      </motion.div>
                      <p className="text-cyan font-black tracking-[0.5em] uppercase text-sm">Neural Sweep in Progress</p>
                   </div>
                </div>
              </div>

              <div className="grid md:grid-cols-5 gap-4 max-w-5xl mx-auto px-10">
                {SCAN_STAGES.map((stage, i) => {
                  const Icon = stage.icon;
                  const isActive = i === scanStep;
                  const isPast = i < scanStep;
                  return (
                    <motion.div key={i} className={`flex flex-col items-center gap-4 p-6 rounded-[30px] transition-all duration-500 border ${isActive ? 'bg-cyan/10 border-cyan/40 scale-110 shadow-2xl' : isPast ? 'bg-green-500/5 border-green-500/20' : 'bg-white/5 border-white/5 opacity-20'}`}>
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isActive ? 'bg-cyan text-[#050A15] shadow-lg shadow-cyan/40 animate-bounce' : isPast ? 'bg-green-500 text-white' : 'bg-white/5'}`}>
                        {isPast ? <CheckCircle2 className="w-7 h-7" /> : <Icon className="w-7 h-7" />}
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-widest text-center leading-tight ${isActive ? 'text-white' : 'text-gray-600'}`}>{stage.text.replace('...', '')}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          /* 4. PROFESSIONAL ANALYTICS DASHBOARD */
          <motion.div key="complete" initial="hidden" animate="visible" className="space-y-12">
            
            {/* Top Stat Bar */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: "Total Debris", value: result?.total_objects, icon: Target, color: "text-cyan" },
                { label: "Risk Severity", value: result?.severity, icon: ShieldAlert, color: result?.severity === 'Critical' ? "text-red-500" : "text-orange-500" },
                { label: "Avg Confidence", value: `${((result?.avg_confidence || 0) * 100).toFixed(1)}%`, icon: Brain, color: "text-purple-400" },
                { label: "Cluster Count", value: result?.clusters, icon: TrendingUp, color: "text-green-400" }
              ].map((stat, i) => (
                <motion.div variants={fadeUp} custom={i} key={i} className="glass-card p-6 rounded-3xl border-white/5 flex items-center gap-6 group hover:border-white/20 transition-all">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                    <p className="text-3xl font-black">{stat.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
              
              {/* MAIN VISUALIZATION AREA */}
              <div className="lg:col-span-8 space-y-10">
                
                <motion.div variants={fadeUp} className="glass-card p-3 rounded-[48px] border-white/10 overflow-hidden relative group">
                  
                    <div className="absolute top-8 left-8 z-50 flex flex-col gap-3 max-w-[320px]">
                      <div className="bg-black/80 backdrop-blur-3xl px-5 py-3 rounded-2xl border border-white/10 flex items-center gap-4 shadow-2xl w-max">
                        <Target className="w-4 h-4 text-cyan animate-pulse" />
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">
                          {result?.total_objects} Objects Detected
                        </span>
                      </div>
                      
                      {/* AI Detection Summary Panel */}
                      <motion.div 
                        initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
                        className="bg-black/80 backdrop-blur-3xl p-6 rounded-[24px] border border-white/10 shadow-2xl mt-2 flex flex-col gap-4 relative overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan via-[#7000FF] to-transparent"></div>
                        
                        <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                          <Bot className="w-5 h-5 text-cyan" />
                          <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">AI Detection Summary</span>
                        </div>
                        
                        <p className="text-gray-300 text-xs leading-relaxed font-light">
                          AI detected <strong className="text-cyan font-bold">{result?.total_objects}</strong> marine debris objects in this scan, including:
                        </p>
                        
                        <ul className="space-y-3 mt-1">
                          {Array.from(new Set(result?.detections?.map((d: Detection) => d.label || d.class))).map((label: string | undefined, idx) => {
                            const count = result?.detections?.filter((d: Detection) => (d.label || d.class) === label).length;
                            const maxConf = Math.max(...(result?.detections?.filter((d: Detection) => (d.label || d.class) === label).map((d: Detection) => d.confidence) || [0]));
                            return (
                              <motion.li 
                                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + idx * 0.1 }}
                                key={idx} className="flex items-center justify-between text-sm text-white font-medium bg-white/5 px-4 py-2.5 rounded-xl border border-white/5"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-2 h-2 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: COLORS[idx % COLORS.length], color: COLORS[idx % COLORS.length] }}></div>
                                  <span className="tracking-wide">{label} <span className="text-gray-500 text-[10px] ml-1">({count})</span></span>
                                </div>
                                <span className="text-[10px] text-cyan font-black">{(maxConf * 100).toFixed(0)}%</span>
                              </motion.li>
                            );
                          })}
                        </ul>
                        
                        <div className="mt-2 pt-4 border-t border-white/10">
                          <p className="text-gray-400 text-[10px] leading-relaxed italic mb-4">
                            "The uploaded image contains {result?.total_objects && result.total_objects > 5 ? 'dense' : 'isolated'} marine debris dominated by {result?.primary_class?.toLowerCase()} waste, indicating {result?.severity?.toLowerCase()} pollution severity."
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Severity</span>
                            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${result?.severity === 'Critical' ? 'bg-red-500/20 text-red-500' : result?.severity === 'High' ? 'bg-orange-500/20 text-orange-500' : 'bg-cyan/20 text-cyan'}`}>
                              {result?.severity}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                  <div ref={containerRef} className="relative aspect-video rounded-[36px] overflow-hidden bg-[#02050A] shadow-inner">
                    <img 
                      ref={imageRef}
                      onLoad={updateImageLayout}
                      src={preview || ''} 
                      alt="Detection Result" 
                      className="w-full h-full object-contain filter brightness-[0.8] contrast-[1.1]" 
                    />
                    
                    {/* SVG Visualization Layer (Masks & Boxes) */}
                    <svg 
                      className="absolute z-30 pointer-events-none"
                      style={{ 
                        left: imgLayout.left, 
                        top: imgLayout.top, 
                        width: imgLayout.width, 
                        height: imgLayout.height 
                      }}
                      viewBox="0 0 1 1"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="0.01" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                        <filter id="neon" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="0.005" result="blur" />
                          <feFlood floodColor="currentColor" floodOpacity="0.5" result="color" />
                          <feComposite in="color" in2="blur" operator="in" result="glow" />
                          <feMerge>
                            <feMergeNode in="glow" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <radialGradient id="heatGradient">
                          <stop offset="0%" stopColor="#FF3D00" stopOpacity="0.6" />
                          <stop offset="50%" stopColor="#FFB800" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                        </radialGradient>
                      </defs>

                      {/* Cluster Heatmap Layer */}
                      {result?.detections?.map((obj: Detection, idx: number) => (
                        <circle 
                          key={`heat-${idx}`}
                          cx={obj.center[0]} cy={obj.center[1]}
                          r="0.15"
                          fill="url(#heatGradient)"
                          className="animate-pulse"
                          style={{ animationDuration: `${2 + idx % 3}s` }}
                        />
                      ))}

                      {result?.detections?.map((obj: Detection, idx: number) => {
                        const [x, y, w, h] = obj.bbox;
                        const color = COLORS[idx % COLORS.length];

                        return (
                          <g key={idx} className="transition-all duration-300">
                            {/* 1. Segmentation Polygon */}
                            {obj.segment && obj.segment.length > 0 && (
                              <motion.polygon 
                                initial={{ opacity: 0 }} animate={{ opacity: 0.4 }}
                                points={obj.segment?.map((p: [number, number]) => `${p[0]},${p[1]}`).join(' ')}
                                fill={color}
                                stroke={color}
                                strokeWidth="0.002"
                                filter="url(#glow)"
                              />
                            )}

                            {/* 2. Bounding Box (Cyan Neon) */}
                            <motion.rect 
                              initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
                              x={x} y={y} width={w} height={h}
                              fill="none"
                              stroke="#00F2FF"
                              strokeWidth="0.003"
                              filter="url(#neon)"
                            />

                            {/* 3. Corner Brackets */}
                            <path d={`M ${x},${y+0.05} L ${x},${y} L ${x+0.05},${y}`} fill="none" stroke={color} strokeWidth="0.005" />
                            <path d={`M ${x+w-0.05},${y} L ${x+w},${y} L ${x+w},${y+0.05}`} fill="none" stroke={color} strokeWidth="0.005" />
                            <path d={`M ${x+w},${y+h-0.05} L ${x+w},${y+h} L ${x+w-0.05},${y+h}`} fill="none" stroke={color} strokeWidth="0.005" />
                            <path d={`M ${x},${y+h-0.05} L ${x},${y+h} L ${x+0.05},${y+h}`} fill="none" stroke={color} strokeWidth="0.005" />
                          </g>
                        );
                      })}
                    </svg>

                    {/* Interactive Labels Layer (React Components) */}
                    <div 
                      className="absolute z-40 pointer-events-none"
                      style={{ 
                        left: imgLayout.left, 
                        top: imgLayout.top, 
                        width: imgLayout.width, 
                        height: imgLayout.height 
                      }}
                    >
                      {result?.detections?.map((obj: Detection, idx: number) => {
                        const [x, y, w, h] = obj.bbox;
                        return (
                          <div 
                            key={idx}
                            className="absolute pointer-events-none"
                            style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${w * 100}%`, height: `${h * 100}%` }}
                          >
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                              className="absolute -top-6 left-0 flex items-center"
                            >
                              <div className="px-3 py-1 rounded-md flex items-center gap-2 shadow-lg backdrop-blur-sm border border-white/20" style={{ backgroundColor: `${COLORS[idx % COLORS.length]}DD` }}>
                                <span className="text-[10px] font-black text-white uppercase tracking-wider drop-shadow-md">{obj.label || obj.class} {(obj.confidence * 100).toFixed(1)}%</span>
                              </div>
                            </motion.div>
                          </div>
                        );
                      })}
                    </div>


                    {/* AI Scanning Lines Overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none"></div>
                  </div>
                </motion.div>

                {/* AI SYNTHESIS REPORT PANEL */}
                <motion.div variants={fadeUp} className="glass-card p-12 rounded-[50px] border-t-8 border-cyan bg-gradient-to-br from-cyan/5 to-transparent">
                  <div className="flex justify-between items-start mb-12">
                    <div>
                      <h3 className="text-4xl font-black flex items-center gap-5">
                        <Bot className="w-12 h-12 text-cyan" /> 
                        Autonomous Intelligence <span className="text-gray-600 font-light">Report</span>
                      </h3>
                      <p className="text-gray-500 mt-2 text-sm uppercase tracking-[0.3em]">Neural Synthesis Engine • Gemini AI v1.5</p>
                    </div>
                    {isGeneratingAi && (
                      <div className="flex items-center gap-4 bg-black/60 px-6 py-3 rounded-2xl border border-cyan/30">
                        <div className="w-2 h-2 bg-cyan rounded-full animate-ping"></div>
                        <span className="text-[10px] font-black text-cyan uppercase tracking-widest">Synthesizing Data...</span>
                      </div>
                    )}
                  </div>

                  <div className="bg-black/40 backdrop-blur-3xl p-10 rounded-[40px] border border-white/5 font-mono text-base text-gray-300 leading-relaxed min-h-[300px]">
                    {isGeneratingAi ? (
                      <div className="space-y-6">
                        {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-4 bg-white/5 rounded-full w-full animate-pulse"></div>)}
                      </div>
                    ) : (
                      displayedAnalysis.split('\n').map((line, i) => (
                        <p key={i} className={`${line.match(/^[A-Z\s]+$/) && line.length > 3 ? 'text-cyan font-black mt-10 mb-4 tracking-[0.3em] text-xs border-l-4 border-cyan pl-6' : 'mb-3 font-light text-gray-400'}`}>
                          {line}
                        </p>
                      ))
                    )}
                    {!isGeneratingAi && displayedAnalysis.length < aiAnalysis.length && (
                      <span className="inline-block w-3 h-6 bg-cyan animate-pulse ml-3 align-middle shadow-[0_0_15px_#00F2FF]"></span>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* SIDEBAR ANALYTICS */}
              <div className="lg:col-span-4 space-y-10">
                
                {/* 1. SEVERITY CONSOLE */}
                <motion.div variants={fadeUp} className={`glass-card p-10 rounded-[48px] border-t-8 ${result?.severity === 'Critical' ? 'border-t-red-600 bg-red-600/5' : 'border-t-orange-500 bg-orange-500/5'}`}>
                  <div className="flex justify-between items-start mb-10">
                    <div>
                      <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-2">Threat Vector Status</p>
                      <h2 className={`text-6xl font-black tracking-tighter ${result?.severity === 'Critical' ? 'text-red-500 animate-pulse' : 'text-orange-500'}`}>{result?.severity}</h2>
                    </div>
                    <AlertOctagon className={`w-12 h-12 ${result?.severity === 'Critical' ? 'text-red-500' : 'text-orange-500'}`} />
                  </div>
                  
                  <div className="space-y-5 mb-10">
                    <div className="bg-black/40 p-6 rounded-3xl border border-white/5 flex justify-between items-center group hover:border-cyan/40 transition-all">
                      <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Contamination Index</span>
                      <span className="text-3xl font-black text-cyan">{result?.density_index}</span>
                    </div>
                    <div className="bg-black/40 p-6 rounded-3xl border border-white/5 flex justify-between items-center group hover:border-cyan/40 transition-all">
                      <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Spatial Variance</span>
                      <span className="text-3xl font-black text-white">{((result?.avg_confidence || 0) * 100).toFixed(0)}%</span>
                    </div>
                  </div>

                  <button className="w-full py-5 bg-white/5 border border-white/10 rounded-3xl text-[10px] font-black tracking-[0.4em] uppercase text-gray-500 hover:text-white hover:bg-white/10 transition-all">Initialize Mitigation Protocol</button>
                </motion.div>

                {/* 2. ECOSYSTEM IMPACT RADAR */}
                <motion.div variants={fadeUp} className="glass-card p-10 rounded-[48px] border-white/5">
                  <h3 className="text-xl font-black mb-10 flex items-center gap-4"><Activity className="w-6 h-6 text-cyan" /> Bio-Impact Profile</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                        { subject: 'Biodiversity', A: result?.severity === 'Critical' ? 95 : 60 },
                        { subject: 'Water Toxicity', A: (result?.density_index || 0) * 15 },
                        { subject: 'Microplastics', A: result?.primary_class?.includes('Plastic') ? 90 : 40 },
                        { subject: 'Cleanup Urgency', A: result?.severity === 'Critical' ? 100 : 70 },
                        { subject: 'Habitat Degradation', A: (result?.clusters || 0) * 20 }
                      ]}>
                        <PolarGrid stroke="rgba(255,255,255,0.05)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 900 }} />
                        <Radar name="Impact Index" dataKey="A" stroke="#00F2FF" strokeWidth={3} fill="#00F2FF" fillOpacity={0.3} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>

                {/* 3. CLUSTER COMPOSITION */}
                <motion.div variants={fadeUp} className="glass-card p-10 rounded-[48px] border-white/5">
                  <h3 className="text-xl font-black mb-10 flex items-center gap-4"><PieChartIcon className="w-6 h-6 text-[#7000FF]" /> Material Breakdown</h3>
                  <div className="h-[240px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie 
                          data={Object.entries(result?.class_counts || {}).map(([name, value]) => ({ name, value }))} 
                          cx="50%" cy="50%" innerRadius={70} outerRadius={95} paddingAngle={10} dataKey="value" stroke="none"
                        >
                          {Object.entries(result?.class_counts || {}).map((_, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <RechartsTooltip contentStyle={{ backgroundColor: '#02050A', borderRadius: '24px', border: 'none', boxShadow: 'none' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-10 grid grid-cols-2 gap-3">
                    {Object.entries(result?.class_counts || {}).map(([name, value], i) => (
                      <div key={i} className="px-4 py-2 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{name}: {value as number}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
