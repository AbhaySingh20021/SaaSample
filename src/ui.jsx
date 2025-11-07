import React, { useEffect, useMemo, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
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
import { ResponsiveContainer, LineChart as RLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area, PieChart as RPieChart, Pie, Cell, BarChart, Bar, Legend } from "recharts"
import { Trophy, Ghost, Users, Cpu, Shield, Zap, Sparkles, Crown, Globe2, Bell, Settings, ChevronRight, ChevronLeft, Star, Rocket, Wallet, PieChart, BarChart3, HeartHandshake, Gift, Sun, Moon, LogOut, MessageSquare, Send, Smile, Hash, Bot, Smartphone, Database, Cloud, KeyRound, LineChart, MonitorSmartphone, ArrowRight, ShieldCheck, Activity, HelpCircle, Check, Circle, Square, Triangle, Grid, Milestone, Joystick, Infinity, Compass, Flame, Wand2, Map, Box, BadgeCheck, Boxes, Waves, CircuitBoard, BadgeDollarSign, FileCode, Layers, FolderGit2, Fingerprint, Crosshair, BrainCircuit, GitBranch, Timer } from "lucide-react"

export function brandPalette(){
  return [
    "#6EE7B7","#A5B4FC","#FDE68A","#FCA5A5","#93C5FD","#C4B5FD","#F9A8D4","#FBBF24","#60A5FA","#34D399"
  ]
}

export function brandGradients(){
  return [
    "from-emerald-400 via-emerald-200 to-indigo-200",
    "from-indigo-400 via-violet-300 to-fuchsia-200",
    "from-amber-300 via-rose-200 to-orange-200",
    "from-sky-400 via-blue-200 to-cyan-200",
  ]
}

export function useLocalStorage(key, initial){
  const [value, setValue] = useState(() => {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : initial
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

export function usePrefersDark(){
  const [isDark, setIsDark] = useState(() => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(() => {
    const m = window.matchMedia('(prefers-color-scheme: dark)')
    const h = (e) => setIsDark(e.matches)
    m.addEventListener('change', h)
    return () => m.removeEventListener('change', h)
  },[])
  return isDark
}

export function useStopwatch(active){
  const [t, setT] = useState(0)
  useEffect(() => {
    if(!active) return
    const id = setInterval(() => setT((x)=>x+1), 1000)
    return () => clearInterval(id)
  }, [active])
  return t
}

export function useAudio(map){
  const refs = useRef(Object.fromEntries(Object.keys(map).map(k => [k, new Audio(map[k])])))
  return Object.fromEntries(Object.keys(map).map(k => [k, () => { const a = refs.current[k]; a.currentTime = 0; a.play() }]))
}

export function formatTime(s){
  const m = Math.floor(s/60).toString().padStart(2,'0')
  const r = (s%60).toString().padStart(2,'0')
  return `${m}:${r}`
}

export function randomName(){
  const a = ["Aria","Nova","Kai","Mira","Zed","Rune","Ira","Sol","Nyx","Cai"]
  const b = ["Swift","Glint","Flux","Ray","Quill","Stone","Frost","Ash","Gale","Rune"]
  return `${a[Math.floor(Math.random()*a.length)]} ${b[Math.floor(Math.random()*b.length)]}`
}

export function sampleAvatars(){
  return [
    "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=200&auto=format&fit=crop"
  ]
}

export const glyphs = {
  I: { key: "I", connectors: [[1,0],[ -1,0 ]], rot: [0,90] },
  L: { key: "L", connectors: [[1,0],[0,1]], rot: [0,90,180,270] },
  T: { key: "T", connectors: [[1,0],[0,1],[-1,0]], rot: [0,90,180,270] },
  X: { key: "X", connectors: [[1,0],[0,1],[-1,0],[0,-1]], rot: [0] }
}

export function generateBoard(w,h){
  const cells = []
  for(let y=0;y<h;y++){
    const row = []
    for(let x=0;x<w;x++){
      row.push({ x, y, owner: null, glyph: null, rot: 0 })
    }
    cells.push(row)
  }
  return { w, h, cells }
}

export function nextPlayer(p){
  return p === "A" ? "B" : "A"
}

export function inside(board, x, y){
  return x>=0 && y>=0 && x<board.w && y<board.h
}

export function neighbor(x,y,dx,dy){
  return { x: x+dx, y: y+dy }
}

export function cellAt(board,x,y){
  if(!inside(board,x,y)) return null
  return board.cells[y][x]
}

export function orientedConnectors(glyph, rot){
  const rad = rot * Math.PI / 180
  const rotate = ([dx,dy]) => {
    const rdx = Math.round(Math.cos(rad)*dx - Math.sin(rad)*dy)
    const rdy = Math.round(Math.sin(rad)*dx + Math.cos(rad)*dy)
    return [rdx, rdy]
  }
  return glyph.connectors.map(rotate)
}

export function validateMove(board, x, y, g, p){
  if(!inside(board,x,y)) return { ok:false, reason: "Out of bounds" }
  const c = cellAt(board,x,y)
  if(c.owner) return { ok:false, reason: "Cell occupied" }
  if(!glyphs[g]) return { ok:false, reason: "Unknown glyph" }
  const rot = 0
  const con = orientedConnectors(glyphs[g], rot)
  for(const [dx,dy] of con){
    const nx = x+dx, ny = y+dy
    if(!inside(board,nx,ny)) return { ok:false, reason: "Connector leaving board" }
  }
  return { ok:true }
}

export function applyMove(board, x, y, g, p){
  const nb = { ...board, cells: board.cells.map(r => r.map(c => ({...c}))) }
  nb.cells[y][x] = { x, y, owner: p, glyph: g, rot: 0 }
  const captured = floodCapture(nb, p)
  for(const {x:cx,y:cy} of captured){
    nb.cells[cy][cx].owner = p
  }
  return nb
}

export function scoreBoard(board){
  let A=0,B=0
  for(let y=0;y<board.h;y++){
    for(let x=0;x<board.w;x++){
      const c = board.cells[y][x]
      if(c.owner === "A") A += 1
      if(c.owner === "B") B += 1
      if(c.owner && c.glyph === "T") { if(c.owner === "A") A+=1; else B+=1 }
      if(c.owner && c.glyph === "X") { if(c.owner === "A") A+=2; else B+=2 }
    }
  }
  return { A, B }
}

export function floodCapture(board, p){
  const visited = new Set()
  const caps = []
  for(let y=0;y<board.h;y++){
    for(let x=0;x<board.w;x++){
      const c = cellAt(board,x,y)
      if(c.owner && c.owner !== p) continue
      if(c.owner === p) continue
      const key = `${x},${y}`
      if(visited.has(key)) continue
      const q = [{x,y}]
      const region = []
      let touchesEdge = false
      while(q.length){
        const n = q.pop()
        const k = `${n.x},${n.y}`
        if(visited.has(k)) continue
        visited.add(k)
        region.push(n)
        if(n.x===0||n.y===0||n.x===board.w-1||n.y===board.h-1) touchesEdge = true
        const dirs = [[1,0],[-1,0],[0,1],[0,-1]]
        for(const [dx,dy] of dirs){
          const nx = n.x+dx, ny = n.y+dy
          if(!inside(board,nx,ny)) continue
          const cc = cellAt(board,nx,ny)
          if(cc.owner === p) continue
          const kk = `${nx},${ny}`
          if(!visited.has(kk)) q.push({x:nx,y:ny})
        }
      }
      if(!touchesEdge){
        for(const r of region) caps.push(r)
      }
    }
  }
  return caps
}

export function hintMove(board, p){
  for(let y=0;y<board.h;y++){
    for(let x=0;x<board.w;x++){
      if(!cellAt(board,x,y).owner){
        const g = ["X","T","L","I"][Math.floor(Math.random()*4)]
        const v = validateMove(board,x,y,g,p)
        if(v.ok) return { x, y, glyph: g }
      }
    }
  }
  return null
}

export function Kbd({ children }){
  return <span className="inline-flex items-center rounded border px-1.5 text-xs bg-muted/50">{children}</span>
}

export function Pill({ children }){
  return <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">{children}</span>
}

export function ColorCycleText({ children, className }){
  const [i, setI] = useState(0)
  const colors = brandPalette()
  useEffect(() => { const id = setInterval(()=> setI(x => (x+1)%colors.length), 1200); return ()=>clearInterval(id)},[])
  return <span className={className} style={{ color: colors[i] }}>{children}</span>
}

export function SparkleText({ children }){
  return <motion.span initial={{opacity:0}} animate={{opacity:1}} transition={{repeat: Infinity, duration: 2, repeatType:"reverse"}}>{children}</motion.span>
}

export function BadgeList({ items }){
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t,i)=>(<Badge key={i} variant="secondary">{t}</Badge>))}
    </div>
  )
}

export function GradientTitle({ children, className }){
  const g = brandGradients()[0]
  return <h1 className={`font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br ${g} ${className||''}`}>{children}</h1>
}

export function GlowButton({ text, icon:Icon, onClick }){
  return (
    <Button onClick={onClick} className="relative overflow-hidden">
      <span className="relative z-10 flex items-center gap-2">{Icon && <Icon className="h-4 w-4"/>}{text}</span>
      <motion.span aria-hidden className="absolute inset-0" initial={{opacity:0}} whileHover={{opacity:1}}>
        <span className="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/10 blur-xl"/>
      </motion.span>
    </Button>
  )
}

export function NoiseBG(){
  return <div className="pointer-events-none fixed inset-0 [background-image:radial-gradient(#00000008_1px,transparent_1px)] [background-size:12px_12px]"/>
}

export function GridBackdrop({ subtle }){
  return <div className={`absolute inset-0 -z-10 ${subtle?"opacity-20":"opacity-40"}`} style={{ backgroundImage: "linear-gradient(rgba(120,119,198,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(120,119,198,0.08) 1px, transparent 1px)", backgroundSize: "24px 24px" }}/>
}

export function FloatingShapes(){
  const shapes = Array.from({length:14}).map((_,i)=>({ id:i, x:Math.random()*100, y:Math.random()*100, s: 10+Math.random()*40, r: Math.random()*360 }))
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {shapes.map(s => (
        <motion.div key={s.id} className="absolute rounded-full bg-primary/10" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s }} animate={{ y: [0,-10,0], rotate:[s.r,s.r+10,s.r] }} transition={{ duration: 6+Math.random()*4, repeat: Infinity }} />
      ))}
    </div>
  )
}

