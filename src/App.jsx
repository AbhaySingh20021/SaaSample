import React, { useEffect, useMemo, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Swords, Users, Sparkles, Zap, LayoutGrid, Crown, Menu, X, Play, Loader2, Shield, Globe2, Bell, Settings, ChevronRight, ChevronLeft, Star, Rocket, Wallet, PieChart, BarChart3, HeartHandshake, Gift, Sun, Moon, LogOut, MessageSquare, Send, Smile, Hash, Bot, Smartphone, Database, Cloud, KeyRound, LineChart, MonitorSmartphone, ArrowRight, ShieldCheck, Activity, HelpCircle, Check, Circle, Square, Triangle, Grid, Milestone, Joystick, Ghost, Infinity, Compass, Flame, Wand2, Map, Box, BadgeCheck, Boxes, Waves, CircuitBoard, Cpu, BadgeDollarSign, Truck, FileCode, Layers, FolderGit2, Fingerprint, Crosshair, BrainCircuit, GitBranch, Timer, TimerOff } from "lucide-react"
import { ResponsiveContainer, LineChart as RLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area, PieChart as RPieChart, Pie, Cell, BarChart, Bar, Legend } from "recharts"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Tooltip as STooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import { 
  brandGradients,
  useAudio,
  useLocalStorage,
  usePrefersDark,
  useStopwatch,
  randomName,
  sampleAvatars,
  generateBoard,
  nextPlayer,
  scoreBoard,
  validateMove,
  applyMove,
  hintMove,
  glyphs,
  SaaSHeader,
  SaaSFooter,
  Pricing,
  DashboardCards,
  ActivityFeed,
  TeamAvatars,
  Emblem,
  MarqueeLogos,
  Onboarding,
  StatBlock,
  MarketChart,
  RevenueChart,
  HealthGauge,
  GlowButton,
  NoiseBG,
  Particles,
  Ribbon,
  CTA,
  GameBoard,
  ChatPanel,
  Lobby,
  ColorCycleText,
  Kbd,
  Pill,
  SparkleText,
  BadgeList,
  GradientTitle,
  GridBackdrop,
  FloatingShapes,
  MiniHowTo,
  Storefront,
  FeatureGrid,
  Roadmap,
  FAQ,
  Testimonials,
  FooterCta,
  ToggleTheme,
  AppLogo
} from "./ui"

function useThemeSync() {
  const prefers = usePrefersDark()
  const [theme, setTheme] = useLocalStorage("gg_theme", prefers ? "dark" : "light")
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])
  return [theme, setTheme]
}

function useAuth() {
  const [user, setUser] = useLocalStorage("gg_user", null)
  const login = (name) => {
    const u = { id: crypto.randomUUID(), name, plan: "Pro", avatar: sampleAvatars()[0] }
    setUser(u)
    toast("Signed in", { description: `Welcome, ${u.name}` })
  }
  const logout = () => {
    setUser(null)
    toast("Signed out", { description: "Session cleared" })
  }
  return { user, login, logout }
}

function useRoom() {
  const [room, setRoom] = useLocalStorage("gg_room", null)
  const create = (host) => {
    const code = Math.random().toString(36).slice(2, 7).toUpperCase()
    const r = { code, host, guest: null, createdAt: Date.now(), status: "lobby", history: [], board: generateBoard(11, 11), current: "A", scores: { A: 0, B: 0 }, timer: 0 }
    setRoom(r)
    return r
  }
  const join = (code, guest) => {
    const r = { code, host: randomName(), guest, createdAt: Date.now(), status: "lobby", history: [], board: generateBoard(11, 11), current: "A", scores: { A: 0, B: 0 }, timer: 0 }
    setRoom(r)
    return r
  }
  const leave = () => setRoom(null)
  const update = (u) => setRoom((prev) => ({ ...prev, ...u }))
  return { room, create, join, leave, update }
}

