import { useState } from "react";
import { Settings, Eye, EyeOff, Shield, Power, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ShariahBanner } from "@/components/ShariahBanner";
import { MetricCard } from "@/components/MetricCard";
import { useToast } from "@/hooks/use-toast";

export default function BotSettings() {
  const { toast } = useToast();
  const [showApiKey, setShowApiKey] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [botEnabled, setBotEnabled] = useState(false);
  const [exchange, setExchange] = useState("binance");
  const [apiKey, setApiKey] = useState("");
  const [secretKey, setSecretKey] = useState("");

  const handleSave = () => {
    if (!apiKey || !secretKey) {
      toast({ title: "Missing fields", description: "Please fill in all API credentials", variant: "destructive" });
      return;
    }
    toast({ title: "Settings saved", description: "API keys stored securely (demo mode — connect Lovable Cloud for persistence)" });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wide">Bot Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure exchange credentials and live bot</p>
      </div>

      <ShariahBanner />

      {/* Exchange Credentials */}
      <div className="trading-panel p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-medium">Exchange API Credentials</h3>
        </div>

        <div>
          <Label className="text-xs text-muted-foreground">Exchange</Label>
          <select
            value={exchange}
            onChange={e => setExchange(e.target.value)}
            className="mt-1 w-full rounded-md bg-background border border-input px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="binance">Binance</option>
            <option value="kucoin">KuCoin</option>
            <option value="bybit">Bybit</option>
            <option value="okx">OKX</option>
          </select>
        </div>

        <div>
          <Label className="text-xs text-muted-foreground">API Key</Label>
          <div className="relative mt-1">
            <Input
              type={showApiKey ? "text" : "password"}
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              placeholder="Enter API key..."
              className="font-mono bg-background pr-10"
            />
            <button
              onClick={() => setShowApiKey(!showApiKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <Label className="text-xs text-muted-foreground">Secret Key</Label>
          <div className="relative mt-1">
            <Input
              type={showSecret ? "text" : "password"}
              value={secretKey}
              onChange={e => setSecretKey(e.target.value)}
              placeholder="Enter secret key..."
              className="font-mono bg-background pr-10"
            />
            <button
              onClick={() => setShowSecret(!showSecret)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <Button onClick={handleSave} className="gap-2">
          <Settings className="h-4 w-4" />
          Save Credentials
        </Button>
      </div>

      {/* Live Bot */}
      <div className="trading-panel p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Power className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-medium">Live Bot Control</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{botEnabled ? 'Enabled' : 'Disabled'}</span>
            <Switch checked={botEnabled} onCheckedChange={setBotEnabled} />
          </div>
        </div>

        {botEnabled && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-warning text-xs">
              <AlertTriangle className="h-4 w-4" />
              <span>Paper Trading Mode — No real trades will be executed</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <MetricCard title="Mode" value="Paper" variant="warning" />
              <MetricCard title="Paper Balance" value="1,000 USDT" variant="info" />
              <MetricCard title="Status" value={botEnabled ? "Running" : "Stopped"} variant={botEnabled ? "profit" : "loss"} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