export function SaaSHeader(){
  return (
    <div className="border-b bg-gradient-to-b from-background to-background/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AppLogo />
          <div>
            <div className="text-sm text-muted-foreground">A multiplayer strategy SaaS</div>
            <div className="font-semibold">Built for speed and delight</div>
          </div>
        </div>
        <TeamAvatars />
      </div>
    </div>
  )
}

export function AppLogo(){
  return (
    <div className="relative">
      <motion.div initial={{scale:0.9}} animate={{scale:1}} transition={{repeat: Infinity, duration: 2, repeatType: "reverse"}} className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-emerald-400 flex items-center justify-center text-white font-black">GG</motion.div>
    </div>
  )
}

export function SaaSFooter(){
  return (
    <footer className="border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <AppLogo />
          <p className="text-sm text-muted-foreground">GlyphGrid blends cerebral tactics with cozy UI. It is designed for weekend warriors and leaderboard climbers.</p>
        </div>
        <div>
          <div className="font-semibold mb-3">Product</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Changelog</li>
            <li>Docs</li>
            <li>API</li>
            <li>Status</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Company</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Legal</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Privacy</li>
            <li>Terms</li>
            <li>Refunds</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export function Pricing({ compact }){
  const plans = [
    { name: "Starter", price: 0, cta: "Play Free", perks: ["Unlimited casual matches","Public rooms","AI hints monthly","Community themes"], accent: "from-emerald-400 via-emerald-200 to-indigo-200" },
    { name: "Pro", price: 6, cta: "Go Pro", perks: ["Private rooms","Ranked ladder","Advanced analytics","Custom glyph sets"], accent: "from-indigo-400 via-violet-300 to-fuchsia-200" },
    { name: "Team", price: 18, cta: "For Teams", perks: ["Team tournaments","SAML SSO","Audit logs","Priority support"], accent: "from-amber-300 via-rose-200 to-orange-200" }
  ]
  return (
    <div className={`grid gap-6 ${compact?"md:grid-cols-3":"md:grid-cols-3"}`}>
      {plans.map((p,i)=>(
        <Card key={p.name} className="relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-20`} />
          <CardHeader>
            <CardTitle className="flex items-center gap-2">{p.name}{i===1 && <Badge>Popular</Badge>}</CardTitle>
            <CardDescription>Billed monthly</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{p.price===0?"Free":`$${p.price}`}</div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {p.perks.map((k)=> (<li key={k} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary"/>{k}</li>))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full">{p.cta}</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

export function DashboardCards({ room }){
  return (
    <div className="grid gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Crown className="h-4 w-4"/>Turn</CardTitle>
          <CardDescription>Active player</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <Badge variant="secondary">{room?.current === "A" ? "Player A" : "Player B"}</Badge>
          <Pill>{`Score A ${room?.scores?.A||0}`}</Pill>
          <Pill>{`Score B ${room?.scores?.B||0}`}</Pill>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Timer className="h-4 w-4"/>Timer</CardTitle>
          <CardDescription>30s per move</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={60} />
        </CardContent>
      </Card>
    </div>
  )
}

export function ActivityItem({ icon:Icon, title, desc }){
  return (
    <div className="flex items-start gap-3">
      <div className="h-9 w-9 rounded-md bg-muted flex items-center justify-center"><Icon className="h-4 w-4"/></div>
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-muted-foreground">{desc}</div>
      </div>
    </div>
  )
}

export function ActivityFeed(){
  const items = [
    { icon: Trophy, title: "You won a ranked match", desc: "+24 Elo vs Mira" },
    { icon: Gift, title: "Redeemed seasonal theme", desc: "Aurora Set" },
    { icon: Shield, title: "2FA enabled", desc: "Authenticator added" },
    { icon: Rocket, title: "Upgraded to Pro", desc: "Thanks!" },
  ]
  return (
    <div className="space-y-4">
      {items.map((it,i)=>(<ActivityItem key={i} icon={it.icon} title={it.title} desc={it.desc}/>))}
    </div>
  )
}

export function TeamAvatars(){
  const list = sampleAvatars()
  return (
    <div className="flex -space-x-3">
      {list.map((u,i)=>(<Avatar key={i} className="ring-2 ring-background"><AvatarImage src={u}/><AvatarFallback>U</AvatarFallback></Avatar>))}
    </div>
  )
}

export function Emblem(){
  return (
    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-400 flex items-center justify-center text-white font-extrabold">GG</div>
  )
}

export function MarqueeLogos(){
  const logos = ["Acme","Zeno","Orbital","Neon","Vanta","Aurora","Pulse","Nimbus","Volt","Plume"]
  return (
    <div className="mt-12 border-t border-b py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
          {logos.map((l,i)=>(<div key={i} className="text-muted-foreground text-sm whitespace-nowrap">{l}</div>))}
        </div>
      </div>
    </div>
  )
}

export function Onboarding(){
  const [name, setName] = useState("")
  const [rate, setRate] = useState([32])
  const [news, setNews] = useState(true)
  return (
    <div className="space-y-3">
      <Input placeholder="Display name" value={name} onChange={e=>setName(e.target.value)} />
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Turn speed</span>
        <Slider value={rate} onValueChange={setRate} max={60} step={1} className="w-40"/>
        <span className="text-sm">{rate[0]}s</span>
      </div>
      <div className="flex items-center gap-2">
        <Switch checked={news} onCheckedChange={setNews}/>
        <span className="text-sm text-muted-foreground">Product updates</span>
      </div>
      <Button className="w-full">Save</Button>
    </div>
  )
}

export function StatBlock({ icon:Icon, label, value, delta }){
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><Icon className="h-4 w-4"/>{label}</CardTitle>
        <Badge variant="outline">{delta}</Badge>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}

export function MarketChart({ data }){
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <RLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="t" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="games" strokeWidth={2} dot={false} />
        </RLineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function RevenueChart({ data }){
  const colors = brandPalette()
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <RPieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} label>
            {data.map((e, i) => (
              <Cell key={`c-${i}`} fill={colors[i%colors.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </RPieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function HealthGauge(){
  const v = 98
  return (
    <div className="space-y-2">
      <div className="text-sm text-muted-foreground">Uptime</div>
      <Progress value={v} />
      <div className="text-xs text-muted-foreground">{v}% last 90 days</div>
    </div>
  )
}

export function Particles(){
  const c = useRef(null)
  useEffect(() => {
    const el = document.createElement('div')
    el.className = 'pointer-events-none fixed inset-0 -z-10'
    document.body.appendChild(el)
    return () => el.remove()
  },[])
  return null
}

export function Ribbon(){
  return (
    <div className="fixed right-4 bottom-4 z-40">
      <Button className="gap-2"><Rocket className="h-4 w-4"/>Launch</Button>
    </div>
  )
}

export function CTA(){
  return (
    <div className="py-16 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 items-center gap-8">
        <div>
          <h2 className="text-3xl font-bold">Play smarter, not longer</h2>
          <p className="text-muted-foreground">Turn-based tactics with a pleasant rhythm. Learn quickly, master slowly.</p>
        </div>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" className="gap-2"><Gift className="h-4 w-4"/>Season Pass</Button>
          
        </div>
      </div>
    </div>
  )
}

export function GameBoard({ board, current, scores, onPlace, hint, disabled, demo }){
  const w = board?.w || 11
  const h = board?.h || 11
  const [glyph, setGlyph] = useState("I")
  const [hover, setHover] = useState(null)
  const cs = brandPalette()
  const cellSize = 36
  const P = {
    A: cs[0],
    B: cs[1]
  }
  const renderCell = (c) => {
    const bg = c.owner === "A" ? P.A : c.owner === "B" ? P.B : "transparent"
    const border = c.owner ? "border-primary/20" : "border-muted"
    return (
      <div key={`${c.x}-${c.y}`} className={`h-[${cellSize}px] w-[${cellSize}px] flex items-center justify-center border ${border} rounded-md relative`} onMouseEnter={()=>setHover(c)} onMouseLeave={()=>setHover(null)} onClick={()=> !disabled && onPlace && onPlace(c.x,c.y,glyph)}>
        <AnimatePresence>
          {c.owner && (
            <motion.div initial={{scale:0, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0, opacity:0}} className="absolute inset-0 rounded-md" style={{ backgroundColor: bg, opacity: 0.25 }} />
          )}
        </AnimatePresence>
        <div className="text-xs select-none">
          {c.glyph || (hint && hint.x===c.x && hint.y===c.y ? hint.glyph : "")}
        </div>
      </div>
    )
  }

  return (
    <div>
      {!demo && (
        <div className="mb-3 flex items-center gap-2">
          <Badge variant="outline">{current === "A" ? "Player A" : "Player B"}</Badge>
          <Badge variant="secondary">A {scores?.A||0}</Badge>
          <Badge variant="secondary">B {scores?.B||0}</Badge>
          <Separator orientation="vertical" className="h-6"/>
          <div className="flex items-center gap-2">
            {Object.keys(glyphs).map((k)=> (
              <Button key={k} variant={glyph===k?"default":"outline"} size="sm" onClick={()=>setGlyph(k)}>{k}</Button>
            ))}
          </div>
        </div>
      )}
      <div className="grid" style={{ gridTemplateColumns: `repeat(${w}, ${cellSize}px)` }}>
        {Array.from({ length: h }).map((_, y) => Array.from({ length: w }).map((__, x) => renderCell(board?.cells?.[y]?.[x] || { x, y }))).flat()}
      </div>
    </div>
  )
}

export function ChatPanel({ messages, onSend }){
  const [text, setText] = useState("")
  const ref = useRef(null)
  useEffect(()=>{ if(ref.current) ref.current.scrollTop = ref.current.scrollHeight },[messages])
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><MessageSquare className="h-4 w-4"/>Chat</CardTitle>
        <CardDescription>Be kind, stay strategic</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea ref={ref} className="h-56 pr-4">
          <div className="space-y-3">
            {messages.map((m)=> (
              <div key={m.id} className="text-sm"><span className="font-medium">{m.who}</span>: {m.text}</div>
            ))}
          </div>
        </ScrollArea>
        <div className="mt-3 flex items-center gap-2">
          <Input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Type message" onKeyDown={(e)=>{ if(e.key==='Enter'&&text.trim()) { onSend(text); setText("") } }} />
          <Button disabled={!text.trim()} onClick={()=>{ onSend(text); setText("") }} className="gap-2"><Send className="h-4 w-4"/>Send</Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function Lobby({ onCreate, onJoin }){
  const [code, setCode] = useState("")
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Users className="h-4 w-4"/>Lobby</CardTitle>
        <CardDescription>Create a room or join one</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="text-sm text-muted-foreground">Create</div>
          <Button className="gap-2" onClick={onCreate}><Rocket className="h-4 w-4"/>New Room</Button>
        </div>
        <div className="space-y-3">
          <div className="text-sm text-muted-foreground">Join</div>
          <div className="flex gap-2">
            <Input placeholder="Code" value={code} onChange={(e)=>setCode(e.target.value.toUpperCase())}/>
            <Button onClick={onJoin}>Join</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function FeatureGrid(){
  const feats = [
    { icon: Globe2, t: "Global Lobbies", d: "Hop into a room anywhere" },
    { icon: ShieldCheck, t: "Secure by Default", d: "End-to-end on private rooms" },
    { icon: Cpu, t: "AI Coach", d: "Suggestions that nudge, not spoil" },
    { icon: BarChart3, t: "Analytics", d: "Improve with match insights" },
    { icon: Layers, t: "Themes", d: "Seasonal palettes and glyphs" },
    { icon: FolderGit2, t: "Versioned Rules", d: "Reproducible tournaments" },
  ]
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {feats.map((f,i)=>(
        <Card key={i}>
          <CardHeader><CardTitle className="flex items-center gap-2"><f.icon className="h-4 w-4"/>{f.t}</CardTitle><CardDescription>{f.d}</CardDescription></CardHeader>
          <CardContent>
            <div className="h-24 rounded-lg bg-muted"/>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export function Roadmap(){
  const rows = [
    { q: "2025 Q4", items: ["Teams", "Spectator Mode", "Mobile App"] },
    { q: "2026 Q1", items: ["Tournaments", "Marketplace", "Workspaces"] },
  ]
  return (
    <Card>
      <CardHeader><CardTitle>Roadmap</CardTitle><CardDescription>Where we are going</CardDescription></CardHeader>
      <CardContent>
        <div className="space-y-4">
          {rows.map((r)=>(
            <div key={r.q}>
              <div className="text-sm font-semibold">{r.q}</div>
              <div className="flex flex-wrap gap-2 mt-2">
                {r.items.map((i)=>(<Badge key={i} variant="secondary">{i}</Badge>))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function FAQ(){
  const q = [
    { q: "How do I win?", a: "Reach 100 points or lead after 200 turns." },
    { q: "Can I play private?", a: "Yes, Pro unlocks private rooms." },
    { q: "Is there an AI?", a: "AI Coach offers optional hints." },
  ]
  return (
    <Card>
      <CardHeader><CardTitle>FAQ</CardTitle><CardDescription>Good to know</CardDescription></CardHeader>
      <CardContent className="space-y-4">
        {q.map((x,i)=>(
          <div key={i}>
            <div className="font-medium">{x.q}</div>
            <div className="text-sm text-muted-foreground">{x.a}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function Testimonials(){
  const t = [
    { n: "Aria", r: "I can't stop playing on the train." },
    { n: "Zed", r: "Chess vibes, fresh rules." },
    { n: "Mira", r: "Polished like a premium app." },
  ]
  return (
    <Card>
      <CardHeader><CardTitle>Testimonials</CardTitle><CardDescription>Players say nice things</CardDescription></CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-4">
          {t.map((x,i)=>(
            <Card key={i}>
              <CardHeader><CardTitle>{x.n}</CardTitle><CardDescription>{x.r}</CardDescription></CardHeader>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function FooterCta({ onOpenPricing }){
  return (
    <div className="mt-8 flex items-center justify-between">
      <div className="text-sm text-muted-foreground">Ready to play in style?</div>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={onOpenPricing}>Plans</Button>
        <Button>Play Now</Button>
      </div>
    </div>
  )
}

export function ToggleTheme(){
  const [d, setD] = useState(document.documentElement.classList.contains('dark'))
  useEffect(()=>{ document.documentElement.classList.toggle('dark', d) },[d])
  return <Button variant="outline" size="icon" onClick={()=>setD(!d)}>{d?<Sun className="h-4 w-4"/>:<Moon className="h-4 w-4"/>}</Button>
}

export function GridBadge({ children }){
  return <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Grid className="h-3 w-3"/>{children}</span>
}

export function MiniHowTo({ compact }){
  return (
    <div className={`rounded-xl border p-4 ${compact?"text-xs":"text-sm"}`}>
      <div className="font-semibold mb-2">How to play</div>
      <ol className="list-decimal pl-5 space-y-1">
        <li>Pick a glyph: I, L, T, X</li>
        <li>Place it on an empty cell</li>
        <li>Connect edges to form loops</li>
        <li>Enclose areas to capture points</li>
      </ol>
      <div className="mt-2 text-muted-foreground">First to 100 points wins</div>
    </div>
  )
}

export function Storefront(){
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><CircuitBoard className="h-4 w-4"/>Gameplay</CardTitle></CardHeader>
        <CardContent><div className="h-24 rounded-lg bg-muted"/></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/>Security</CardTitle></CardHeader>
        <CardContent><div className="h-24 rounded-lg bg-muted"/></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><LineChart className="h-4 w-4"/>Insights</CardTitle></CardHeader>
        <CardContent><div className="h-24 rounded-lg bg-muted"/></CardContent>
      </Card>
    </div>
  )
}

export function Revenue(){
  const data = [
    { name: 'Jan', uv: 400, pv: 240 },
    { name: 'Feb', uv: 300, pv: 139 },
    { name: 'Mar', uv: 200, pv: 980 },
    { name: 'Apr', uv: 278, pv: 390 },
  ]
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis dataKey="name" />
          <YAxis />
          <CartesianGrid strokeDasharray="3 3" />
          <Tooltip />
          <Area type="monotone" dataKey="uv" stroke="#8884d8" fillOpacity={1} fill="url(#a)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function Footer(){
  return (
    <div className="py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} GlyphGrid</div>
  )
}

export function FooterLite(){
  return (
    <div className="py-12 flex items-center justify-center">
      <Button variant="ghost" className="gap-2"><HeartHandshake className="h-4 w-4"/>Share Feedback</Button>
    </div>
  )
}

export function GradientTitle2({ children }){
  return <div className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-br from-emerald-400 via-emerald-200 to-indigo-200">{children}</div>
}

export function GridBackdropSoft(){
  return <div className="absolute inset-0 [mask-image:radial-gradient(circle_at_center,white,transparent_70%)] opacity-30" style={{ backgroundImage: "linear-gradient(rgba(120,119,198,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(120,119,198,0.08) 1px, transparent 1px)", backgroundSize: "24px 24px" }}/>
}

export function FooterCtaLite(){
  return (
    <div className="text-center py-8">
      <Button className="gap-2">Get Started<ArrowRight className="h-4 w-4"/></Button>
    </div>
  )
}

export function GridLines(){
  return (
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 [background-image:linear-gradient(rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.06)_1px,transparent_1px)] [background-size:24px_24px]"/>
    </div>
  )
}

export function FooterCtaBanner(){
  return (
    <div className="p-6 rounded-xl border bg-gradient-to-br from-background to-background/60">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold">Up for a rematch?</div>
          <div className="text-sm text-muted-foreground">Your last opponent is online</div>
        </div>
        <Button>Challenge</Button>
      </div>
    </div>
  )
}

export function GradientTitle3({ children }){
  return <div className="text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-indigo-500 via-violet-300 to-fuchsia-200">{children}</div>
}

export function FooterCta2(){
  return (
    <div className="py-16 border-t">
      <div className="max-w-3xl mx-auto text-center">
        <GradientTitle3>Ready to play?</GradientTitle3>
        <div className="mt-4 text-muted-foreground">Jump into a casual room or climb the ranked ladder.</div>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button variant="secondary">Casual</Button>
          <Button>Ranked</Button>
        </div>
      </div>
    </div>
  )
}

export function GridBackdropStrong(){
  return <div className="absolute inset-0 -z-10 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(120,119,198,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(120,119,198,0.12) 1px, transparent 1px)", backgroundSize: "24px 24px" }}/>
}

export function FooterCta3(){
  return (
    <div className="py-10">
      <div className="max-w-4xl mx-auto p-6 rounded-2xl border bg-card">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <div className="font-semibold">GlyphGrid Mobile</div>
            <div className="text-sm text-muted-foreground">Play on the go</div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <Button variant="secondary" className="gap-2"><Smartphone className="h-4 w-4"/>iOS</Button>
            <Button className="gap-2"><Smartphone className="h-4 w-4"/>Android</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function FooterCta4(){
  return (
    <div className="py-8 text-center text-xs text-muted-foreground">Made with delightful pixels</div>
  )
}

export function FooterCta5(){
  return (
    <div className="py-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4">
        <Card><CardHeader><CardTitle>Docs</CardTitle></CardHeader><CardContent><div className="h-20 bg-muted rounded"/></CardContent></Card>
        <Card><CardHeader><CardTitle>Changelog</CardTitle></CardHeader><CardContent><div className="h-20 bg-muted rounded"/></CardContent></Card>
        <Card><CardHeader><CardTitle>Status</CardTitle></CardHeader><CardContent><div className="h-20 bg-muted rounded"/></CardContent></Card>
      </div>
    </div>
  )
}

export function FooterCta6(){
  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto p-6 border rounded-xl">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold">Join the newsletter</div>
            <div className="text-sm text-muted-foreground">Updates, tips, tournaments</div>
          </div>
          <div className="flex gap-2">
            <Input placeholder="you@domain.com"/>
            <Button>Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function GradientTitle4({ children }){
  return <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-amber-300 via-rose-200 to-orange-200">{children}</div>
}

export function FooterCta7(){
  return (
    <div className="py-8">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 items-center">
        <div>
          <GradientTitle4>Learn the meta</GradientTitle4>
          <div className="text-sm text-muted-foreground">Weekly strategies and pro replays</div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="secondary">Watch</Button>
          <Button>Read</Button>
        </div>
      </div>
    </div>
  )
}

export function FooterCta8(){
  return (
    <div className="py-8 text-center">
      <Button className="gap-2"><BadgeDollarSign className="h-4 w-4"/>Upgrade</Button>
    </div>
  )
}

export function GradientTitle5({ children }){
  return <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-br from-sky-400 via-blue-200 to-cyan-200">{children}</div>
}

export function FooterCta9(){
  return (
    <div className="py-16 border-t">
      <div className="max-w-4xl mx-auto text-center">
        <GradientTitle5>Out-think beautifully</GradientTitle5>
        <div className="mt-4 text-muted-foreground">Less grind, more mind</div>
      </div>
    </div>
  )
}

export function FooterCta10(){
  return (
    <div className="py-12 text-center">
      <Button>Open Lobby</Button>
    </div>
  )
}

export function GradientTitle6({ children }){
  return <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-fuchsia-400 via-pink-200 to-rose-200">{children}</div>
}

export function FooterCta11(){
  return (
    <div className="py-8">
      <div className="max-w-5xl mx-auto p-6 border rounded-2xl">
        <div className="grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <GradientTitle6>Pro unlocks private rooms</GradientTitle6>
          </div>
          <div className="flex justify-end"><Button>Upgrade</Button></div>
        </div>
      </div>
    </div>
  )
}

export function FooterCta12(){
  return (
    <div className="py-6 text-center text-xs text-muted-foreground">Thank you for reading</div>
  )
}

export function GradientTitle7({ children }){ return <div className="text-5xl font-extrabold">{children}</div> }

export function GradientTitle8({ children }){ return <div className="text-3xl font-bold">{children}</div> }

export function GradientTitle9({ children }){ return <div className="text-2xl font-semibold">{children}</div> }

export function GradientTitle10({ children }){ return <div className="text-xl font-medium">{children}</div> }

export function FooterStack(){
  return (
    <div>
      <FooterCtaLite/>
      <FooterCtaBanner/>
      <FooterCta2/>
      <FooterCta3/>
      <FooterCta4/>
      <FooterCta5/>
      <FooterCta6/>
      <FooterCta7/>
      <FooterCta8/>
      <FooterCta9/>
      <FooterCta10/>
      <FooterCta11/>
      <FooterCta12/>
    </div>
  )
}