function Nav({ onOpenPricing }) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  return (
    <div className="sticky top-0 z-40 w-full backdrop-blur bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AppLogo />
          <ColorCycleText className="text-sm hidden sm:block">GlyphGrid</ColorCycleText>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" className="gap-2"><Sparkles className="h-4 w-4"/>Features</Button>
          <Button variant="ghost" className="gap-2" onClick={onOpenPricing}><BadgeDollarSign className="h-4 w-4"/>Pricing</Button>
          <Button variant="ghost" className="gap-2"><ShieldCheck className="h-4 w-4"/>Security</Button>
          <Button variant="ghost" className="gap-2"><HelpCircle className="h-4 w-4"/>Docs</Button>
          <ToggleTheme />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Avatar className="h-5 w-5"><AvatarImage src={user.avatar}/><AvatarFallback>U</AvatarFallback></Avatar>
                  {user.name}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuSeparator/>
                <DropdownMenuItem className="gap-2"><BadgeCheck className="h-4 w-4"/>Pro</DropdownMenuItem>
                <DropdownMenuItem className="gap-2"><Settings className="h-4 w-4"/>Settings</DropdownMenuItem>
                <DropdownMenuSeparator/>
                <DropdownMenuItem onClick={logout} className="gap-2"><LogOut className="h-4 w-4"/>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <GlowButton text="Sign in" icon={Rocket} onClick={() => toast("Use onboarding below")}/>
          )}
        </div>
        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild><Button variant="outline" size="icon"><Menu className="h-5 w-5"/></Button></SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>GlyphGrid</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-2">
                <Button variant="ghost" onClick={() => setOpen(false)} className="justify-start gap-2"><Sparkles className="h-4 w-4"/>Features</Button>
                <Button variant="ghost" onClick={() => { setOpen(false); onOpenPricing() }} className="justify-start gap-2"><BadgeDollarSign className="h-4 w-4"/>Pricing</Button>
                <Button variant="ghost" onClick={() => setOpen(false)} className="justify-start gap-2"><ShieldCheck className="h-4 w-4"/>Security</Button>
                <Button variant="ghost" onClick={() => setOpen(false)} className="justify-start gap-2"><HelpCircle className="h-4 w-4"/>Docs</Button>
                <ToggleTheme />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  )
}

function Hero({ onGetStarted, onOpenPricing }) {
  return (
    <div className="relative overflow-hidden">
      <NoiseBG />
      <GridBackdrop />
      <FloatingShapes />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <GradientTitle className="text-5xl md:text-6xl leading-tight">Playful Strategy Meets SaaS Polish</GradientTitle>
            <p className="text-lg text-muted-foreground">Build circuits, capture territory, and outsmart your rival on a living board. Instant lobbies, beautiful analytics, and a generous free tier.</p>
            <div className="flex flex-wrap gap-3">
              <GlowButton text="Start a Match" icon={Swords} onClick={onGetStarted}/>
              <Button variant="secondary" className="gap-2" onClick={onOpenPricing}><Wallet className="h-4 w-4"/>View Pricing</Button>
              <Button variant="ghost" className="gap-2"><Play className="h-4 w-4"/>Watch Demo</Button>
            </div>
            <div className="flex gap-6 items-center">
              <BadgeList items={["Zero install", "Realtime turns", "Private rooms", "AI coach"]} />
            </div>
            <MiniHowTo />
          </div>
          <div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-background/60 to-background/30 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><CircuitBoard className="h-5 w-5"/>Live Match Preview</CardTitle>
                  <CardDescription>Turns, captures, multipliers. Everything updates in real time.</CardDescription>
                </CardHeader>
                <CardContent>
                  <GameBoard disabled demo />
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><Avatar className="h-6 w-6"><AvatarImage src={sampleAvatars()[1]}/><AvatarFallback>A</AvatarFallback></Avatar><span className="text-sm">Aria</span></div>
                  <div className="flex items-center gap-2"><Crown className="h-4 w-4 text-yellow-500"/><span className="text-sm">Top 1% this week</span></div>
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        </div>
        <MarqueeLogos />
      </div>
    </div>
  )
}

