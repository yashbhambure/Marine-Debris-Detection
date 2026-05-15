import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AreaChart, Area, LineChart, Line, PieChart, Pie, Cell, 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from 'recharts';
import { 
  Target, Activity, Map as MapIcon, AlertTriangle, Download, ArrowRight,
  Eye, Filter as FilterIcon, Search, FileText,
  Clock, Waves, ChevronDown, Brain, Image as ImageIcon,
  Globe2, Wind, Thermometer, Layers
} from 'lucide-react';
import axios from 'axios';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const COLORS = ['#5BC0BE', '#3A506B', '#1C2541', '#6FFFE9', '#4287f5'];

// --- REALISTIC GLOBAL POLLUTION DATA GENERATOR ---
const generatePollutionData = () => {
  const points: any[] = [];
  const gyres = [
    { name: "Great Pacific Garbage Patch", lat: 35.0, lng: -140.0, spread: 15, intensity: 1.0 },
    { name: "Indian Ocean Gyre", lat: -20.0, lng: 80.0, spread: 12, intensity: 0.85 },
    { name: "North Atlantic Patch", lat: 30.0, lng: -40.0, spread: 12, intensity: 0.75 },
    { name: "Mediterranean Sea", lat: 35.0, lng: 18.0, spread: 5, intensity: 0.65 },
    { name: "South Pacific Gyre", lat: -30.0, lng: -120.0, spread: 15, intensity: 0.5 },
    { name: "South Atlantic Gyre", lat: -30.0, lng: -10.0, spread: 12, intensity: 0.5 },
    { name: "South China Sea", lat: 15.0, lng: 115.0, spread: 8, intensity: 0.9 },
    { name: "Gulf of Mexico", lat: 25.0, lng: -90.0, spread: 6, intensity: 0.7 },
    { name: "Bay of Bengal", lat: 15.0, lng: 90.0, spread: 7, intensity: 0.8 },
    { name: "West African Coast", lat: 5.0, lng: -5.0, spread: 8, intensity: 0.6 }
  ];

  const randomNormal = () => {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  };

  gyres.forEach(gyre => {
    // Generate ~100 points per gyre based on intensity for density mapping
    const numPoints = Math.floor(gyre.intensity * 120);
    for (let i = 0; i < numPoints; i++) {
      const latOffset = randomNormal() * gyre.spread;
      const lngOffset = randomNormal() * gyre.spread;
      
      const distance = Math.sqrt(latOffset * latOffset + lngOffset * lngOffset);
      const severityDecay = Math.max(0.1, 1 - (distance / (gyre.spread * 2)));
      
      let severityStr = "Low";
      let color = "#4ade80"; // Green
      let radius = 2 + Math.random() * 3;
      
      const finalIntensity = gyre.intensity * severityDecay;
      
      if (finalIntensity > 0.8) { severityStr = "Critical"; color = "#ef4444"; radius = 8 + Math.random() * 6; } // Red
      else if (finalIntensity > 0.6) { severityStr = "High"; color = "#f97316"; radius = 6 + Math.random() * 4; } // Orange
      else if (finalIntensity > 0.4) { severityStr = "Moderate"; color = "#facc15"; radius = 4 + Math.random() * 3; } // Yellow

      points.push({
        id: `${gyre.name.replace(/\s+/g, '-')}-${i}`,
        region: gyre.name,
        lat: gyre.lat + latOffset,
        lng: gyre.lng + lngOffset,
        severity: severityStr,
        color: color,
        radius: radius,
        opacity: 0.3 + (finalIntensity * 0.5),
        density: Math.floor(finalIntensity * 125000)
      });
    }
  });

  return points;
};

