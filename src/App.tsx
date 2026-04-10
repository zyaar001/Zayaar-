import { useState, useEffect, useMemo, FormEvent } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Trophy, 
  MessageSquare, 
  Plus, 
  Sun, 
  Moon, 
  DollarSign, 
  Target, 
  BarChart3,
  ChevronDown,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  X,
  Zap,
  FileText,
  ShieldCheck,
  Briefcase,
  Sparkles,
  ArrowRight,
  Download,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import CurrencyInput from 'react-currency-input-field';

// --- Types ---
interface Deal {
  id: string;
  clientName: string;
  value: number;
  date: string;
  industry: string;
  objection: string;
  leadScore: number;
}

interface BattlePlan {
  hook: string;
  recommendation: string;
  trigger: string;
}

interface Objection {
  excuse: string;
  responses: string[];
}

// --- Constants ---
const OBJECTIONS: Objection[] = [
  { 
    excuse: "Too expensive", 
    responses: [
      "Smartbrew isn't an expense; it's an investment in efficiency. Our clients typically see a 35% ROI increase within the first 3 months by automating lead follow-ups.",
      "I understand budget is a concern. Let's look at the cost of *not* acting—how many leads are you currently losing due to slow response times?",
      "We can start with a smaller pilot program to prove the ROI before you commit to a full rollout. This minimizes your upfront risk."
    ]
  },
  { 
    excuse: "Call me next month", 
    responses: [
      "I understand timing is key. However, every month without Smartbrew is a month of missed optimization. Let's do a 10-min demo now to see what you're leaving on the table.",
      "Next month is fine, but our implementation queue is filling up fast. If we start the setup now, you'll be hitting your stride exactly when your peak season begins.",
      "Is there a specific milestone you're waiting for? Often, Smartbrew can actually help you reach that milestone faster by streamlining your current sales process."
    ]
  },
  { 
    excuse: "We already use a CRM", 
    responses: [
      "That's great! Smartbrew isn't just a CRM; it's a sales accelerator. We integrate seamlessly or replace clunky workflows with real-time reactivity that legacy systems lack.",
      "Most of our clients use us alongside their existing CRM. We handle the high-velocity 'front-end' of the sale that traditional CRMs often struggle with.",
      "How satisfied are your sales reps with the current system? If they find it slow or difficult to use, Smartbrew's Gurgaon-optimized mobile interface could be a game-changer."
    ]
  },
  { 
    excuse: "Need to talk to my boss", 
    responses: [
      "Of course. I can provide a 1-page ROI projection you can share with them to make the decision data-driven and easy. Shall I send that over?",
      "Would it be helpful if I joined that conversation? I can answer any technical or ROI questions they might have directly, saving you the back-and-forth.",
      "What do you think their main concern will be? If we address that now, you'll be much better prepared for that internal meeting."
    ]
  },
  {
    excuse: "It's too complicated",
    responses: [
      "We designed Smartbrew for speed. Our ' Gurgaon-optimized' mobile interface means you can manage deals in traffic or between meetings with zero friction.",
      "Complexity is the enemy of sales. That's why we've stripped away the fluff and focused on the 3 core actions that actually drive revenue.",
      "We provide full white-glove onboarding. We'll set everything up for you so your team can just log in and start closing deals on day one."
    ]
  },
  {
    excuse: "We don't have the budget",
    responses: [
      "Many of our most successful clients started with a 'lean' mindset. Smartbrew actually pays for itself by reducing lead leakage. Let's look at a flexible pilot plan that fits your current cash flow.",
      "If I could show you how Smartbrew would generate 5x its cost in new revenue within 90 days, would you be able to find the budget then?",
      "We offer flexible payment terms for growing teams. Our goal is to grow *with* you, not be a financial burden."
    ]
  },
  {
    excuse: "I'm happy with Excel",
    responses: [
      "Excel is great for data, but it doesn't close deals. Smartbrew adds the 'active' layer—reminders, automated follow-ups, and ROI tracking—that static sheets simply can't provide.",
      "Excel is a rearview mirror; Smartbrew is your GPS. It tells you exactly what to do *now* to win the deal, rather than just recording what happened yesterday.",
      "How much time do you spend manually updating that sheet? Smartbrew automates that work, giving you back at least 5 hours a week to actually talk to clients."
    ]
  },
  {
    excuse: "How are you better than Salesforce?",
    responses: [
      "Salesforce is a massive ocean; Smartbrew is a precision-guided missile. We focus on the 20% of features that drive 80% of your sales results, with a UI that doesn't require a 6-month training course.",
      "Salesforce is built for managers; Smartbrew is built for *closers*. It's designed to be used in the field, on the move, and in real-time.",
      "Our implementation takes hours, not months. You can be up and running with Smartbrew before you've even finished the Salesforce discovery phase."
    ]
  },
  {
    excuse: "We're too small for this",
    responses: [
      "Smartbrew is built to help small teams scale. By automating the administrative side of sales now, you're building the foundation to grow into a market leader without adding more headcount.",
      "Small teams actually benefit the most from automation. When you don't have a massive sales ops department, Smartbrew becomes your virtual assistant.",
      "The best time to implement a system is *before* you're overwhelmed. It's much easier to build good habits now than to fix broken ones later."
    ]
  },
  {
    excuse: "I don't have time to learn",
    responses: [
      "If you can use WhatsApp, you can use Smartbrew. Our onboarding takes less than 15 minutes, and the time you'll save on manual tracking will give you back hours every week.",
      "The 'learning curve' is actually a straight line. We've designed the UI to be intuitive and familiar, so you'll feel like a pro within your first 5 minutes.",
      "We can do a live 10-minute setup call right now. By the end of it, you'll have your first deal tracked and ready to go."
    ]
  },
  {
    excuse: "Is there a free trial?",
    responses: [
      "We offer a 'Success-First' pilot. Instead of a limited trial, we'll set up your actual dashboard and help you close your first deal using our system. If you don't see the value, you don't pay.",
      "We don't do generic trials because we want you to see *real* results. Let's pick 3 of your current leads and run them through Smartbrew for a week.",
      "I can give you full access to a demo environment right now so you can play with the features without any commitment."
    ]
  }
];

