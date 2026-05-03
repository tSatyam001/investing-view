import { ArrowLeft, Calculator, TrendingUp, Wallet, PiggyBank } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Calculators = () => {
  const navigate = useNavigate();

  // CAGR Calculator State
  const [cagrInitial, setCagrInitial] = useState<string>("100000");
  const [cagrFinal, setCagrFinal] = useState<string>("200000");
  const [cagrYears, setCagrYears] = useState<string>("5");

  // SIP Calculator State
  const [sipAmount, setSipAmount] = useState<string>("10000");
  const [sipRate, setSipRate] = useState<string>("12");
  const [sipYears, setSipYears] = useState<string>("10");

  // ROI Calculator State
  const [roiInvestment, setRoiInvestment] = useState<string>("100000");
  const [roiReturns, setRoiReturns] = useState<string>("150000");

  // CAGR Calculation
  const calculateCAGR = () => {
    const initial = parseFloat(cagrInitial) || 0;
    const final = parseFloat(cagrFinal) || 0;
    const years = parseFloat(cagrYears) || 1;
    if (initial <= 0 || final <= 0 || years <= 0) return 0;
    return ((Math.pow(final / initial, 1 / years) - 1) * 100).toFixed(2);
  };

  // SIP Calculation
  const calculateSIP = () => {
    const P = parseFloat(sipAmount) || 0;
    const r = (parseFloat(sipRate) || 0) / 100 / 12;
    const n = (parseFloat(sipYears) || 0) * 12;
    if (P <= 0 || r <= 0 || n <= 0) return { futureValue: 0, invested: 0, gains: 0 };
    
    const futureValue = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = P * n;
    const gains = futureValue - invested;
    
    return {
      futureValue: Math.round(futureValue),
      invested: Math.round(invested),
      gains: Math.round(gains),
    };
  };

  // ROI Calculation
  const calculateROI = () => {
    const investment = parseFloat(roiInvestment) || 0;
    const returns = parseFloat(roiReturns) || 0;
    if (investment <= 0) return { roi: 0, profit: 0 };
    
    const profit = returns - investment;
    const roi = ((profit / investment) * 100).toFixed(2);
    
    return { roi, profit };
  };

  const sipResults = calculateSIP();
  const roiResults = calculateROI();

  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            className="hover:bg-primary/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Calculator className="h-6 w-6 text-primary" />
            <h1 className="font-display text-2xl text-foreground">Financial Calculators</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <Tabs defaultValue="cagr" className="w-full">
          <TabsList className="mb-6 bg-card border border-border/50 w-full grid grid-cols-3">
            <TabsTrigger value="cagr" className="data-[state=active]:bg-primary/20">
              <TrendingUp className="h-4 w-4 mr-2" /> CAGR
            </TabsTrigger>
            <TabsTrigger value="sip" className="data-[state=active]:bg-primary/20">
              <PiggyBank className="h-4 w-4 mr-2" /> SIP
            </TabsTrigger>
            <TabsTrigger value="roi" className="data-[state=active]:bg-primary/20">
              <Wallet className="h-4 w-4 mr-2" /> ROI
            </TabsTrigger>
          </TabsList>

          {/* CAGR Calculator */}
          <TabsContent value="cagr">
            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="font-display text-xl">CAGR Calculator</CardTitle>
                <CardDescription>Calculate Compound Annual Growth Rate of your investments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="cagr-initial">Initial Value (₹)</Label>
                    <Input
                      id="cagr-initial"
                      type="number"
                      value={cagrInitial}
                      onChange={(e) => setCagrInitial(e.target.value)}
                      className="bg-background border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cagr-final">Final Value (₹)</Label>
                    <Input
                      id="cagr-final"
                      type="number"
                      value={cagrFinal}
                      onChange={(e) => setCagrFinal(e.target.value)}
                      className="bg-background border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cagr-years">Duration (Years)</Label>
                    <Input
                      id="cagr-years"
                      type="number"
                      value={cagrYears}
                      onChange={(e) => setCagrYears(e.target.value)}
                      className="bg-background border-border/50"
                    />
                  </div>
                </div>

                <div className="p-6 bg-primary/10 rounded-xl border border-primary/30 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Your CAGR is</p>
                  <p className="text-5xl font-display text-primary">{calculateCAGR()}%</p>
                  <p className="text-sm text-muted-foreground mt-2">per annum</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* SIP Calculator */}
          <TabsContent value="sip">
            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="font-display text-xl">SIP Calculator</CardTitle>
                <CardDescription>Calculate returns on your Systematic Investment Plan</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="sip-amount">Monthly Investment (₹)</Label>
                    <Input
                      id="sip-amount"
                      type="number"
                      value={sipAmount}
                      onChange={(e) => setSipAmount(e.target.value)}
                      className="bg-background border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sip-rate">Expected Return (%)</Label>
                    <Input
                      id="sip-rate"
                      type="number"
                      value={sipRate}
                      onChange={(e) => setSipRate(e.target.value)}
                      className="bg-background border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sip-years">Time Period (Years)</Label>
                    <Input
                      id="sip-years"
                      type="number"
                      value={sipYears}
                      onChange={(e) => setSipYears(e.target.value)}
                      className="bg-background border-border/50"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="p-4 bg-muted/30 rounded-xl border border-border/50 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Invested Amount</p>
                    <p className="text-2xl font-display text-foreground">{formatCurrency(sipResults.invested)}</p>
                  </div>
                  <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/30 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Estimated Gains</p>
                    <p className="text-2xl font-display text-green-400">{formatCurrency(sipResults.gains)}</p>
                  </div>
                  <div className="p-4 bg-primary/10 rounded-xl border border-primary/30 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Total Value</p>
                    <p className="text-2xl font-display text-primary">{formatCurrency(sipResults.futureValue)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ROI Calculator */}
          <TabsContent value="roi">
            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="font-display text-xl">ROI Calculator</CardTitle>
                <CardDescription>Calculate Return on Investment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="roi-investment">Investment Amount (₹)</Label>
                    <Input
                      id="roi-investment"
                      type="number"
                      value={roiInvestment}
                      onChange={(e) => setRoiInvestment(e.target.value)}
                      className="bg-background border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="roi-returns">Total Returns (₹)</Label>
                    <Input
                      id="roi-returns"
                      type="number"
                      value={roiReturns}
                      onChange={(e) => setRoiReturns(e.target.value)}
                      className="bg-background border-border/50"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-6 bg-primary/10 rounded-xl border border-primary/30 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Return on Investment</p>
                    <p className="text-5xl font-display text-primary">{roiResults.roi}%</p>
                  </div>
                  <div className={`p-6 rounded-xl border text-center ${Number(roiResults.profit) >= 0 ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                    <p className="text-sm text-muted-foreground mb-2">{Number(roiResults.profit) >= 0 ? 'Profit' : 'Loss'}</p>
                    <p className={`text-5xl font-display ${Number(roiResults.profit) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {formatCurrency(Math.abs(roiResults.profit))}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Calculators;