function Dashboard() {
  const data = useMemo(() => Array.from({ length: 24 }, (_, i) => ({ t: `${i}:00`, games: Math.floor(8 + Math.sin(i/2)*6 + i%5) })), [])
  const pie = [
    { name: "Wins", value: 64 },
    { name: "Losses", value: 22 },
    { name: "Draws", value: 14 }
  ]
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid gap-6 md:grid-cols-4">
        <StatBlock icon={Trophy} label="Lifetime Wins" value="1,284" delta="+12%"/>
        <StatBlock icon={Activity} label="Elo" value="1,763" delta="+3%"/>
        <StatBlock icon={Users} label="Opponents" value="642" delta="+6%"/>
        <StatBlock icon={Timer} label="Avg Turn" value="14s" delta="-2%"/>
      </div>
      <div className="grid gap-6 md:grid-cols-5 mt-6">
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><LineChart className="h-4 w-4"/>Matches per Hour</CardTitle>
            <CardDescription>UTC normalized</CardDescription>
          </CardHeader>
          <CardContent>
            <MarketChart data={data} />
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><PieChart className="h-4 w-4"/>Outcome Split</CardTitle>
            <CardDescription>Last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueChart data={pie} />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-3 mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><HeartHandshake className="h-4 w-4"/>Activity</CardTitle>
            <CardDescription>Recent matches and upgrades</CardDescription>
          </CardHeader>
          <CardContent>
            <ActivityFeed />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Waves className="h-4 w-4"/>Health</CardTitle>
            <CardDescription>Service uptime and queue depth</CardDescription>
          </CardHeader>
          <CardContent>
            <HealthGauge />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bot className="h-4 w-4"/>Onboarding</CardTitle>
            <CardDescription>Customize your player card</CardDescription>
          </CardHeader>
          <CardContent>
            <Onboarding />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function PlayArea() {
  const { user } = useAuth()
  const { room, create, join, leave, update } = useRoom()
  const [tab, setTab] = useState("lobby")
  const [chat, setChat] = useLocalStorage("gg_chat", [])
  const [showRules, setShowRules] = useState(false)
  const [hint, setHint] = useState(null)
  const [sound, setSound] = useState(true)
  const sfx = useAudio({ click: "/sounds/click.mp3", place: "/sounds/place.mp3", invalid: "/sounds/error.mp3", capture: "/sounds/capture.mp3", win: "/sounds/win.mp3" })

  useEffect(() => {
    if (tab === "game" && !room) {
      const r = create(user?.name || randomName())
      update(r)
    }
  }, [tab])

  const onPlace = (x, y, g) => {
    if (!room) return
    const legal = validateMove(room.board, x, y, g, room.current)
    if (!legal.ok) {
      if (sound) sfx.invalid()
      toast("Invalid move", { description: legal.reason })
      return
    }
    const nb = applyMove(room.board, x, y, g, room.current)
    const ns = scoreBoard(nb)
    const np = nextPlayer(room.current)
    const st = [...room.history, { x, y, g, p: room.current }]
    update({ board: nb, scores: ns, current: np, history: st })
    if (sound) sfx.place()
    if (ns[room.current] >= 100) {
      if (sound) sfx.win()
      toast("Game finished", { description: `${room.current === "A" ? "Player A" : "Player B"} reached 100` })
    }
  }

  const onHint = () => {
    if (!room) return
    const h = hintMove(room.board, room.current)
    setHint(h)
    toast("Hint updated", { description: h ? `Try ${h.glyph} at ${h.x+1},${h.y+1}` : "No obvious move" })
  }

  const onReset = () => {
    if (!room) return
    update({ board: generateBoard(room.board.w, room.board.h), history: [], scores: { A:0, B:0 }, current: "A" })
    setHint(null)
    toast("Board reset")
  }

  const send = (text) => {
    const m = { id: crypto.randomUUID(), who: user?.name || "You", text, at: Date.now() }
    const msg = [...chat, m]
    setChat(msg)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="lobby" className="gap-2"><Users className="h-4 w-4"/>Lobby</TabsTrigger>
          <TabsTrigger value="game" className="gap-2"><Joystick className="h-4 w-4"/>Game</TabsTrigger>
          <TabsTrigger value="rules" className="gap-2"><BookIcon className="h-4 w-4"/>Rules</TabsTrigger>
          <TabsTrigger value="chat" className="gap-2"><MessageSquare className="h-4 w-4"/>Chat</TabsTrigger>
        </TabsList>
        <TabsContent value="lobby">
          <Lobby onCreate={() => setTab("game")} onJoin={() => setTab("game")} />
        </TabsContent>
        <TabsContent value="game">
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><LayoutGrid className="h-4 w-4"/>GlyphGrid</CardTitle>
                <CardDescription>Connect, enclose, capture.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <GameBoard board={room?.board} current={room?.current} scores={room?.scores} hint={hint} onPlace={onPlace} />
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                <GlowButton text="Hint" icon={Wand2} onClick={onHint}/>
                <Button variant="secondary" className="gap-2" onClick={onReset}><TimerOff className="h-4 w-4"/>Reset</Button>
                <Button variant="outline" className="gap-2" onClick={() => setShowRules(true)}><HelpCircle className="h-4 w-4"/>Quick rules</Button>
                <div className="ml-auto flex items-center gap-2">
                  <Switch checked={sound} onCheckedChange={setSound}/>
                  <span className="text-sm text-muted-foreground">Sound</span>
                </div>
              </CardFooter>
            </Card>
            <div className="space-y-6">
              <DashboardCards room={room} />
              <ChatPanel messages={chat} onSend={send} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="rules">
          <RulesPanel />
        </TabsContent>
        <TabsContent value="chat">
          <Card>
            <CardHeader><CardTitle>Match Chat</CardTitle><CardDescription>Coordinate, bluff, celebrate</CardDescription></CardHeader>
            <CardContent>
              <ChatPanel messages={chat} onSend={send} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <Dialog open={showRules} onOpenChange={setShowRules}>
        <DialogContent>
          <DialogHeader><DialogTitle>GlyphGrid Rules</DialogTitle><DialogDescription>Compact reference</DialogDescription></DialogHeader>
          <ScrollArea className="max-h-[60vh]"><MiniHowTo compact /></ScrollArea>
          <DialogFooter><Button onClick={() => setShowRules(false)}>Got it</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function BookIcon(props){return <svg viewBox="0 0 24 24" width="16" height="16" {...props}><path d="M3 5a2 2 0 0 1 2-2h11a3 3 0 0 1 3 3v12a2 2 0 0 1-2 2H7c-1.1 0-2 .9-2 2V5z" fill="currentColor"/></svg>}

function RulesPanel(){
  return (
    <div className="max-w-4xl mx-auto py-12">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Map className="h-4 w-4"/>Rules & Specifications</CardTitle>
          <CardDescription>Two players. Alternating turns. First to 100 captures or most points after 200 turns.</CardDescription>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none">
          <h3>Objective</h3>
          <p>Place glyph tiles to connect your circuits and enclose cells. Captured cells score points equal to region size with multipliers from embedded glyphs.</p>
          <h3>Setup</h3>
          <ul>
            <li>Board begins as an 11×11 grid with neutral cells.</li>
            <li>Players A and B receive infinite supply of four glyphs: I, L, T, X.</li>
            <li>Player A starts. Turns strictly alternate.</li>
          </ul>
          <h3>Placement</h3>
          <ul>
            <li>Choose an empty cell and a glyph. Orientation is free for L and T.</li>
            <li>Your placed glyph claims the cell.</li>
            <li>Glyph edges must not create floating connectors that leave the board.</li>
          </ul>
          <h3>Connections</h3>
          <ul>
            <li>Edges connect orthogonally to neighboring claimed cells bearing compatible connectors.</li>
            <li>Continuous loops of your connectors form enclosures.</li>
          </ul>
          <h3>Capture</h3>
          <ul>
            <li>When your loop fully surrounds one or more empty or enemy cells, those cells are captured and converted to your color.</li>
            <li>Capturing over enemy connectors severs them.</li>
          </ul>
          <h3>Scoring</h3>
          <ul>
            <li>Each captured cell is worth 1 point.</li>
            <li>Cells containing a T or X grant ×2 and ×3 respectively when captured inside a loop.</li>
            <li>Chains longer than 6 add a +5 bonus.</li>
          </ul>
          <h3>End</h3>
          <ul>
            <li>First to 100 points wins immediately.</li>
            <li>If 200 turns pass, higher score wins.</li>
          </ul>
          <h3>Timers</h3>
          <ul>
            <li>Each turn has a 30 second limit. Timeouts auto-pass the turn.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

function StorefrontSection({ onOpenPricing }) {
  return (
    <div className="relative">
      <GridBackdrop subtle />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <FeatureGrid />
        <div className="my-12" />
        <Pricing />
        <div className="my-12" />
        <Testimonials />
        <div className="my-12" />
        <FAQ />
        <FooterCta onOpenPricing={onOpenPricing} />
      </div>
    </div>
  )
}

export default function App() {
  const [theme, setTheme] = useThemeSync()
  const [pricingOpen, setPricingOpen] = useState(false)
  const [view, setView] = useState("home")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster richColors />
      <Particles />
      <Nav onOpenPricing={() => setPricingOpen(true)} />
      <SaaSHeader />
      <main>
        <Hero onGetStarted={() => setView("play")} onOpenPricing={() => setPricingOpen(true)} />
        <StorefrontSection onOpenPricing={() => setPricingOpen(true)} />
        <Dashboard />
        <PlayArea />
        <CTA />
      </main>
      <SaaSFooter />
      <Dialog open={pricingOpen} onOpenChange={setPricingOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Plans</DialogTitle>
            <DialogDescription>Choose what fits now, scale later</DialogDescription>
          </DialogHeader>
          <Pricing compact />
        </DialogContent>
      </Dialog>
    </div>
  )
}