const BONUS_TARGET = 50000;

const INDUSTRIES = [
  "Real Estate",
  "SaaS",
  "E-commerce",
  "Healthcare",
  "Education",
  "Fintech",
  "Agency"
];

const BATTLE_PLAN_LOGIC: Record<string, { hook: string; recommendation: string; factor: number }> = {
  "Real Estate": {
    hook: "The Gurgaon market moves at lightning speed. If you're not first to the lead, you're last to the closing.",
    recommendation: "Smartbrew Pro: Real-time WhatsApp integration for instant site-visit scheduling.",
    factor: 1.2
  },
  "SaaS": {
    hook: "Churn is the silent killer of MRR. Smartbrew ensures your trial users become your biggest advocates.",
    recommendation: "Smartbrew Enterprise: Automated lifecycle triggers and churn-prediction analytics.",
    factor: 1.1
  },
  "E-commerce": {
    hook: "An abandoned cart is just a conversation that hasn't happened yet. Let's turn those 'maybes' into sales.",
    recommendation: "Smartbrew Core: Retargeting automation and personalized discount triggers.",
    factor: 1.0
  },
  "Healthcare": {
    hook: "Patient trust is built on reliability. Smartbrew ensures every inquiry is handled with professional precision.",
    recommendation: "Smartbrew Pro: HIPAA-compliant communication logs and appointment reminders.",
    factor: 1.15
  },
  "Education": {
    hook: "Enrollment is a journey, not a transaction. Smartbrew guides your students from inquiry to orientation.",
    recommendation: "Smartbrew Enterprise: Multi-channel lead nurturing and counselor performance tracking.",
    factor: 0.9
  },
  "Fintech": {
    hook: "In finance, speed is security. Smartbrew delivers the reactivity your high-net-worth clients expect.",
    recommendation: "Smartbrew Enterprise: High-security data encryption and instant loan-approval workflows.",
    factor: 1.3
  },
  "Agency": {
    hook: "Your clients hire you for results. Smartbrew gives you the infrastructure to deliver them consistently.",
    recommendation: "Smartbrew Pro: Client-facing ROI dashboards and automated reporting.",
    factor: 1.05
  }
};

// --- Components ---

