import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, AlertTriangle, Search, Activity, FileText, Phone, Hash, Link as LinkIcon, Briefcase, Zap, ShieldAlert, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Particles } from "@/components/ui/particles";
import { ScoreRing } from "@/components/ui/score-ring";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Area, AreaChart, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis } from "recharts";
import { 
  useAnalyzeInput, 
  useSimulateScam, 
  useGetAnalysisHistory, 
  useGetDashboardStats,
  useGetRecentFlags,
  getGetDashboardStatsQueryKey,
  getGetAnalysisHistoryQueryKey,
  getGetRecentFlagsQueryKey
} from "@workspace/api-client-react";
import type { AnalyzeRequestType, SimulateRequestScenarioType, AnalysisResult } from "@workspace/api-client-react/src/generated/api.schemas";

// --- Hero & Header ---
function Header() {
  return (
    <header className="w-full border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-md border border-primary/50 relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <span className="font-bold text-xl tracking-tight">
            TRUST<span className="text-primary glow-text-cyan">LENS</span>
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground hidden sm:flex">
          <a href="#analyzer" className="hover:text-primary transition-colors">Analyzer</a>
          <a href="#simulation" className="hover:text-primary transition-colors">Simulation</a>
          <a href="#dashboard" className="hover:text-primary transition-colors">Dashboard</a>
          <Button size="sm" className="ml-2 bg-primary/90 hover:bg-primary text-primary-foreground shadow-[0_0_15px_rgba(0,255,255,0.4)]">
            <Zap className="w-4 h-4 mr-2" /> Live Protect
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-24 pb-16 px-4 relative z-10">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="outline" className="mb-6 px-3 py-1 border-primary/30 text-primary bg-primary/5 backdrop-blur-sm">
            <Activity className="w-3 h-3 mr-2 inline animate-pulse" /> Command Center Active
          </Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
            Detect Scams <br className="hidden sm:block"/> 
            <span className="text-gradient">Before They Happen.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            India's most advanced AI-powered fraud detection platform. Paste a suspicious message, UPI ID, or URL to instantly reveal its true intent.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all hover:scale-105" asChild>
              <a href="#analyzer">Analyze Now <Search className="ml-2 w-5 h-5" /></a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-white/10 hover:bg-white/5" asChild>
              <a href="#simulation">View Live Simulation</a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --- Analysis Result Card ---
function ResultCard({ result }: { result: AnalysisResult }) {
  const getRiskBadge = (level: string) => {
    switch (level) {
      case "High": return <Badge className="badge-glow-high border text-xs py-1 px-3">High Risk</Badge>;
      case "Medium": return <Badge className="badge-glow-medium border text-xs py-1 px-3">Medium Risk</Badge>;
      case "Low": return <Badge className="badge-glow-low border text-xs py-1 px-3">Low Risk</Badge>;
      default: return <Badge>{level}</Badge>;
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "High": return <ShieldAlert className="w-8 h-8 text-destructive drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />;
      case "Medium": return <AlertTriangle className="w-8 h-8 text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]" />;
      case "Low": return <CheckCircle className="w-8 h-8 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />;
      default: return <Shield className="w-8 h-8 text-primary" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
    >
      <Card className="glass-panel border-t-primary/30 shadow-2xl shadow-black/50 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-32 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start">
            <div>
              <CardDescription className="uppercase tracking-widest text-xs font-semibold mb-1">Analysis Report</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-3">
                {getRiskIcon(result.risk_level)}
                {result.risk_level} Risk Detected
              </CardTitle>
            </div>
            <ScoreRing score={result.trust_score} size={80} strokeWidth={6} />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {getRiskBadge(result.risk_level)}
            <Badge variant="outline" className="border-white/10 bg-white/5">{result.input_type.toUpperCase()}</Badge>
          </div>
          
          <div className="bg-black/40 rounded-lg p-4 border border-white/5 relative group">
            <div className="absolute inset-y-0 left-0 w-1 bg-primary rounded-l-lg opacity-50" />
            <h4 className="text-sm font-medium text-muted-foreground mb-2 flex items-center"><FileText className="w-4 h-4 mr-2"/> Explanation</h4>
            <p className="text-sm leading-relaxed">{result.explanation}</p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center"><Search className="w-4 h-4 mr-2"/> Key Indicators</h4>
            <ul className="space-y-2">
              {result.indicators.map((indicator, idx) => (
                <li key={idx} className="text-sm flex items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 mr-2 shrink-0" />
                  <span className="text-foreground/90">{indicator}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <h4 className="text-sm font-medium text-primary mb-1 flex items-center"><Shield className="w-4 h-4 mr-2"/> Recommendation</h4>
            <p className="text-sm text-foreground/90">{result.recommendation}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// --- Main Analyzer Panel ---
function Analyzer() {
  const [inputType, setInputType] = useState<AnalyzeRequestType>("message");
  const [content, setContent] = useState("");
  const analyzeMutation = useAnalyzeInput();

  const handleAnalyze = () => {
    if (!content.trim()) return;
    analyzeMutation.mutate({ data: { type: inputType, content } });
  };

  const getExample = (type: string) => {
    switch(type) {
      case "message": return "Dear Customer, Your electricity connection will be disconnected tonight at 9:30 PM due to pending bill. Call electricity officer immediately 9876543210.";
      case "phone": return "+91 98765 43210";
      case "upi": return "customer.support@ybl";
      case "url": return "https://sbi-rewards-kyc-update.com/login";
      case "job": return "Congratulations! You are selected for Work From Home job. Earn 5000-10000 daily by liking YouTube videos. Pay registration fee 999 here: bit.ly/job-reg";
      default: return "";
    }
  };

  const loadExample = () => {
    setContent(getExample(inputType));
  };

  return (
    <section id="analyzer" className="py-20 relative z-10">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">Threat Analysis Engine</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Select the type of content you want to verify, paste it below, and our AI will cross-reference it against known fraud patterns.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Card className="glass-panel border-white/10 shadow-xl h-full flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Input Data</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <Tabs 
                value={inputType} 
                onValueChange={(v) => {
                  setInputType(v as AnalyzeRequestType);
                  setContent("");
                }} 
                className="w-full flex-1 flex flex-col"
              >
                <TabsList className="grid grid-cols-5 bg-black/50 border border-white/5 p-1 mb-6 rounded-lg">
                  <TabsTrigger value="message" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary"><FileText className="w-4 h-4 sm:mr-2" /><span className="hidden sm:inline">Message</span></TabsTrigger>
                  <TabsTrigger value="phone" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary"><Phone className="w-4 h-4 sm:mr-2" /><span className="hidden sm:inline">Phone</span></TabsTrigger>
                  <TabsTrigger value="upi" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary"><Hash className="w-4 h-4 sm:mr-2" /><span className="hidden sm:inline">UPI ID</span></TabsTrigger>
                  <TabsTrigger value="url" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary"><LinkIcon className="w-4 h-4 sm:mr-2" /><span className="hidden sm:inline">URL</span></TabsTrigger>
                  <TabsTrigger value="job" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary"><Briefcase className="w-4 h-4 sm:mr-2" /><span className="hidden sm:inline">Job</span></TabsTrigger>
                </TabsList>
                
                <div className="flex-1 flex flex-col">
                  <div className="relative flex-1 min-h-[200px]">
                    <Textarea 
                      placeholder={`Enter ${inputType} to analyze...`}
                      className="resize-none h-full min-h-[200px] bg-black/40 border-white/10 focus-visible:ring-primary font-mono text-sm p-4"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                    />
                    {analyzeMutation.isPending && (
                      <div className="scanner-overlay" />
                    )}
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <Button variant="ghost" size="sm" onClick={loadExample} className="text-xs text-muted-foreground hover:text-foreground">
                      Load Example
                    </Button>
                    <span className="text-xs text-muted-foreground">{content.length} chars</span>
                  </div>
                </div>
              </Tabs>
            </CardContent>
            <CardFooter className="pt-4 border-t border-white/5">
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]"
                size="lg"
                onClick={handleAnalyze}
                disabled={analyzeMutation.isPending || !content.trim()}
              >
                {analyzeMutation.isPending ? (
                  <><span className="animate-spin mr-2">⚙️</span> Analyzing...</>
                ) : (
                  <><Shield className="w-5 h-5 mr-2" /> Start Analysis</>
                )}
              </Button>
            </CardFooter>
          </Card>

          <div className="h-full">
            {analyzeMutation.data ? (
              <ResultCard result={analyzeMutation.data} />
            ) : (
              <Card className="glass-panel border-white/5 border-dashed h-full flex items-center justify-center min-h-[400px] opacity-50">
                <div className="text-center p-8">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  <h3 className="text-lg font-medium text-muted-foreground mb-2">Awaiting Input</h3>
                  <p className="text-sm text-muted-foreground/70 max-w-xs mx-auto">
                    Enter a suspicious message or link and hit analyze to see the AI breakdown here.
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Live Simulation Panel ---
function Simulation() {
  const [scenario, setScenario] = useState<SimulateRequestScenarioType>("upi_fraud");
  const simulateMutation = useSimulateScam();

  const handleSimulate = () => {
    simulateMutation.mutate({ data: { scenario_type: scenario } });
  };

  const renderHighlightedContent = (content: string, phrases: string[]) => {
    let result = content;
    // Sort phrases by length descending so longer phrases match first
    const sortedPhrases = [...phrases].sort((a, b) => b.length - a.length);
    
    // Very basic highlight implementation
    // In a real app we'd use a more robust regex to avoid HTML injection/partial matches
    let elementArray: React.ReactNode[] = [];
    let currentIndex = 0;

    // This is a simplified approach. A better approach would be tokenizing the string.
    return (
      <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed p-6 bg-black/60 rounded-xl border border-destructive/30 shadow-[inset_0_0_20px_rgba(239,68,68,0.05)] relative">
        <div className="absolute top-0 right-0 px-3 py-1 bg-destructive/20 text-destructive text-xs font-bold rounded-bl-lg border-b border-l border-destructive/30">
          INTERCEPTED
        </div>
        {content}
        {phrases.length > 0 && (
          <div className="mt-4 pt-4 border-t border-white/10">
            <span className="text-xs font-bold text-destructive uppercase tracking-wider mb-2 block">Red Flags Highlighted:</span>
            <ul className="space-y-1">
              {phrases.map((p, i) => (
                <li key={i} className="text-xs text-muted-foreground"><span className="highlight-suspicious px-1">{p}</span></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="simulation" className="py-20 relative z-10 bg-black/30 border-y border-white/5">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2 flex items-center">
              <Zap className="w-8 h-8 text-secondary mr-3 drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]" /> 
              Live Simulation Lab
            </h2>
            <p className="text-muted-foreground">See how our AI deconstructs real-world scams in real-time.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Select value={scenario} onValueChange={(v) => setScenario(v as SimulateRequestScenarioType)}>
              <SelectTrigger className="w-[200px] bg-black/50 border-white/10">
                <SelectValue placeholder="Select Scenario" />
              </SelectTrigger>
              <SelectContent className="bg-[#090810] border-white/10">
                <SelectItem value="upi_fraud">UPI Payment Fraud</SelectItem>
                <SelectItem value="fake_job">Fake Job Offer</SelectItem>
                <SelectItem value="phishing_url">Phishing URL</SelectItem>
                <SelectItem value="lottery">Lottery Scam</SelectItem>
                <SelectItem value="impersonation">Official Impersonation</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              onClick={handleSimulate} 
              disabled={simulateMutation.isPending}
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-[0_0_15px_rgba(167,139,250,0.4)]"
            >
              {simulateMutation.isPending ? "Simulating..." : "Trigger Attack"}
            </Button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {simulateMutation.data ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-muted-foreground tracking-wide uppercase text-sm flex items-center">
                  <ShieldAlert className="w-4 h-4 mr-2 text-destructive" /> Raw Payload
                </h3>
                {renderHighlightedContent(simulateMutation.data.scam_content, simulateMutation.data.highlighted_phrases)}
              </div>
              <div>
                <ResultCard result={simulateMutation.data.analysis} />
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-panel border-white/5 border-dashed rounded-xl p-16 text-center"
            >
              <AlertTriangle className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-muted-foreground mb-2">Simulation Standby</h3>
              <p className="text-muted-foreground/60">Select a scenario and trigger an attack to see how the system responds.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// --- Dashboard Panel ---
function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats({
    query: { queryKey: getGetDashboardStatsQueryKey() }
  });
  const { data: history, isLoading: historyLoading } = useGetAnalysisHistory(
    { limit: 10 },
    { query: { queryKey: getGetAnalysisHistoryQueryKey({ limit: 10 }) } }
  );
  const { data: recentFlags, isLoading: flagsLoading } = useGetRecentFlags(
    { limit: 5 },
    { query: { queryKey: getGetRecentFlagsQueryKey({ limit: 5 }) } }
  );

  return (
    <section id="dashboard" className="py-20 relative z-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl font-bold mb-8 flex items-center">
          <Activity className="w-8 h-8 text-primary mr-3" /> Intelligence Dashboard
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-panel border-white/10 bg-black/40">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Scans Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono text-primary">
                {statsLoading ? <Skeleton className="h-9 w-24 bg-white/10" /> : stats?.total_scans_today.toLocaleString()}
              </div>
            </CardContent>
          </Card>
          <Card className="glass-panel border-destructive/30 bg-destructive/5 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-16 h-16 bg-destructive/10 blur-xl" />
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-destructive">High Risk Detected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono text-destructive">
                {statsLoading ? <Skeleton className="h-9 w-16 bg-destructive/20" /> : stats?.high_risk_detected.toLocaleString()}
              </div>
            </CardContent>
          </Card>
          <Card className="glass-panel border-amber-500/30 bg-amber-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-amber-500">Medium Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono text-amber-500">
                {statsLoading ? <Skeleton className="h-9 w-16 bg-amber-500/20" /> : stats?.medium_risk_detected.toLocaleString()}
              </div>
            </CardContent>
          </Card>
          <Card className="glass-panel border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-emerald-500">Low Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-mono text-emerald-500">
                {statsLoading ? <Skeleton className="h-9 w-16 bg-emerald-500/20" /> : stats?.low_risk_detected.toLocaleString()}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 glass-panel border-white/10">
            <CardHeader>
              <CardTitle className="text-lg">Risk Detection Trend</CardTitle>
              <CardDescription>24-hour scan volume by risk severity</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              {statsLoading || !stats ? (
                <Skeleton className="w-full h-full bg-white/5" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.risk_trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorMedium" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-amber-500, #f59e0b)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="var(--color-amber-500, #f59e0b)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'rgba(9,8,16,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="high" stroke="hsl(var(--destructive))" fillOpacity={1} fill="url(#colorHigh)" />
                    <Area type="monotone" dataKey="medium" stroke="var(--color-amber-500, #f59e0b)" fillOpacity={1} fill="url(#colorMedium)" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          <Card className="glass-panel border-white/10 flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg">Recent High-Risk Flags</CardTitle>
              <CardDescription>Live feed of intercepted threats</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden">
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {flagsLoading ? (
                  Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-16 w-full bg-white/5 rounded-lg" />)
                ) : recentFlags && recentFlags.length > 0 ? (
                  recentFlags.map((flag) => (
                    <div key={flag.id} className="p-3 rounded-lg bg-black/40 border border-white/5 hover:border-destructive/30 transition-colors group">
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5 bg-white/5 border-white/10 uppercase">
                          {flag.input_type}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground flex items-center">
                          <Clock className="w-3 h-3 mr-1" /> {new Date(flag.analyzed_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>
                      <p className="text-sm font-mono truncate text-muted-foreground group-hover:text-foreground transition-colors">
                        {flag.content_preview}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">No recent flags.</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/80 py-8 relative z-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-4 md:mb-0 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
          <Shield className="w-4 h-4 text-primary" />
          <span className="font-bold text-sm tracking-tight">TRUSTLENS</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Built for hackathon demonstration. Data is simulated for educational purposes.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground relative overflow-hidden selection:bg-primary/30 selection:text-primary-foreground">
      <Particles />
      <Header />
      <main className="flex-1">
        <Hero />
        <Analyzer />
        <Simulation />
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
}