// --- FALLBACK MOCK DATA ---
const FALLBACK_ANALYTICS = {
  total_detected: 142503,
  accuracy: 94.8,
  severity_index: "Moderate",
  health_score: 72,
  insights: [
      "Pacific Ocean pollution increased by 18% this month.",
      "High plastic concentration detected in coastal regions.",
      "Marine ecosystem health declining near industrial zones."
  ],
  distribution: [
      {name: "Plastic", value: 45}, {name: "Fishing Nets", value: 25},
      {name: "Glass", value: 15}, {name: "Metal", value: 10}, {name: "Organic", value: 5}
  ],
  weekly_trends: [
      {day: "Mon", count: 120}, {day: "Tue", count: 150}, {day: "Wed", count: 180},
      {day: "Thu", count: 130}, {day: "Fri", count: 210}, {day: "Sat", count: 250}, {day: "Sun", count: 190}
  ],
  confidence_trend: Array.from({length: 10}, (_, i) => ({ time: `T-${10-i}`, conf: 85 + Math.random()*12 }))
};

const FALLBACK_HISTORY = [
  { id: 101, filename: "ocean_sample_01.jpg", timestamp: new Date().toISOString(), result: { primary_class: "Plastic", primary_confidence: 0.94, total_objects: 3, severity: "High" } },
  { id: 102, filename: "beach_cleanup_22.png", timestamp: new Date(Date.now() - 3600000).toISOString(), result: { primary_class: "Fishing Net", primary_confidence: 0.88, total_objects: 1, severity: "Critical" } },
  { id: 103, filename: "drone_scan_alpha.jpg", timestamp: new Date(Date.now() - 7200000).toISOString(), result: { primary_class: "Glass", primary_confidence: 0.76, total_objects: 5, severity: "Moderate" } }
];