export default function App() {
  // --- State ---
  const [deals, setDeals] = useState<Deal[]>(() => {
    const saved = localStorage.getItem('smartbrew_deals');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('smartbrew_theme');
    return saved ? JSON.parse(saved) : false;
  });

  const [adSpend, setAdSpend] = useState<number>(10000);
  const [selectedObjection, setSelectedObjection] = useState<string>("");
  const [currentResponseIndex, setCurrentResponseIndex] = useState<number>(0);
  const [newDealName, setNewDealName] = useState("");
  const [newDealValue, setNewDealValue] = useState("");
  const [newDealIndustry, setNewDealIndustry] = useState(INDUSTRIES[0]);
  const [newDealObjection, setNewDealObjection] = useState(OBJECTIONS[0].excuse);
  const [dealToDelete, setDealToDelete] = useState<string | null>(null);
  const [selectedBattlePlanDeal, setSelectedBattlePlanDeal] = useState<Deal | null>(null);
  const [showProposal, setShowProposal] = useState(false);

  // --- Persistence ---
  useEffect(() => {
    localStorage.setItem('smartbrew_deals', JSON.stringify(deals));
  }, [deals]);

  useEffect(() => {
    localStorage.setItem('smartbrew_theme', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // --- Derived State ---
  const totalRevenue = useMemo(() => deals.reduce((sum, d) => sum + d.value, 0), [deals]);
  const dealsClosed = deals.length;
  const bonusProgress = Math.min((totalRevenue / BONUS_TARGET) * 100, 100);

  const salesRank = useMemo(() => {
    if (dealsClosed >= 16) return { title: "Legendary Impact Maker", color: "text-purple-500" };
    if (dealsClosed >= 6) return { title: "Pro Closer", color: "text-teal-500" };
    return { title: "Rookie", color: "text-slate-400" };
  }, [dealsClosed]);

  const roiData = useMemo(() => [
    { name: 'Current', value: adSpend },
    { name: 'Projected', value: adSpend * 1.35 },
  ], [adSpend]);

  const industryAnalytics = useMemo(() => {
    return INDUSTRIES.map(industry => {
      const totalValue = deals
        .filter(d => d.industry === industry)
        .reduce((sum, d) => sum + d.value, 0);
      return { name: industry, value: totalValue };
    }).filter(item => item.value > 0);
  }, [deals]);

  const scoreDistribution = useMemo(() => {
    const ranges = [
      { name: '0-25', min: 0, max: 25 },
      { name: '26-50', min: 26, max: 50 },
      { name: '51-75', min: 51, max: 75 },
      { name: '76-100', min: 76, max: 100 },
    ];
    return ranges.map(range => ({
      name: range.name,
      count: deals.filter(d => d.leadScore >= range.min && d.leadScore <= range.max).length
    }));
  }, [deals]);

  // --- Handlers ---
  const addDeal = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = newDealName.trim();
    const val = parseFloat(newDealValue);
    
    if (!trimmedName || isNaN(val) || val <= 0) return;
    
    // Predictive Lead Scoring Logic
    const industryFactor = BATTLE_PLAN_LOGIC[newDealIndustry]?.factor || 1;
    const objectionIndex = OBJECTIONS.findIndex(o => o.excuse === newDealObjection);
    const objectionFactor = 1 - (objectionIndex * 0.05); // Simple heuristic
    const baseScore = Math.min(Math.max((val / 10000) * 10, 30), 80);
    const finalScore = Math.round(baseScore * industryFactor * objectionFactor);

    const deal: Deal = {
      id: crypto.randomUUID(),
      clientName: trimmedName,
      value: val,
      date: new Date().toISOString(),
      industry: newDealIndustry,
      objection: newDealObjection,
      leadScore: Math.min(finalScore, 100),
    };
    
    setDeals([deal, ...deals]);
    setNewDealName("");
    setNewDealValue("");
  };

  const deleteDeal = (id: string) => {
    setDealToDelete(id);
  };

  const confirmDelete = () => {
    if (dealToDelete) {
      setDeals(deals.filter(d => d.id !== dealToDelete));
      setDealToDelete(null);
    }
  };

  const objectionData = OBJECTIONS.find(o => o.excuse === selectedObjection);
  const objectionResponse = objectionData?.responses[currentResponseIndex];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#0F172A] text-white' : 'bg-[#F8FAFC] text-slate-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 border-b ${isDarkMode ? 'bg-[#0F172A]/80 border-slate-800' : 'bg-white/80 border-slate-200'} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#0D9488] rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Smartbrew <span className="text-[#0D9488]">CRM</span></h1>
          </div>
          
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-yellow-400' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Dashboard Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Revenue</p>
              <DollarSign className="text-[#0D9488] w-5 h-5" />
            </div>
            <p className="text-3xl font-bold">₹{totalRevenue.toLocaleString()}</p>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-500">Bonus Progress</span>
                <span className="font-medium">{bonusProgress.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${bonusProgress}%` }}
                  className="h-full bg-[#0D9488]"
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Target: ₹{BONUS_TARGET.toLocaleString()}</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Deals Closed</p>
              <Target className="text-[#0D9488] w-5 h-5" />
            </div>
            <p className="text-3xl font-bold">{dealsClosed}</p>
            <div className="mt-4 flex items-center gap-2">
              <Trophy className={`w-4 h-4 ${salesRank.color}`} />
              <span className={`text-sm font-semibold ${salesRank.color}`}>{salesRank.title}</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm flex flex-col justify-between`}
          >
            <form onSubmit={addDeal} className="space-y-3">
              <div className="flex items-center gap-2 mb-1">
                <Plus className="text-[#0D9488] w-4 h-4" />
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Quick Add Deal</p>
              </div>
              <input 
                type="text" 
                placeholder="Client Name"
                value={newDealName}
                onChange={(e) => setNewDealName(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
              />
              <div className="grid grid-cols-2 gap-2">
                <select 
                  value={newDealIndustry}
                  onChange={(e) => setNewDealIndustry(e.target.value)}
                  className={`px-3 py-2 rounded-lg border text-xs focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                >
                  {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
                <select 
                  value={newDealObjection}
                  onChange={(e) => setNewDealObjection(e.target.value)}
                  className={`px-3 py-2 rounded-lg border text-xs focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                >
                  {OBJECTIONS.map(o => <option key={o.excuse} value={o.excuse}>{o.excuse}</option>)}
                </select>
              </div>
              <div className="flex gap-2">
                <CurrencyInput
                  id="deal-value"
                  name="deal-value"
                  placeholder="Value (₹)"
                  decimalsLimit={2}
                  prefix="₹"
                  value={newDealValue}
                  onValueChange={(value) => setNewDealValue(value || '')}
                  className={`flex-1 px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
                <button 
                  type="submit"
                  className="bg-[#0D9488] hover:bg-[#0D9488]/90 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ROI Calculator */}
          <section className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-6`}>
            <div className="flex items-center gap-2">
              <BarChart3 className="text-[#0D9488] w-5 h-5" />
              <h2 className="text-lg font-bold">Smart ROI Calculator</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-500 block mb-2">Monthly Ad Spend (₹)</label>
                <input 
                  type="range" 
                  min="5000" 
                  max="500000" 
                  step="5000"
                  value={adSpend}
                  onChange={(e) => setAdSpend(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#0D9488]"
                />
                <div className="flex justify-between mt-2 font-mono text-sm">
                  <span>₹5,000</span>
                  <span className="text-[#0D9488] font-bold">₹{adSpend.toLocaleString()}</span>
                  <span>₹500,000</span>
                </div>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={roiData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#e2e8f0'} vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke={isDarkMode ? '#94a3b8' : '#64748b'} 
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{ fill: isDarkMode ? '#1e293b' : '#f1f5f9' }}
                      contentStyle={{ 
                        backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
                        borderColor: isDarkMode ? '#334155' : '#e2e8f0',
                        borderRadius: '8px',
                        color: isDarkMode ? '#ffffff' : '#0f172a'
                      }}
                      formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={60}>
                      {roiData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? (isDarkMode ? '#334155' : '#cbd5e1') : '#0D9488'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-teal-900/20 border-teal-800/50' : 'bg-teal-50 border-teal-100'}`}>
                <p className="text-sm text-center">
                  Projected <span className="font-bold text-[#0D9488]">35% ROI Increase</span>: 
                  <span className="block text-xl font-bold mt-1">₹{(adSpend * 1.35).toLocaleString()}</span>
                </p>
              </div>
            </div>
          </section>

          {/* AI Objection Handler */}
          <section className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-6`}>
            <div className="flex items-center gap-2">
              <MessageSquare className="text-[#0D9488] w-5 h-5" />
              <h2 className="text-lg font-bold">AI Objection Handler</h2>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <select 
                  value={selectedObjection}
                  onChange={(e) => {
                    setSelectedObjection(e.target.value);
                    setCurrentResponseIndex(0);
                  }}
                  className={`w-full appearance-none px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50 transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                >
                  <option value="" disabled>Select a client excuse...</option>
                  {OBJECTIONS.map((o) => (
                    <option key={o.excuse} value={o.excuse}>{o.excuse}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
              </div>

              <AnimatePresence mode="wait">
                {selectedObjection ? (
                  <motion.div 
                    key={selectedObjection}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className={`p-6 rounded-xl border relative overflow-hidden ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#0D9488]" />
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-bold text-[#0D9488] uppercase tracking-widest">Smartbrew Counter-Response</p>
                      {objectionData && objectionData.responses.length > 1 && (
                        <p className="text-[10px] font-mono text-slate-500">
                          {currentResponseIndex + 1} / {objectionData.responses.length}
                        </p>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed italic">"{objectionResponse}"</p>
                    <div className="mt-4 flex items-center justify-between">
                      <button 
                        onClick={() => {
                          const text = `Smartbrew Response: ${objectionResponse}`;
                          navigator.clipboard.writeText(text);
                        }}
                        className="text-[10px] font-bold uppercase tracking-tighter text-slate-500 hover:text-[#0D9488] transition-colors flex items-center gap-1"
                      >
                        <CheckCircle2 size={12} /> Copy to Clipboard
                      </button>
                      
                      {objectionData && objectionData.responses.length > 1 && (
                        <button 
                          onClick={() => setCurrentResponseIndex((prev) => (prev + 1) % objectionData.responses.length)}
                          className="text-[10px] font-bold uppercase tracking-tighter text-[#0D9488] hover:underline transition-all"
                        >
                          Next Solution →
                        </button>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-[140px] flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                    <MessageSquare size={32} className="mb-2 opacity-20" />
                    <p className="text-xs">Select an objection to see the strategy</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </div>

        {/* Analytics Dashboard */}
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="text-[#0D9488] w-6 h-6" />
            <h2 className="text-2xl font-black tracking-tight">Analytics Dashboard</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Industry Value Breakdown */}
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Deal Value by Industry</h3>
                <Briefcase size={18} className="text-[#0D9488]" />
              </div>
              <div className="h-64 w-full">
                {industryAnalytics.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={industryAnalytics} layout="vertical" margin={{ left: 40, right: 40 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#e2e8f0'} horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="name" 
                        type="category" 
                        stroke={isDarkMode ? '#94a3b8' : '#64748b'} 
                        fontSize={10}
                        width={80}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip 
                        cursor={{ fill: isDarkMode ? '#1e293b' : '#f1f5f9' }}
                        contentStyle={{ 
                          backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
                          borderColor: isDarkMode ? '#334155' : '#e2e8f0',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                        formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Total Value']}
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                        {industryAnalytics.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#0D9488' : '#14B8A6'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                    Add deals to see industry breakdown
                  </div>
                )}
              </div>
            </div>

            {/* Lead Score Distribution */}
            <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Lead Score Distribution</h3>
                <Target size={18} className="text-[#0D9488]" />
              </div>
              <div className="h-64 w-full">
                {deals.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={scoreDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#e2e8f0'} vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        stroke={isDarkMode ? '#94a3b8' : '#64748b'} 
                        fontSize={10}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis stroke={isDarkMode ? '#94a3b8' : '#64748b'} fontSize={10} axisLine={false} tickLine={false} />
                      <Tooltip 
                        cursor={{ fill: isDarkMode ? '#1e293b' : '#f1f5f9' }}
                        contentStyle={{ 
                          backgroundColor: isDarkMode ? '#0f172a' : '#ffffff',
                          borderColor: isDarkMode ? '#334155' : '#e2e8f0',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40}>
                        {scoreDistribution.map((entry, index) => {
                          let color = '#ef4444'; // Red
                          if (entry.name === '26-50') color = '#f59e0b'; // Yellow
                          if (entry.name === '51-75') color = '#10b981'; // Green
                          if (entry.name === '76-100') color = '#0D9488'; // Teal
                          return <Cell key={`cell-${index}`} fill={color} />;
                        })}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                    Add deals to see score distribution
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Deals Table */}
        <section className={`rounded-2xl border overflow-hidden ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="text-[#0D9488] w-5 h-5" />
              <h2 className="text-lg font-bold">Recent Deals</h2>
            </div>
            <span className="text-xs font-mono text-slate-500">{deals.length} Total</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={`text-[10px] uppercase tracking-widest font-bold ${isDarkMode ? 'bg-slate-800/50 text-slate-500' : 'bg-slate-50 text-slate-400'}`}>
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Industry</th>
                  <th className="px-6 py-3">Value</th>
                  <th className="px-6 py-3">Score</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <AnimatePresence initial={false}>
                  {deals.length > 0 ? (
                    deals.map((deal) => (
                      <motion.tr 
                        key={deal.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, x: -50 }}
                        className={`text-sm transition-colors ${isDarkMode ? 'hover:bg-slate-800/30' : 'hover:bg-slate-50'}`}
                      >
                        <td className="px-6 py-4 font-medium">{deal.clientName}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                            {deal.industry}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-mono">₹{deal.value.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full ${deal.leadScore > 75 ? 'bg-green-500' : deal.leadScore > 50 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                            <span className="font-bold text-xs">{deal.leadScore}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-500 text-xs">
                          {new Date(deal.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => setSelectedBattlePlanDeal(deal)}
                              className="text-[#0D9488] hover:bg-[#0D9488]/10 p-1.5 rounded-lg transition-colors flex items-center gap-1 text-xs font-bold uppercase tracking-tighter"
                            >
                              <Zap size={14} /> Battle Plan
                            </button>
                            <button 
                              onClick={() => deleteDeal(deal.id)}
                              className="text-slate-400 hover:text-red-500 transition-colors p-1.5 rounded-lg"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic text-sm">
                        No deals recorded yet. Start closing!
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <p>© 2026 Smartbrew Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-[#0D9488]" /> Gurgaon Optimized</span>
            <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-[#0D9488]" /> Real-time Reactivity</span>
          </div>
        </div>
      </footer>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {dealToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDealToDelete(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`relative w-full max-w-md p-6 rounded-2xl border shadow-2xl ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                  <AlertTriangle size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-1">Confirm Deletion</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Are you sure you want to delete this deal? This action cannot be undone.
                  </p>
                </div>
                <button 
                  onClick={() => setDealToDelete(null)}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="mt-8 flex gap-3 justify-end">
                <button
                  onClick={() => setDealToDelete(null)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isDarkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-700 text-white transition-colors"
                >
                  Delete Deal
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Battle Plan Modal */}
      <AnimatePresence>
        {selectedBattlePlanDeal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedBattlePlanDeal(null);
                setShowProposal(false);
              }}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={`relative w-full max-w-2xl overflow-hidden rounded-3xl border shadow-2xl ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              {!showProposal ? (
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-[#0D9488]/10 text-[#0D9488]">
                        <Zap size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">Closer AI Co-Pilot</h3>
                        <p className="text-sm text-slate-500">Battle Plan for {selectedBattlePlanDeal.clientName}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelectedBattlePlanDeal(null)}
                      className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-center gap-2 mb-3 text-[#0D9488]">
                        <Sparkles size={18} />
                        <span className="text-xs font-bold uppercase tracking-widest">Opening Hook</span>
                      </div>
                      <p className="text-sm leading-relaxed italic">
                        "{BATTLE_PLAN_LOGIC[selectedBattlePlanDeal.industry]?.hook}"
                      </p>
                    </div>

                    <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-center gap-2 mb-3 text-[#0D9488]">
                        <Briefcase size={18} />
                        <span className="text-xs font-bold uppercase tracking-widest">Product Strategy</span>
                      </div>
                      <p className="text-sm font-bold mb-1">Recommendation:</p>
                      <p className="text-sm text-slate-500">
                        {BATTLE_PLAN_LOGIC[selectedBattlePlanDeal.industry]?.recommendation}
                      </p>
                    </div>

                    <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-center gap-2 mb-3 text-[#0D9488]">
                        <Target size={18} />
                        <span className="text-xs font-bold uppercase tracking-widest">Predictive Score</span>
                      </div>
                      <div className="flex items-end gap-2">
                        <p className="text-3xl font-black tracking-tighter">{selectedBattlePlanDeal.leadScore}%</p>
                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Probability of Close</p>
                      </div>
                      <div className="mt-3 w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedBattlePlanDeal.leadScore}%` }}
                          className={`h-full ${selectedBattlePlanDeal.leadScore > 75 ? 'bg-green-500' : selectedBattlePlanDeal.leadScore > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        />
                      </div>
                    </div>

                    <div className={`p-5 rounded-2xl border col-span-full ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-center gap-2 mb-3 text-[#0D9488]">
                        <ShieldCheck size={18} />
                        <span className="text-xs font-bold uppercase tracking-widest">Closing Trigger</span>
                      </div>
                      <p className="text-xs text-slate-500 mb-2">Primary Objection: {selectedBattlePlanDeal.objection}</p>
                      <p className="text-sm leading-relaxed font-medium">
                        "{OBJECTIONS.find(o => o.excuse === selectedBattlePlanDeal.objection)?.responses[0]}"
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setShowProposal(true)}
                      className="flex-1 bg-[#0D9488] hover:bg-[#0D9488]/90 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-teal-900/20"
                    >
                      <FileText size={20} /> Generate One-Page Proposal
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-0 flex flex-col h-[80vh]">
                  <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                    <div className="flex items-center gap-2">
                      <FileText className="text-[#0D9488]" size={20} />
                      <span className="font-bold uppercase tracking-widest text-xs">Digital Proposal Preview</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-500 hover:text-[#0D9488] transition-colors"><Download size={20} /></button>
                      <button className="p-2 text-slate-500 hover:text-[#0D9488] transition-colors"><Share2 size={20} /></button>
                      <button 
                        onClick={() => setShowProposal(false)}
                        className="ml-2 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                      >
                        <X size={24} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-12 bg-white text-slate-900">
                    <div className="max-w-md mx-auto space-y-12">
                      <div className="text-center space-y-2">
                        <div className="w-12 h-12 bg-[#0D9488] rounded-xl flex items-center justify-center mx-auto mb-4">
                          <TrendingUp className="text-white w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-black tracking-tighter uppercase">Smartbrew Solutions</h2>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em]">Strategy Proposal</p>
                      </div>

                      <div className="space-y-6 pt-8 border-t border-slate-100">
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Prepared For</p>
                            <p className="text-xl font-bold">{selectedBattlePlanDeal.clientName}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Investment</p>
                            <p className="text-xl font-bold">₹{selectedBattlePlanDeal.value.toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="p-6 bg-slate-50 rounded-2xl">
                            <h4 className="text-xs font-bold text-[#0D9488] uppercase mb-2">The Challenge</h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              In the {selectedBattlePlanDeal.industry} landscape, inefficiency is the primary barrier to scale. 
                              Current workflows are failing to capture the full value of every lead, resulting in significant revenue leakage.
                            </p>
                          </div>

                          <div className="p-6 bg-[#0D9488]/5 rounded-2xl border border-[#0D9488]/10">
                            <h4 className="text-xs font-bold text-[#0D9488] uppercase mb-2">The Smartbrew Solution</h4>
                            <p className="text-sm font-bold mb-1">{BATTLE_PLAN_LOGIC[selectedBattlePlanDeal.industry]?.recommendation}</p>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              Our AI-driven reactivity engine ensures zero lead decay. By automating the high-velocity front-end of your sales cycle, 
                              we project a 35% increase in conversion efficiency within 90 days.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-12 text-center">
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-4">Next Steps</p>
                        <div className="flex items-center justify-center gap-4">
                          <div className="h-[1px] flex-1 bg-slate-100" />
                          <p className="text-sm font-bold italic">"Let's focus on the cost of inaction."</p>
                          <div className="h-[1px] flex-1 bg-slate-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