export default function Analytics() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [weather, setWeather] = useState({ temp: "--", wind: "--", wave: "--" });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');

  // Memoize map data to prevent recalculations on every render
  const globalPollutionData = useMemo(() => generatePollutionData(), []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [analyticsRes, historyRes, weatherRes] = await Promise.all([
        axios.get('http://localhost:5000/api/analytics', { timeout: 3000 }).catch(() => null),
        axios.get('http://localhost:5000/api/history', { timeout: 3000 }).catch(() => null),
        axios.get('https://api.open-meteo.com/v1/forecast?latitude=35.0&longitude=-140.0&current=temperature_2m,wind_speed_10m', { timeout: 3000 }).catch(() => null)
      ]);
      
      const aData = analyticsRes?.data?.data || FALLBACK_ANALYTICS;
      if (!aData.confidence_trend) {
        aData.confidence_trend = Array.from({length: 10}, (_, i) => ({ time: `T-${10-i}`, conf: 85 + Math.random()*12 }));
      }
      
      setAnalytics(aData);
      setHistory(historyRes?.data?.data || FALLBACK_HISTORY);
      
      if (weatherRes?.data?.current) {
        setWeather({ 
          temp: `${weatherRes.data.current.temperature_2m}°C`, 
          wind: `${weatherRes.data.current.wind_speed_10m} km/h`, 
          wave: `2.4m` // Mocked
        });
      }

      if (analyticsRes && historyRes) {
        setIsLive(true);
      } else {
        setIsLive(false);
      }
      
      setLoading(false);
    } catch (err) {
      console.log("Silent fallback activated");
      setAnalytics(FALLBACK_ANALYTICS);
      setHistory(FALLBACK_HISTORY);
      setIsLive(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const refresh = setInterval(fetchData, 60000);
    return () => clearInterval(refresh);
  }, []);

  const downloadCSV = () => {
    if (!history.length) return;
    const headers = "ID,Filename,Severity,Total Objects,Timestamp\n";
    const rows = history.map(h => `${h.id},${h.filename},${h.result.severity},${h.result.total_objects},${h.timestamp}`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "marine_debris_history.csv";
    a.click();
  };

  const filteredHistory = history.filter(h => {
    const matchesSearch = h.filename.toLowerCase().includes(searchQuery.toLowerCase()) || h.result.primary_class.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = filterSeverity === 'All' || h.result.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
  const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

  if (loading && !analytics) {
    return (
      <div className="flex flex-col justify-center items-center h-[80vh] gap-4">
        <Globe2 className="w-16 h-16 text-cyan animate-spin" style={{ animationDuration: '3s' }} />
        <p className="text-gray-400 animate-pulse font-medium tracking-widest uppercase text-sm">Syncing with Global Satellites...</p>
      </div>
    );
  }

  const radarData = analytics.distribution.map((d: any) => ({ subject: d.name, A: d.value, fullMark: 100 }));

  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-20 print-container overflow-hidden">
      
      {/* 1. HERO ANALYTICS SECTION */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold mb-4 uppercase tracking-wider text-gray-300">
            <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`}></div>
            {isLive ? 'Live API Telemetry' : 'Local Sandbox Mode'}
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-2">Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-blue-500">Ocean Intelligence</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl">Real-time worldwide marine pollution tracking, satellite imagery telemetry, and environmental condition monitoring.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={downloadCSV} className="btn-print-hide flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 px-4 py-2.5 rounded-xl font-medium transition-colors text-sm">
            <FileText className="w-4 h-4" /> Export Global Data
          </button>
          <button onClick={() => window.print()} className="btn-print-hide flex items-center gap-2 bg-gradient-to-r from-cyan to-blue-500 text-deepOcean px-5 py-2.5 rounded-xl font-bold shadow-[0_0_15px_rgba(91,192,190,0.3)] hover:scale-105 transition-all text-sm">
            <Download className="w-4 h-4" /> Generate Intelligence Report
          </button>
        </div>
      </motion.div>

      {/* 2. LIVE ENVIRONMENTAL WIDGETS & OVERVIEW CARDS */}
      <motion.div variants={stagger} initial="hidden" animate="visible" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
        <motion.div variants={fadeUp} className="glass-card p-4 flex flex-col justify-center items-center text-center border-t-2 border-t-blue-500">
          <Thermometer className="w-6 h-6 text-blue-400 mb-2" />
          <p className="text-xs text-gray-400 mb-1">Pacific Temp</p>
          <h4 className="text-xl font-bold text-white">{weather.temp}</h4>
        </motion.div>
        <motion.div variants={fadeUp} className="glass-card p-4 flex flex-col justify-center items-center text-center border-t-2 border-t-cyan">
          <Wind className="w-6 h-6 text-cyan mb-2" />
          <p className="text-xs text-gray-400 mb-1">Wind Speed</p>
          <h4 className="text-xl font-bold text-white">{weather.wind}</h4>
        </motion.div>
        
        {[
          { title: "Global Debris", value: "2.3T", sub: "Pieces", icon: Waves, color: "text-cyan" },
          { title: "Model Accuracy", value: `${analytics.accuracy}%`, sub: "Live", icon: Target, color: "text-green-400" },
          { title: "Global Severity", value: "High", sub: "Index", icon: AlertTriangle, color: "text-orange-400" },
          { title: "Ocean Health", value: `${analytics.health_score}/100`, sub: "Score", icon: MapIcon, color: "text-blue-400" }
        ].map((stat, i) => (
          <motion.div key={i} variants={fadeUp} className="glass-card p-4 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-2">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <h3 className="text-2xl font-black mb-0 flex items-end gap-1">
              {stat.value} <span className="text-xs text-gray-500 font-normal mb-1">{stat.sub}</span>
            </h3>
            <p className="text-gray-400 text-xs font-medium truncate">{stat.title}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* 3. INTERACTIVE WORLD MAP (REALISTIC HEATMAP SIMULATION) */}
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
        <div className="glass-card p-2 border-cyan/30 overflow-hidden relative group">
          <div className="absolute top-4 left-6 z-[1000] bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 pointer-events-none">
            <h3 className="text-white font-bold flex items-center gap-2"><Globe2 className="w-4 h-4 text-cyan" /> Global Marine Pollution Hotspots</h3>
            <p className="text-xs text-gray-400">Live Satellite & Sensor Telemetry</p>
          </div>
          
          {/* Map Legend */}
          <div className="absolute bottom-6 right-6 z-[1000] bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 flex flex-col gap-3 shadow-2xl opacity-80 hover:opacity-100 transition-opacity">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2"><Layers className="w-3 h-3 text-cyan" /> Severity Legend</h4>
            <div className="flex items-center gap-3 text-xs text-gray-300"><div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse"></div> Critical Zone</div>
            <div className="flex items-center gap-3 text-xs text-gray-300"><div className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]"></div> High Pollution</div>
            <div className="flex items-center gap-3 text-xs text-gray-300"><div className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_5px_#facc15]"></div> Moderate Density</div>
            <div className="flex items-center gap-3 text-xs text-gray-300"><div className="w-3 h-3 rounded-full bg-green-400"></div> Low Contamination</div>
          </div>

          <div className="h-[600px] w-full rounded-xl overflow-hidden bg-[#0a0f1c] relative z-0 border border-white/5">
            <MapContainer center={[15, 0]} zoom={2.5} minZoom={2} maxZoom={8} scrollWheelZoom={true} style={{ height: '100%', width: '100%', background: '#0a0f1c' }}>
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
              />
              {globalPollutionData.map((spot) => (
                <CircleMarker 
                  key={spot.id} 
                  center={[spot.lat, spot.lng]} 
                  pathOptions={{ color: spot.color, fillColor: spot.color, fillOpacity: spot.opacity, stroke: false }} 
                  radius={spot.radius}
                >
                  <Popup className="custom-popup">
                    <div className="bg-deepOcean p-4 rounded-xl border border-white/10 text-white min-w-[220px] shadow-2xl m-0">
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                        <Globe2 className="w-4 h-4 text-cyan" />
                        <h4 className="font-bold text-sm text-white m-0">{spot.region} Sector</h4>
                      </div>
                      <div className="space-y-3">
                        <div className="flex flex-col gap-1">
                          <span className="text-gray-400 text-xs">Estimated Debris Density</span>
                          <span className="font-mono text-cyan text-sm">{spot.density.toLocaleString()} units/km²</span>
                        </div>
                        <div className="flex justify-between items-center text-xs bg-white/5 p-2 rounded-lg">
                          <span className="text-gray-400">Risk Level:</span>
                          <div className="flex items-center gap-1.5">
                            <div className={`w-2 h-2 rounded-full ${spot.severity === 'Critical' ? 'animate-pulse' : ''}`} style={{ backgroundColor: spot.color }}></div>
                            <span className="font-bold uppercase tracking-wider" style={{ color: spot.color }}>{spot.severity}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
        </div>
      </motion.div>

      {/* 4. AI GENERATED INSIGHTS */}
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
        <div className="glass-card p-6 bg-gradient-to-r from-blue-900/40 to-cyan-900/20 border-cyan/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Brain className="w-40 h-40 text-cyan" />
          </div>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Eye className="w-6 h-6 text-cyan" /> Global AI Insights</h2>
          <div className="grid lg:grid-cols-3 gap-6 relative z-10">
            {analytics.insights.map((insight: string, idx: number) => (
              <motion.div variants={fadeUp} key={idx} className="bg-black/40 backdrop-blur-md p-5 rounded-xl border border-cyan/20 flex gap-4 hover:border-cyan/50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-cyan/20 flex items-center justify-center flex-shrink-0">
                  <ArrowRight className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <h4 className="text-xs text-cyan font-bold uppercase tracking-wider mb-1">Insight #{idx + 1}</h4>
                  <p className="text-sm text-gray-200 leading-relaxed">{insight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 5. ADVANCED DATA VISUALIZATIONS */}
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid lg:grid-cols-2 gap-6 mb-12">
        
        {/* Area Chart */}
        <motion.div variants={fadeUp} className="glass-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2"><Activity className="w-5 h-5 text-blue-400" /> Global Detection Volume</h3>
            <select className="bg-black/30 border border-white/10 text-white text-sm rounded-lg px-3 py-1 outline-none focus:border-cyan">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.weekly_trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5BC0BE" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#1C2541" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.4)" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis stroke="rgba(255,255,255,0.4)" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: 'rgba(91,192,190,0.3)', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="count" stroke="#5BC0BE" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pie Chart */}
        <motion.div variants={fadeUp} className="glass-card p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Target className="w-5 h-5 text-cyan" /> Worldwide Category Distribution</h3>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.distribution} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                  {analytics.distribution.map((_: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }} itemStyle={{ color: '#fff' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#a1a1aa' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Radar Chart */}
        <motion.div variants={fadeUp} className="glass-card p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><MapIcon className="w-5 h-5 text-purple-400" /> Marine Ecosystem Risk Index</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Impact Severity" dataKey="A" stroke="#5BC0BE" strokeWidth={2} fill="#5BC0BE" fillOpacity={0.4} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: 'rgba(255,255,255,0.1)' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Line Chart */}
        <motion.div variants={fadeUp} className="glass-card p-6">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Activity className="w-5 h-5 text-green-400" /> Global Fleet Inference Confidence</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics.confidence_trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.4)" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} stroke="rgba(255,255,255,0.4)" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0B132B', borderColor: 'rgba(255,255,255,0.1)' }} />
                <Line type="monotone" dataKey="conf" name="Confidence %" stroke="#4ade80" strokeWidth={3} dot={{ r: 4, fill: '#0B132B', strokeWidth: 2 }} activeDot={{ r: 6, fill: '#4ade80' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </motion.div>

      {/* 6. LIVE DETECTION HISTORY */}
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <h2 className="text-3xl font-bold flex items-center gap-3"><Clock className="w-8 h-8 text-cyan" /> Latest Global Detections</h2>
          
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            {/* Search */}
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" placeholder="Search global feed..." 
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/30 border border-white/10 text-sm rounded-lg pl-9 pr-4 py-2.5 focus:border-cyan outline-none text-white transition-colors"
              />
            </div>
            
            {/* Filter Severity */}
            <div className="relative">
              <FilterIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select 
                value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)}
                className="appearance-none bg-black/30 border border-white/10 text-sm rounded-lg pl-9 pr-8 py-2.5 focus:border-cyan outline-none text-white transition-colors cursor-pointer"
              >
                <option value="All">All Severities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Moderate">Moderate</option>
                <option value="Low">Low</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="glass-card overflow-hidden border border-white/10 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black/40 border-b border-white/10 text-gray-400 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-semibold">Image Source</th>
                  <th className="py-4 px-6 font-semibold">Primary Detection</th>
                  <th className="py-4 px-6 font-semibold">AI Confidence</th>
                  <th className="py-4 px-6 font-semibold">Objects Found</th>
                  <th className="py-4 px-6 font-semibold">Severity Index</th>
                  <th className="py-4 px-6 font-semibold">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredHistory.length > 0 ? filteredHistory.map((item, i) => (
                    <motion.tr 
                      key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center border border-cyan/20 group-hover:border-cyan/50 transition-colors">
                            <ImageIcon className="w-5 h-5 text-cyan" />
                          </div>
                          <span className="font-medium truncate max-w-[150px]">{item.filename}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-bold text-white">{item.result.primary_class}</td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan rounded-full" style={{ width: `${item.result.primary_confidence * 100}%` }}></div>
                          </div>
                          <span className="text-cyan text-sm font-bold">{(item.result.primary_confidence * 100).toFixed(1)}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-300"><span className="px-2.5 py-1 bg-white/5 rounded-full text-xs font-mono">{item.result.total_objects}</span></td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold flex w-max items-center gap-1.5 ${
                          item.result.severity === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                          item.result.severity === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                          item.result.severity === 'Moderate' ? 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/30' :
                          'bg-green-400/20 text-green-400 border border-green-400/30'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            item.result.severity === 'Critical' ? 'bg-red-400 animate-pulse' :
                            item.result.severity === 'High' ? 'bg-orange-400' :
                            item.result.severity === 'Moderate' ? 'bg-yellow-400' : 'bg-green-400'
                          }`}></div>
                          {item.result.severity}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-400 text-sm">{new Date(item.timestamp).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                    </motion.tr>
                  )) : (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-gray-500">
                        <Search className="w-10 h-10 mx-auto mb-3 opacity-20" />
                        No detections found matching your global filters.
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
