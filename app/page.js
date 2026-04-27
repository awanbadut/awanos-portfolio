'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [projects, setProjects] = useState([])
  const [skills, setSkills]     = useState([])
  const [profile, setProfile]   = useState(null)
  const [booted, setBooted]     = useState(false)

  useEffect(() => {
    fetch('/api/projects').then(r=>r.json()).then(d=>setProjects(Array.isArray(d)?d:[]))
    fetch('/api/skills').then(r=>r.json()).then(d=>setSkills(Array.isArray(d)?d:[]))
    fetch('/api/profile').then(r=>r.json()).then(setProfile)
  }, [])

  useEffect(() => {
    if (!booted) { startBoot(); setBooted(true) }
  }, [])

  useEffect(() => {
    window.__awanProjects = projects
    window.__awanSkills   = skills
    window.__awanProfile  = profile
  }, [projects, skills, profile])

  return (
    <>
      <style>{CSS}</style>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,700;1,400&family=Space+Grotesk:wght@400;600;700&display=swap" rel="stylesheet"/>

      {/* BOOT */}
      <div id="boot">
        <div className="boot-logo">AwanOS</div>
        <div className="boot-sub">PERSONAL DEVOPS PORTFOLIO SYSTEM v1.0</div>
        <div className="boot-bar-bg"><div className="boot-bar-fill" id="bbar"></div></div>
        <div className="boot-msg" id="bmsg"></div>
        <div className="boot-log" id="blog"></div>
      </div>

      {/* DESKTOP */}
      <div id="desktop">
        <div className="sys-info">
          <div className="os-name">AwanOS v1.0</div>
          <div className="os-sub">kernel 6.8.0-awanos</div>
        </div>
        <div className="desktop-icons">
          {[
            {id:'about',    icon:ICO.user,       label:'About Me'},
            {id:'projects', icon:ICO.folder,    label:'Projects'},
            {id:'skills',   icon:ICO.zap,        label:'Skills'},
            {id:'cv',       icon:ICO.filetext,   label:'CV'},
            {id:'terminal', icon:ICO.terminal,   label:'Terminal'},
            {id:'monitor',  icon:ICO.activity,   label:'System Monitor'},
            {id:'files',    icon:ICO.folderopen, label:'File Manager'},
            {id:'notes',    icon:ICO.fileedit,   label:'Notepad'},
          ].map(({id,icon,label})=>(
            <div key={id} className="dicon" onDoubleClick={()=>window.openWin?.(id)}>
              <span className="dicon-icon" dangerouslySetInnerHTML={{__html:icon}}/>
              <span className="dicon-label">{label}</span>
            </div>
          ))}
        </div>
        <div id="ctx-menu" className="ctx-menu" style={{display:'none'}}>
          <div className="ctx-item" onClick={()=>window.openWin?.('terminal')} dangerouslySetInnerHTML={{__html:ICO.termsmall+' Open Terminal'}}></div>
          <div className="ctx-item" onClick={()=>window.openWin?.('files')} dangerouslySetInnerHTML={{__html:ICO.foldsmall+' Open File Manager'}}></div>
          <div className="ctx-sep"></div>
          <div className="ctx-item" onClick={()=>window.ctxRefresh?.()} dangerouslySetInnerHTML={{__html:ICO.refresh+' Refresh Desktop'}}></div>
          <div className="ctx-item" onClick={()=>window.ctxTheme?.()} dangerouslySetInnerHTML={{__html:ICO.palette+' Toggle Theme'}}></div>
          <div className="ctx-sep"></div>
          <div className="ctx-item" style={{color:'#ff5f57'}} onClick={()=>window.ctxShutdown?.()} dangerouslySetInnerHTML={{__html:ICO.power+' Shut Down'}}></div>
        </div>
      </div>

      {/* TASKBAR */}
      <div id="taskbar">
        <div className="tb-start" onClick={()=>window.openWin?.('terminal')}>
          <span className="tb-start-icon" dangerouslySetInnerHTML={{__html:ICO.zapsmall}}/>
        </div>
        <div className="tb-divider"></div>
        <div id="taskbar-apps"></div>
        <div className="tb-spacer"></div>
        <div id="tb-notif" className="tb-notif"></div>
        <div className="tb-tray">
          <div className="tb-tray-icon" title="Network: Connected" dangerouslySetInnerHTML={{__html:ICO.wifi}}></div>
          <div className="tb-tray-icon" title="Sound" dangerouslySetInnerHTML={{__html:ICO.volume2}}></div>
          <div className="tb-tray-icon" id="tb-battery" title="Battery" dangerouslySetInnerHTML={{__html:ICO.battery}}></div>
        </div>
        <div className="tb-datetime">
          <div className="tb-clock" id="clock">00:00</div>
          <div className="tb-date"  id="tdate">Mon Jan 1</div>
        </div>
      </div>

      {/* NOTIFICATION AREA */}
      <div id="notif-area"></div>
    </>
  )
}

/* ─────────────────────────────────────────────
   BOOT
───────────────────────────────────────────── */

/* ─── LUCIDE SVG ICONS ───────────────────────────────────────────────── */
const ICO = {
  user: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  folder: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  zap: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  filetext: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  terminal: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  activity: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  folderopen: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4l2 2h4a2 2 0 0 1 2 2v1"/><path d="M5 19h14a2 2 0 0 0 2-2l-1-5a2 2 0 0 0-2-2H4"/></svg>`,
  fileedit: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  wifi: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  volume2: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
  battery: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/></svg>`,
  battlow: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#febc2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/></svg>`,
  battalert: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5f57" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/><line x1="10" y1="10" x2="10" y2="14"/></svg>`,
  refresh: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  palette: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  power: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>`,
  termsmall: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  foldsmall: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  zapsmall: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  rocket: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  wrench: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  box: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
  settings: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  cloud: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
  download: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  mappin: `<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#ff5f57" stroke="#ff5f57" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  menu: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  linuxterm: `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><polyline points="8 14 10 12 8 10"/><line x1="12" y1="14" x2="16" y2="14"/></svg>`,
}

function startBoot() {
  const LOGS = [
    '[    0.000000] Linux version 6.8.0-awanos (aldo@awanos)',
    '[    0.001234] BIOS-e820: [mem 0x0000000000000000-0x000000000009efff] usable',
    '[    0.012345] ACPI: RSDP 0x00000000000F05B0 000024 (v02 BOCHS)',
    '[    0.023456] PCI: Using configuration type 1 for base access',
    '[    0.034567] clocksource: tsc-early: mask: 0xffffffffffffffff',
    '[    0.045678] Loaded kernel: /boot/vmlinuz-6.8.0-awanos',
    '[    0.056789] Mounting /proc filesystem...',
    '[    0.067890] Mounting /sys filesystem...',
    '[    0.078901] Starting udev...',
    '[    0.089012] systemd[1]: awanos-portfolio.service → started',
    '[    0.100123] NetworkManager: connected (awanos.dev)',
    '[    0.111234] docker[1]: All containers healthy',
    '[    0.122345] Starting window manager: awanos-wm v1.0',
    '[    0.133456] AwanOS desktop environment loaded',
  ]
  const MSGS = ['Initializing kernel...','Loading modules...','Mounting filesystems...','Starting services...','Loading desktop...']
  let step=0, logIdx=0
  const blog = document.getElementById('blog')
  const bar  = document.getElementById('bbar')
  const msg  = document.getElementById('bmsg')
  if (!blog||!bar||!msg) return

  const logIv = setInterval(()=>{
    if (logIdx>=LOGS.length){clearInterval(logIv);return}
    const d=document.createElement('div'); d.className='boot-log-line'; d.textContent=LOGS[logIdx++]
    blog.appendChild(d); blog.scrollTop=blog.scrollHeight
  },90)

  const iv = setInterval(()=>{
    if (!bar||!msg){clearInterval(iv);return}
    if (step<MSGS.length){
      bar.style.width=((step+1)/MSGS.length*100)+'%'
      msg.textContent=MSGS[step++]
    } else {
      clearInterval(iv)
      const boot=document.getElementById('boot')
      if (!boot) return
      boot.style.opacity='0'
      setTimeout(()=>{
        boot.remove()
        initDesktop()
        setTimeout(()=>{
          window.openWin?.('terminal')
          showNotif(ICO.rocket,'AwanOS Ready','Portfolio system loaded successfully')
        },400)
      },700)
    }
  },400)
}

/* ─────────────────────────────────────────────
   NOTIFICATION
───────────────────────────────────────────── */
function showNotif(icon, title, body) {
  const area = document.getElementById('notif-area'); if (!area) return
  const n = document.createElement('div'); n.className='notif'
  n.innerHTML=`<div class="notif-icon">${icon}</div><div class="notif-body"><div class="notif-title">${title}</div><div class="notif-text">${body}</div></div><button class="notif-close" onclick="this.parentElement.remove()">✕</button>`
  area.appendChild(n)
  setTimeout(()=>{ n.style.opacity='0'; n.style.transform='translateX(110%)'; setTimeout(()=>n.remove(),300) }, 4000)
}

/* ─────────────────────────────────────────────
   DESKTOP ENGINE
───────────────────────────────────────────── */
function initDesktop() {
  let zTop=100
  const wins={}
  let darkTheme=true

  /* Window configs */
  const CFG={
    about:   {title:'About Me',     w:440,h:420,ox:140,oy:55, icon:ICO.user},
    projects:{title:'Projects',     w:500,h:500,ox:190,oy:45, icon:ICO.folder},
    skills:  {title:'Skills',       w:420,h:460,ox:165,oy:60, icon:ICO.zap},
    cv:      {title:'CV / Resume',  w:420,h:400,ox:215,oy:75, icon:ICO.filetext},
    terminal:{title:'Terminal',     w:620,h:440,ox:110,oy:80, icon:ICO.terminal},
    monitor: {title:'System Monitor',w:520,h:400,ox:200,oy:70,icon:ICO.activity},
    files:   {title:'File Manager', w:520,h:420,ox:180,oy:60, icon:ICO.folderopen},
    notes:   {title:'Notepad',      w:440,h:380,ox:220,oy:90, icon:ICO.fileedit},
  }

  /* Clock */
  const tick=()=>{
    const cl=document.getElementById('clock'); const dt=document.getElementById('tdate')
    if(cl){const n=new Date();cl.textContent=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')}
    if(dt){const n=new Date();dt.textContent=n.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
  }
  tick(); setInterval(tick,10000)

  /* Battery sim */
  let bat=87
  setInterval(()=>{
    bat=Math.max(5,Math.min(100,bat+(Math.random()>.7?1:-1)))
    const el=document.getElementById('tb-battery')
    if(el) el.textContent=bat>80?'🔋':bat>30?'🪫':'🔴'
  },30000)

  /* Context menu */
  const desk=document.getElementById('desktop')
  desk.addEventListener('contextmenu',e=>{
    e.preventDefault()
    const m=document.getElementById('ctx-menu')
    m.style.display='block'
    m.style.left=Math.min(e.clientX,window.innerWidth-180)+'px'
    m.style.top =Math.min(e.clientY,window.innerHeight-220)+'px'
  })
  document.addEventListener('click',()=>{
    const m=document.getElementById('ctx-menu'); if(m) m.style.display='none'
  })

  window.ctxRefresh=()=>showNotif(ICO.refresh,'Desktop','Refreshed successfully')
  window.ctxTheme=()=>{
    darkTheme=!darkTheme
    document.body.style.filter=darkTheme?'':'invert(0.92) hue-rotate(180deg)'
    showNotif(ICO.palette,'Theme','Switched to '+(darkTheme?'dark':'light')+' mode')
  }
  window.ctxShutdown=()=>{
    const boot=document.createElement('div')
    boot.style.cssText='position:fixed;inset:0;background:#000;z-index:999999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;font-family:JetBrains Mono,monospace'
    boot.innerHTML='<div style="font-size:32px;color:#00ff88;letter-spacing:8px">AWANOS</div><div style="font-size:12px;color:#4a9eff">System shutting down...</div><div style="font-size:11px;color:#6b7280;margin-top:8px">See you soon, operator.</div>'
    document.body.appendChild(boot)
    setTimeout(()=>{boot.style.opacity='0';boot.style.transition='opacity 1s';setTimeout(()=>boot.remove(),1000)},2500)
  }

  /* Open / create window */
  function openWin(id){
    if(wins[id]){
      wins[id].el.classList.remove('minimized'); wins[id].min=false; focusWin(id); return
    }
    createWin(id)
  }
  window.openWin=openWin

  function createWin(id){
    const cfg=CFG[id]; if(!cfg) return
    const count=Object.keys(wins).length
    const x=Math.min(cfg.ox+count*26, desk.offsetWidth -cfg.w-20)
    const y=Math.min(cfg.oy+count*26, desk.offsetHeight-cfg.h-20)

    const el=document.createElement('div')
    el.className='win'; el.id='w-'+id
    el.style.cssText=`left:${x}px;top:${y}px;width:${cfg.w}px;height:${cfg.h}px;z-index:${++zTop}`
    el.innerHTML=`
      <div class="titlebar" id="tb-${id}">
        <div class="tb-dots">
          <button class="tb-dot dot-close" title="Close"    onclick="window._wClose('${id}')"></button>
          <button class="tb-dot dot-min"   title="Minimize" onclick="window._wMin('${id}')"></button>
          <button class="tb-dot dot-max"   title="Maximize" onclick="window._wMax('${id}')"></button>
        </div>
        <span class="tb-title">${cfg.icon} ${cfg.title}</span>
        <div class="tb-dots" style="opacity:0;pointer-events:none">
          <div style="width:12px"></div><div style="width:12px"></div><div style="width:12px"></div>
        </div>
      </div>
      <div class="win-body" id="wb-${id}"></div>`
    desk.appendChild(el)

    const body=document.getElementById('wb-'+id)
    if(id==='terminal'){
      body.style.cssText='padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%'
      buildTerminal(body)
    } else if(id==='monitor'){
      body.style.cssText='padding:0;overflow:hidden;height:100%'
      buildMonitor(body)
    } else if(id==='files'){
      body.innerHTML=getFilesContent()
    } else if(id==='notes'){
      body.style.cssText='padding:0;overflow:hidden;display:flex;flex-direction:column;height:100%'
      buildNotes(body)
    } else {
      body.innerHTML=getContent(id)
      if(id==='skills') setTimeout(()=>body.querySelectorAll('.sk-fill').forEach((b)=>b.style.width=b.dataset.w+'%'),120)
    }

    makeResize(el)
    makeDrag(el, document.getElementById('tb-'+id))
    el.addEventListener('mousedown',()=>focusWin(id))
    wins[id]={min:false, el}
    focusWin(id); renderTaskbar()

    el.style.opacity='0'; el.style.transform='scale(0.93) translateY(8px)'
    el.style.transition='opacity 0.2s,transform 0.2s'
    requestAnimationFrame(()=>{el.style.opacity='1'; el.style.transform='scale(1) translateY(0)'})
  }

  window._wClose=(id)=>{
    const el=document.getElementById('w-'+id); if(!el)return
    el.style.transition='opacity 0.15s,transform 0.15s'
    el.style.opacity='0'; el.style.transform='scale(0.93)'
    setTimeout(()=>el.remove(),180)
    delete wins[id]; renderTaskbar()
  }
  window._wMin=(id)=>{
    const el=document.getElementById('w-'+id); if(!el)return
    el.classList.add('minimized'); wins[id].min=true; renderTaskbar()
  }
  window._wMax=(id)=>{
    const el=document.getElementById('w-'+id); if(!el)return
    if(el.dataset.maximized){
      el.style.cssText=el.dataset.prevStyle||''
      delete el.dataset.maximized
    } else {
      el.dataset.prevStyle=el.style.cssText
      el.style.cssText=`left:0;top:0;width:${desk.offsetWidth}px;height:${desk.offsetHeight}px;z-index:${++zTop};border-radius:0`
      el.dataset.maximized='1'
    }
  }

  function focusWin(id){
    Object.keys(wins).forEach(wid=>document.getElementById('w-'+wid)?.classList.remove('focused'))
    const el=document.getElementById('w-'+id)
    if(el){el.classList.add('focused');el.style.zIndex=String(++zTop)}
    renderTaskbar()
  }

  function renderTaskbar(){
    const c=document.getElementById('taskbar-apps'); if(!c)return
    c.innerHTML=''
    Object.keys(wins).forEach(id=>{
      const cfg=CFG[id]; if(!cfg)return
      const b=document.createElement('button')
      b.className='tb-btn'+(!wins[id].min?' active':'')
      b.innerHTML=`<span>${cfg.icon}</span><span class="tb-btn-label">${id==='terminal'?'term':id}</span>`
      b.onclick=()=>{
        const el=document.getElementById('w-'+id); if(!el)return
        if(wins[id].min){el.classList.remove('minimized');wins[id].min=false}
        focusWin(id)
      }
      c.appendChild(b)
    })
  }

  /* Drag */
  function makeDrag(win, handle){
    let drag=false,ox=0,oy=0
    handle.addEventListener('mousedown',e=>{
      if(e.target.classList.contains('tb-dot'))return
      if(e.target.classList.contains('tb-dots'))return
      if(win.dataset.maximized)return
      drag=true; ox=e.clientX-win.offsetLeft; oy=e.clientY-win.offsetTop; e.preventDefault()
    })
    document.addEventListener('mousemove',e=>{
      if(!drag)return
      win.style.left=Math.max(0,Math.min(e.clientX-ox,desk.offsetWidth -win.offsetWidth ))+'px'
      win.style.top =Math.max(0,Math.min(e.clientY-oy,desk.offsetHeight-win.offsetHeight))+'px'
    })
    document.addEventListener('mouseup',()=>{drag=false})
  }

  /* Resize */
  function makeResize(win){
    const rh=document.createElement('div'); rh.className='win-resize-h'
    const rv=document.createElement('div'); rv.className='win-resize-v'
    const rc=document.createElement('div'); rc.className='win-resize-c'
    win.appendChild(rh); win.appendChild(rv); win.appendChild(rc)
    const startResize=(e,mode)=>{
      e.preventDefault(); e.stopPropagation()
      const sw=win.offsetWidth, sh=win.offsetHeight, sx=e.clientX, sy=e.clientY
      const mm=(e2)=>{
        if(mode==='h'||mode==='c') win.style.width =Math.max(320,sw+(e2.clientX-sx))+'px'
        if(mode==='v'||mode==='c') win.style.height=Math.max(180,sh+(e2.clientY-sy))+'px'
      }
      const mu=()=>{document.removeEventListener('mousemove',mm);document.removeEventListener('mouseup',mu)}
      document.addEventListener('mousemove',mm); document.addEventListener('mouseup',mu)
    }
    rh.addEventListener('mousedown',e=>startResize(e,'h'))
    rv.addEventListener('mousedown',e=>startResize(e,'v'))
    rc.addEventListener('mousedown',e=>startResize(e,'c'))
  }

  /* ── APP CONTENT ── */
  function getContent(id){
    const p  =window.__awanProfile  ||{}
    const pr =window.__awanProjects ||[]
    const sk =window.__awanSkills   ||[]
    const SC={deployed:'s-deployed',running:'s-running',dev:'s-dev'}
    const SL={deployed:'DEPLOYED',running:'RUNNING',dev:'IN DEV'}

    if(id==='about') return `
      <div class="a-section">
        <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px">
          <div class="avatar">${(p.name||'A')[0].toUpperCase()}</div>
          <div><div class="a-name">${p.name||'Loading...'}</div><div class="a-role">${p.role||''}</div></div>
        </div>
        <div class="a-label">whoami</div>
        <div class="a-text">${p.bio||'Fetching from database...'}</div>
      </div>
      <div class="a-section">
        <div class="a-label">uname -a</div>
        <div class="a-text mono-sm">Linux awanos 6.8.0 #1 SMP PREEMPT<br>Arch: x86_64 · Shell: bash 5.2 · DE: AwanOS</div>
      </div>
      <div class="a-section">
        <div class="a-label">contact</div>
        ${p.email   ?`<div class="contact-row"><span class="contact-key">EMAIL</span><span class="contact-val">${p.email}</span></div>`:''}
        ${p.github  ?`<div class="contact-row"><span class="contact-key">GITHUB</span><span class="contact-val">${p.github}</span></div>`:''}
        ${p.linkedin?`<div class="contact-row"><span class="contact-key">LINKEDIN</span><span class="contact-val">${p.linkedin}</span></div>`:''}
        ${p.location?`<div class="contact-row"><span class="contact-key">LOCATION</span><span class="contact-val">${ICO.mappin} ${p.location}</span></div>`:''}
      </div>
      <div class="a-section">
        <div class="a-label">status</div>
        <div class="badge-online">● Open to opportunities</div>
      </div>`

    if(id==='projects') return `
      <div class="a-section">
        <div class="a-label">ls -la ~/projects/</div>
        ${pr.length?pr.map((p)=>`
          <div class="proj-card" onclick="this.classList.toggle('expanded')">
            <div class="proj-header">
              <span class="proj-status ${SC[p.status]||'s-dev'}">${SL[p.status]||'DEV'}</span>
              <div class="proj-name">${p.title}</div>
            </div>
            <div class="proj-desc">${p.description||''}</div>
            ${p.tech_stack?.length?`<div class="proj-tags">${p.tech_stack.map((t)=>`<span class="tag">#${t}</span>`).join('')}</div>`:''}
            ${p.url?`<div class="proj-link"><a href="${p.url}" target="_blank" onclick="event.stopPropagation()">↗ View Project</a></div>`:''}
          </div>`).join(''):`<div class="a-text" style="color:#6b7280">No projects found in database.</div>`}
      </div>`

    if(id==='skills') return `
      <div class="a-section">
        <div class="a-label">htop — skill matrix</div>
        ${sk.length?sk.map((s)=>`
          <div class="sk-row">
            <div class="sk-head"><span class="sk-name">${s.name}</span><span class="sk-pct">${s.percentage}%</span></div>
            <div class="sk-bg"><div class="sk-fill" data-w="${s.percentage}" style="width:0%"></div></div>
          </div>`).join(''):`<div class="a-text" style="color:#6b7280">No skills in database.</div>`}
      </div>
      <div class="a-section">
        <div class="a-label">df -h — certifications</div>
        <div class="cert-list">
          <div class="cert-item">${ICO.box} Docker Certified Associate <span class="cert-status in-progress">IN PROGRESS</span></div>
          <div class="cert-item">${ICO.linuxterm} LFCS Linux Foundation <span class="cert-status planned">PLANNED</span></div>
          <div class="cert-item">${ICO.cloud} AWS Cloud Practitioner <span class="cert-status planned">PLANNED</span></div>
        </div>
      </div>`

    if(id==='cv') return `
      <div class="a-section">
        <div class="a-label">cat ~/cv.md</div>
        <div class="cv-preview">
          <div class="cv-section-title"># ${p.name||'Name'}</div>
          <div class="cv-meta">> ${p.role||'Role'} · ${p.location||'Location'}</div>
          <div class="cv-divider"></div>
          <div class="cv-heading">## EXPERIENCE</div>
          <div class="cv-entry">
            <div class="cv-entry-title">DevOps Freelancer</div>
            <div class="cv-entry-meta">2024 – Present</div>
            <div class="cv-entry-body">Container orchestration, CI/CD pipelines, cloud infrastructure.</div>
          </div>
          <div class="cv-entry">
            <div class="cv-entry-title">IT Infrastructure Intern</div>
            <div class="cv-entry-meta">2023</div>
            <div class="cv-entry-body">Server maintenance, network configuration, Docker deployments.</div>
          </div>
          <div class="cv-heading">## EDUCATION</div>
          <div class="cv-entry">
            <div class="cv-entry-title">Computer Science</div>
            <div class="cv-entry-meta">Universitas Papua · 2020–2024</div>
          </div>
          <div class="cv-heading">## STACK</div>
          <div class="cv-entry-body" style="color:#4a9eff">Docker · Linux · GitHub Actions · Nginx · Bash · K3s · Prometheus</div>
        </div>
        <div style="display:flex;gap:10px;margin-top:14px">
          <button class="cv-btn" onclick="alert('Upload CV PDF dan ganti link ini!')">${ICO.download} DOWNLOAD PDF</button>
          <button class="cv-btn" style="border-color:rgba(74,158,255,0.35);color:#4a9eff" onclick="window.openWin('terminal');setTimeout(()=>{const i=document.querySelector('#term-in');if(i){i.value='about';i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}},300)">${ICO.termsmall} View in Terminal</button>
        </div>
      </div>`
    return ''
  }

  /* ── FILE MANAGER ── */
  function getFilesContent(){
    const files=[
      {icon:ICO.folder,name:'projects',type:'directory',size:'4.0K',date:'Apr 27'},
      {icon:ICO.folder,name:'skills',  type:'directory',size:'4.0K',date:'Apr 27'},
      {icon:ICO.folder,name:'.config', type:'directory',size:'4.0K',date:'Apr 20'},
      {icon:ICO.filetext,name:'README.md',type:'file',     size:'2.1K',date:'Apr 27'},
      {icon:ICO.filetext,name:'cv.pdf',   type:'file',     size:'156K',date:'Apr 25'},
      {icon:ICO.wrench,name:'.bashrc',  type:'file',     size:'312B',date:'Apr 15'},
      {icon:ICO.box,name:'docker-compose.yml',type:'file',size:'1.8K',date:'Apr 22'},
      {icon:ICO.settings,name:'.gitconfig',type:'file',size:'234B',date:'Apr 10'},
    ]
    return `
      <div class="fm-toolbar">
        <div class="fm-path"><span style="color:#4a9eff">aldo</span><span style="color:#6b7280">@awanos:</span><span style="color:#00ff88">~/</span></div>
        <div style="flex:1"></div>
        <div class="fm-view-btn" title="List view">${ICO.menu}</div>
      </div>
      <div class="fm-breadcrumb">
        <span class="fm-crumb active">~</span>
        <span class="fm-crumb-sep">/</span>
        <span class="fm-crumb">home</span>
        <span class="fm-crumb-sep">/</span>
        <span class="fm-crumb">aldo</span>
      </div>
      <div class="fm-list">
        <div class="fm-header">
          <span>Name</span><span>Size</span><span>Modified</span>
        </div>
        ${files.map(f=>`
          <div class="fm-row" ondblclick="this.style.background='rgba(0,255,136,0.08)'">
            <span>${f.icon} ${f.name}</span>
            <span class="fm-meta">${f.size}</span>
            <span class="fm-meta">${f.date}</span>
          </div>`).join('')}
      </div>
      <div class="fm-status">8 items · 162K used</div>`
  }

  /* ── NOTEPAD ── */
  function buildNotes(container){
    container.innerHTML=`
      <div class="notes-toolbar">
        <button class="notes-btn" onclick="document.getElementById('notes-ta').value=''">New</button>
        <button class="notes-btn" onclick="alert('Save feature — connect to your API!')">Save</button>
        <div style="flex:1"></div>
        <span id="notes-wc" style="font-size:9px;color:#6b7280">0 words</span>
      </div>
      <textarea id="notes-ta" class="notes-ta" placeholder="// Start typing...
// This is your scratch pad.
// Notes are lost on close — save to persist."></textarea>`
    const ta=container.querySelector('#notes-ta')
    const wc=container.querySelector('#notes-wc')
    ta.addEventListener('input',()=>{
      const w=ta.value.trim().split(/\s+/).filter(Boolean).length
      wc.textContent=w+' word'+(w!==1?'s':'')
    })
  }

  /* ── SYSTEM MONITOR ── */
  function buildMonitor(container){
    container.innerHTML=`
      <div class="mon-wrap">
        <div class="mon-header">
          <span class="mon-tab active" onclick="showMonTab('cpu',this)">CPU</span>
          <span class="mon-tab" onclick="showMonTab('mem',this)">Memory</span>
          <span class="mon-tab" onclick="showMonTab('proc',this)">Processes</span>
          <span class="mon-tab" onclick="showMonTab('net',this)">Network</span>
        </div>
        <div id="mon-cpu" class="mon-panel">
          <div class="mon-stat-row">
            <span class="mon-stat-label">CPU Usage</span>
            <span class="mon-stat-val" id="cpu-pct">--</span>
          </div>
          <div class="mon-graph" id="cpu-graph"></div>
          <div class="mon-grid">
            <div class="mon-card"><div class="mon-card-label">Model</div><div class="mon-card-val">AwanOS vCPU × 8</div></div>
            <div class="mon-card"><div class="mon-card-label">Freq</div><div class="mon-card-val" id="cpu-freq">3.4 GHz</div></div>
            <div class="mon-card"><div class="mon-card-label">Uptime</div><div class="mon-card-val" id="uptime-val">--</div></div>
            <div class="mon-card"><div class="mon-card-label">Load Avg</div><div class="mon-card-val" id="load-val">--</div></div>
          </div>
        </div>
        <div id="mon-mem" class="mon-panel" style="display:none">
          <div class="mon-stat-row">
            <span class="mon-stat-label">RAM</span>
            <span class="mon-stat-val" id="mem-pct">--</span>
          </div>
          <div class="mon-graph" id="mem-graph"></div>
          <div class="mon-grid">
            <div class="mon-card"><div class="mon-card-label">Total</div><div class="mon-card-val">16.0 GB</div></div>
            <div class="mon-card"><div class="mon-card-label">Used</div><div class="mon-card-val" id="mem-used">--</div></div>
            <div class="mon-card"><div class="mon-card-label">Cached</div><div class="mon-card-val" id="mem-cache">--</div></div>
            <div class="mon-card"><div class="mon-card-label">Swap</div><div class="mon-card-val">512 MB</div></div>
          </div>
        </div>
        <div id="mon-proc" class="mon-panel" style="display:none">
          <div class="proc-header"><span>PID</span><span>Name</span><span>CPU%</span><span>MEM</span></div>
          <div id="proc-list"></div>
        </div>
        <div id="mon-net" class="mon-panel" style="display:none">
          <div class="mon-stat-row"><span class="mon-stat-label">Network I/O</span><span class="mon-stat-val" style="color:#4a9eff">CONNECTED</span></div>
          <div class="mon-graph" id="net-graph"></div>
          <div class="mon-grid">
            <div class="mon-card"><div class="mon-card-label">Interface</div><div class="mon-card-val">eth0</div></div>
            <div class="mon-card"><div class="mon-card-label">IP</div><div class="mon-card-val">192.168.1.x</div></div>
            <div class="mon-card"><div class="mon-card-label">↑ TX</div><div class="mon-card-val" id="net-tx">-- KB/s</div></div>
            <div class="mon-card"><div class="mon-card-label">↓ RX</div><div class="mon-card-val" id="net-rx">-- KB/s</div></div>
          </div>
        </div>
      </div>`

    /* Graph history */
    const cpuH=Array(40).fill(0)
    const memH=Array(40).fill(0)
    const netH=Array(40).fill(0)
    let uptimeSec=0

    function drawGraph(id, data, color){
      const el=document.getElementById(id); if(!el)return
      const w=el.offsetWidth||480, h=60
      const bars=data.map((v,i)=>`<div class="graph-bar" style="height:${v*0.6}%;background:${color};opacity:${0.3+i/data.length*0.7}"></div>`).join('')
      el.innerHTML=`<div class="graph-bars">${bars}</div>`
    }

    const PROCS=['nginx','docker','node','sshd','bash','prometheus','grafana','k3s-agent','postgres','redis']
    function updateProcs(){
      const el=document.getElementById('proc-list'); if(!el)return
      el.innerHTML=PROCS.map((n,i)=>{
        const cpu=(Math.random()*15).toFixed(1)
        const mem=(Math.random()*200+10).toFixed(0)+'M'
        return`<div class="proc-row"><span>${1000+i}</span><span>${n}</span><span>${cpu}</span><span>${mem}</span></div>`
      }).join('')
    }

    const iv=setInterval(()=>{
      uptimeSec++
      const cpu=Math.floor(Math.random()*60+10)
      const mem=Math.floor(Math.random()*40+30)
      const net=Math.floor(Math.random()*100)
      cpuH.push(cpu); cpuH.shift()
      memH.push(mem); memH.shift()
      netH.push(net); netH.shift()

      const cp=document.getElementById('cpu-pct'); if(cp)cp.textContent=cpu+'%'
      const mp=document.getElementById('mem-pct'); if(mp)mp.textContent=mem+'%'
      const mu=document.getElementById('mem-used'); if(mu)mu.textContent=(16*mem/100).toFixed(1)+' GB'
      const mc=document.getElementById('mem-cache'); if(mc)mc.textContent=(16*0.12).toFixed(1)+' GB'
      const nt=document.getElementById('net-tx'); if(nt)nt.textContent=net+' KB/s'
      const nr=document.getElementById('net-rx'); if(nr)nr.textContent=(net*1.4).toFixed(0)+' KB/s'
      const uv=document.getElementById('uptime-val'); if(uv){const h=Math.floor(uptimeSec/3600),m=Math.floor(uptimeSec%3600/60),s=uptimeSec%60;uv.textContent=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}
      const la=document.getElementById('load-val'); if(la)la.textContent=(cpu/100*0.8).toFixed(2)+', '+(cpu/100*0.6).toFixed(2)+', '+(cpu/100*0.4).toFixed(2)

      drawGraph('cpu-graph',cpuH,'#00ff88')
      drawGraph('mem-graph',memH,'#4a9eff')
      drawGraph('net-graph',netH,'#ff79c6')
      updateProcs()
    },1200)

    // clean up on close
    const orig=window._wClose
    window._wClose=(id2)=>{
      if(id2==='monitor') clearInterval(iv)
      orig(id2)
    }
  }

  (window).showMonTab=(tab, btn)=>{
    document.querySelectorAll('.mon-panel').forEach((p)=>p.style.display='none')
    document.querySelectorAll('.mon-tab').forEach((t)=>t.classList.remove('active'))
    const p=document.getElementById('mon-'+tab); if(p) p.style.display='block'
    btn.classList.add('active')
  }

  /* ── TERMINAL ── */
  let tHist=[], tHidx=-1
  let termCwd='~'

  function buildTerminal(container){
    container.innerHTML=`
      <div id="term-wrap">
        <div id="term-out"></div>
        <div id="term-in-row">
          <span class="t-in-prompt" id="t-prompt-span">aldo@awanos:~$</span>
          <input id="term-in" type="text" autocomplete="off" spellcheck="false" placeholder="type 'help'...">
        </div>
      </div>`
    const out=container.querySelector('#term-out')
    const inp=container.querySelector('#term-in')
    const psp=container.querySelector('#t-prompt-span')

    const line=(type,text,delay=0)=>{
      setTimeout(()=>{
        const s=document.createElement('span'); s.className='tl'
        if(type==='cmd') s.innerHTML=`<span class="t-prompt">aldo@awanos:${termCwd}$</span> <span class="t-cmd">${text}</span>`
        else { s.className='tl t-'+type; s.textContent=text }
        out.appendChild(s); out.scrollTop=out.scrollHeight
      },delay)
    }

    line('info','AwanOS v1.0 — Personal DevOps Portfolio System')
    line('out', 'Kernel 6.8.0-awanos · bash 5.2.15(1)-release')
    line('out', 'Type "help" for commands or "neofetch" for system info.')
    line('out', '')

    /* Static command map */
    const CMDS={
      help:[
        ['info','┌─────────────────────────────────────────────────┐'],
        ['info','│           AwanOS Command Reference               │'],
        ['info','└─────────────────────────────────────────────────┘'],
        ['ok',  'SYSTEM'],
        ['out', '  neofetch     — system info art'],
        ['out', '  uname -a     — kernel info'],
        ['out', '  uptime       — experience timeline'],
        ['out', '  whoami       — current user'],
        ['out', '  date         — current date/time'],
        ['out', '  cal          — monthly calendar'],
        ['ok',  'PORTFOLIO'],
        ['out', '  about        — profile from database'],
        ['out', '  projects     — project list'],
        ['out', '  skills       — skill matrix'],
        ['out', '  contact      — contact info'],
        ['ok',  'FILES'],
        ['out', '  ls           — list directory'],
        ['out', '  pwd          — print working dir'],
        ['out', '  cat README   — read readme'],
        ['ok',  'NAVIGATION'],
        ['out', '  open <app>   — open window (about/projects/skills/cv/monitor/files)'],
        ['out', '  close <app>  — close window'],
        ['ok',  'OTHER'],
        ['out', '  echo <text>  — print text'],
        ['out', '  status       — system status'],
        ['out', '  logs         — recent activity'],
        ['out', '  history      — command history'],
        ['out', '  clear        — clear screen'],
        ['out', '  secret       — ???'],
        ['warn','arrow ↑↓ = history · tab = autocomplete'],
      ],
      'uname -a':[['out','Linux awanos 6.8.0-awanos #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux']],
      whoami:[['ok','aldo']],
      pwd:[['out','/home/aldo']],
      'ls':[
        ['out','total 8'],
        ['out','drwxr-xr-x  aldo aldo  4096 Apr 27  \x1bprojects/'],
        ['out','drwxr-xr-x  aldo aldo  4096 Apr 27  skills/'],
        ['out','-rw-r--r--  aldo aldo  2104 Apr 27  README.md'],
        ['out','-rw-r--r--  aldo aldo   156 Apr 27  cv.pdf'],
        ['out','-rw-r--r--  aldo aldo   312 Apr 15  .bashrc'],
        ['out','-rw-r--r--  aldo aldo  1843 Apr 22  docker-compose.yml'],
      ],
      'cat README':[
        ['ok' ,'# AwanOS Portfolio'],
        ['out',''],
        ['out','A Linux-inspired portfolio system built by Aldo.'],
        ['out',''],
        ['out','## Quick Start'],
        ['out','  $ help        — see all commands'],
        ['out','  $ neofetch    — show system info'],
        ['out','  $ projects    — browse projects'],
        ['out',''],
        ['out','## Architecture'],
        ['out','  Next.js · Supabase · Docker · AwanOS WM v1.0'],
        ['out',''],
        ['out','Built with ${ICO.heart} by Aldo · West Papua, Indonesia'],
      ],
      uptime:[
        ['ok', '=== EXPERIENCE TIMELINE ==='],
        ['out','2020 → Started CS degree @ Univ Papua'],
        ['out','2022 → Discovered Linux. Never looked back.'],
        ['out','2023 → IT Infrastructure Intern'],
        ['out','2023 → First Docker deployment in production'],
        ['out','2024 → Built first CI/CD pipeline (GitHub Actions)'],
        ['out','2024 → Graduated · Started DevOps freelancing'],
        ['out','2025 → K3s homelab · Prometheus + Grafana stack'],
        ['out','NOW  → Building cloud-native infrastructure'],
      ],
      status:[
        ['ok',  '=== SYSTEM STATUS ==='],
        ['ok',  '● Portfolio        ONLINE'],
        ['ok',  '● Supabase DB      CONNECTED'],
        ['ok',  '● Docker Engine    RUNNING'],
        ['ok',  '● Nginx Proxy      ACTIVE'],
        ['ok',  '● Monitoring       ACTIVE'],
        ['info','● Open to work     YES — available immediately'],
        ['out', 'All systems nominal.'],
      ],
      logs:[
        ['info','=== RECENT ACTIVITY ==='],
        ['out', '[2026-04-27 09:12] AwanOS portfolio v1.0 deployed'],
        ['out', '[2026-04-25 14:33] K3s cluster — 3 nodes healthy'],
        ['out', '[2026-04-22 11:20] docker-compose stack updated'],
        ['out', '[2026-04-20 18:05] Grafana dashboard redesigned'],
        ['out', '[2026-04-18 09:44] GitHub Actions pipeline optimized (40% faster)'],
        ['out', '[2026-04-10 22:30] SSL cert renewed · Nginx tuned'],
        ['out', '[2026-04-05 15:15] Prometheus alerting rules updated'],
      ],
      secret:[
        ['warn','> Checking clearance level...'],
        ['warn','> Scanning biometrics...'],
        ['warn','> Cross-referencing access tokens...'],
        ['secret',''],
        ['secret','  ██████████████ ACCESS GRANTED ██████████████'],
        ['secret',''],
        ['secret','  Welcome to the hidden module, operator.'],
        ['secret',''],
        ['secret','  I build infrastructure at 2AM not because I'],
        ['secret','  have to — but because watching a system come'],
        ['secret','  to life is the closest thing to magic I know.'],
        ['secret',''],
        ['secret','  The dopamine hit when a pipeline runs green,'],
        ['secret','  when containers orchestrate perfectly, when a'],
        ['secret','  24-hour outage becomes 99.9% uptime — that is'],
        ['secret','  the reason I chose this path.'],
        ['secret',''],
        ['secret','  If you\'re reading this: you\'re the kind of'],
        ['secret','  person I want to build systems with.'],
        ['secret',''],
        ['secret','  → aldo@awanos.dev'],
        ['secret',''],
        ['warn', '  ██████████████████████████████████████████████'],
      ],
    }

    /* Autocomplete */
    const ALL_CMDS=['help','neofetch','uname -a','whoami','pwd','ls','cat README','uptime','status','logs','history','secret','clear','date','cal','about','projects','skills','contact','echo ','open ','close ']
    inp.addEventListener('keydown',async e=>{
      if(e.key==='Tab'){
        e.preventDefault()
        const v=inp.value.toLowerCase()
        const match=ALL_CMDS.find(c=>c.startsWith(v)&&c!==v)
        if(match){inp.value=match}
        return
      }
      if(e.key==='ArrowUp'){ e.preventDefault(); if(tHidx<tHist.length-1) inp.value=tHist[++tHidx]||''; return }
      if(e.key==='ArrowDown'){ e.preventDefault(); tHidx>0?(inp.value=tHist[--tHidx]||''):(tHidx=-1,inp.value=''); return }
      if(e.key!=='Enter') return
      const raw=inp.value.trim(); if(!raw)return
      const cmd=raw.toLowerCase().replace(/\s+/g,' ')
      line('cmd',raw); tHist.unshift(raw); tHidx=-1; inp.value=''
      psp.textContent=`aldo@awanos:${termCwd}$`

      if(cmd==='clear'){ out.innerHTML=''; return }

      /* neofetch */
      if(cmd==='neofetch'){
        const p=window.__awanProfile||{}
        const art=[
          '        .-.      ',
          '       (   )     ',
          '      /  |  \\    ',
          '     |   |   |   ',
          '     |___|___|   ',
          '   .-`       `-. ',
          '  /  AWANOS     \\',
          ' |   v1.0  [LX] |',
          '  \\             /',
          '   `-.       .-` ',
          '      `-----`    ',
        ]
        const info=[
          `\x01aldo\x02@\x01awanos`,
          `──────────────────`,
          `\x02OS:\x03     AwanOS v1.0`,
          `\x02Kernel:\x03 6.8.0-awanos`,
          `\x02Shell:\x03  bash 5.2.15`,
          `\x02DE:\x03     AwanOS WM`,
          `\x02Name:\x03   ${p.name||'aldo'}`,
          `\x02Role:\x03   ${p.role||'DevOps Engineer'}`,
          `\x02Loc:\x03    ${p.location||'West Papua, ID'}`,
          `\x02Status:\x03 ● Open to work`,
          ``,
          `\x04████\x05████\x06████\x07████`,
        ]
        const rows=Math.max(art.length,info.length)
        for(let i=0;i<rows;i++){
          const a=art[i]||'                 '
          const inf=info[i]||''
          const s=document.createElement('span'); s.className='tl'
          const colored=inf
            .replace(/\x01/g,'<span style="color:#00ff88;font-weight:700">')
            .replace(/\x02/g,'<span style="color:#4a9eff">')
            .replace(/\x03/g,'</span>')
            .replace(/\x04/g,'<span style="color:#ff5f57">')
            .replace(/\x05/g,'</span><span style="color:#febc2e">')
            .replace(/\x06/g,'</span><span style="color:#00ff88">')
            .replace(/\x07/g,'</span><span style="color:#4a9eff">')
          s.innerHTML=`<span style="color:#00ff88;margin-right:16px">${a}</span>${colored}${colored?'</span>':''}`
          out.appendChild(s)
        }
        out.scrollTop=out.scrollHeight
        line('out','')
        return
      }

      /* date */
      if(cmd==='date'){line('out',new Date().toString());line('out','');return}

      /* cal */
      if(cmd==='cal'){
        const now=new Date(); const y=now.getFullYear(); const m=now.getMonth()
        const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
        line('ok',`   ${months[m]} ${y}`)
        line('out','Su Mo Tu We Th Fr Sa')
        const first=new Date(y,m,1).getDay()
        const days=new Date(y,m+1,0).getDate()
        let row=' '.repeat(first*3)
        for(let d=1;d<=days;d++){
          row+=String(d).padStart(2,' ')+' '
          if((d+first)%7===0|d===days){line('out',row.trimEnd());row=''}
        }
        line('out',''); return
      }

      /* history */
      if(cmd==='history'){
        tHist.slice().reverse().forEach((c,i)=>line('out',`  ${String(i+1).padStart(3,' ')}  ${c}`))
        line('out',''); return
      }

      /* echo */
      if(cmd.startsWith('echo ')){ line('out',raw.slice(5)); line('out',''); return }

      /* open/close */
      if(cmd.startsWith('open ')){
        const app=cmd.slice(5).trim()
        const valid=['about','projects','skills','cv','terminal','monitor','files','notes']
        if(valid.includes(app)){window.openWin?.(app);line('ok',`Opening ${app}...`)}
        else line('err',`open: unknown app '${app}'. Try: ${valid.join(', ')}`)
        line('out',''); return
      }
      if(cmd.startsWith('close ')){
        const app=cmd.slice(6).trim()
        window._wClose?.(app); line('ok',`Closed ${app}.`); line('out',''); return
      }

      /* cd simulation */
      if(cmd.startsWith('cd ')){
        const dir=cmd.slice(3).trim()
        termCwd=dir==='~'||dir===''?'~':termCwd+'/'+dir
        psp.textContent=`aldo@awanos:${termCwd}$`
        line('out',''); return
      }

      /* Dynamic API commands */
      if(cmd==='projects'){
        line('info','Fetching projects from Supabase...')
        try{
          const data=await fetch('/api/projects').then(r=>r.json())
          line('ok','=== PROJECT LOG ===')
          if(Array.isArray(data)&&data.length) data.forEach((p)=>{
            line('out',`[${(p.status||'dev').toUpperCase().padEnd(8)}] ${p.title}`)
            if(p.description) line('out',`             ${p.description}`)
            if(p.tech_stack?.length) line('out',`             stack: ${p.tech_stack.join(', ')}`)
          })
          else line('warn','No projects found.')
        }catch{line('err','Network error — check connection')}
        line('out',''); return
      }
      if(cmd==='skills'){
        line('info','Fetching skills from Supabase...')
        try{
          const data=await fetch('/api/skills').then(r=>r.json())
          line('ok','=== SKILL MATRIX ===')
          if(Array.isArray(data)&&data.length) data.forEach((s)=>{
            const f=Math.floor(s.percentage/10)
            line('out',`${s.name.padEnd(26)} ${'█'.repeat(f)}${'░'.repeat(10-f)}  ${s.percentage}%`)
          })
          else line('warn','No skills found.')
        }catch{line('err','Network error — check connection')}
        line('out',''); return
      }
      if(cmd==='about'||cmd==='contact'||cmd==='whoami --full'){
        line('info','Fetching profile from Supabase...')
        try{
          const p=await fetch('/api/profile').then(r=>r.json())
          line('ok','=== PROFILE ===')
          if(p?.name){
            line('out',`Name     : ${p.name}`)
            line('out',`Role     : ${p.role||''}`)
            line('out',`Location : ${p.location||'West Papua, Indonesia'}`)
            line('out',`Email    : ${p.email||''}`)
            line('out',`GitHub   : ${p.github||''}`)
            line('out',`LinkedIn : ${p.linkedin||''}`)
          } else line('warn','Profile not found in database.')
        }catch{line('err','Network error — check connection')}
        line('out',''); return
      }

      /* Static */
      if(CMDS[cmd]){CMDS[cmd].forEach(([t,v])=>line(t,v));line('out','');return}

      /* Unknown */
      line('err',`bash: ${raw.split(' ')[0]}: command not found`)
      line('out','type "help" for available commands')
      line('out','')
    })

    setTimeout(()=>inp.focus(),100)

    /* Click anywhere in terminal to focus input */
    container.addEventListener('click',()=>inp.focus())
  }
}

/* ─────────────────────────────────────────────
   CSS
───────────────────────────────────────────── */
const CSS=`
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'JetBrains Mono',monospace;background:#0a0c10;color:#c9d1d9;height:100vh;overflow:hidden;user-select:none}

/* ── BOOT ── */
#boot{position:fixed;inset:0;background:#000;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;transition:opacity 0.7s}
.boot-logo{font-size:40px;font-weight:700;color:#00ff88;letter-spacing:12px;text-shadow:0 0 40px rgba(0,255,136,0.4)}
.boot-sub{font-size:10px;color:#4a9eff;letter-spacing:4px}
.boot-bar-bg{width:280px;height:2px;background:rgba(255,255,255,0.06);border-radius:2px}
.boot-bar-fill{height:2px;background:linear-gradient(90deg,#00ff88,#4a9eff);border-radius:2px;width:0%;transition:width 0.3s ease}
.boot-msg{font-size:10px;color:#3a4a5a;letter-spacing:1px;height:14px}
.boot-log{width:540px;max-height:140px;overflow:hidden;margin-top:8px}
.boot-log-line{font-size:9px;color:#2a3a4a;line-height:1.6;letter-spacing:0.3px}

/* ── DESKTOP ── */
#desktop{width:100%;height:calc(100vh - 40px);background:#0a0c10;position:relative;overflow:hidden}
#desktop::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgba(0,255,136,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.02) 1px,transparent 1px);background-size:48px 48px;pointer-events:none}
#desktop::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 15% 60%,rgba(0,255,136,0.035) 0%,transparent 50%),radial-gradient(ellipse at 85% 20%,rgba(74,158,255,0.035) 0%,transparent 50%);pointer-events:none}
.sys-info{position:absolute;top:18px;right:26px;text-align:right;opacity:0.25;z-index:1;pointer-events:none}
.os-name{font-size:12px;font-weight:700;color:#00ff88;letter-spacing:4px}
.os-sub{font-size:9px;color:#4a9eff;margin-top:2px;letter-spacing:2px}

/* ── ICONS ── */
.desktop-icons{position:absolute;top:32px;left:18px;display:flex;flex-direction:column;gap:12px;z-index:1}
.dicon{display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;width:70px;padding:9px 5px;border-radius:8px;border:1px solid transparent;transition:all 0.15s}
.dicon:hover{background:rgba(0,255,136,0.07);border-color:rgba(0,255,136,0.18)}
.dicon:active{transform:scale(0.93)}
.dicon-icon{width:20px;height:20px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 2px 8px rgba(0,255,136,0.25))}
.dicon-label{font-size:8.5px;color:#8b949e;text-align:center;letter-spacing:0.3px;line-height:1.3}

/* ── CONTEXT MENU ── */
.ctx-menu{position:absolute;background:#161b22;border:1px solid rgba(0,255,136,0.2);border-radius:8px;padding:6px;min-width:180px;z-index:8888;box-shadow:0 8px 32px rgba(0,0,0,0.8)}
.ctx-item{padding:7px 12px;font-size:11px;color:#c9d1d9;border-radius:5px;cursor:pointer;transition:background 0.1s}
.ctx-item:hover{background:rgba(0,255,136,0.08);color:#00ff88}
.ctx-sep{height:1px;background:rgba(0,255,136,0.1);margin:4px 0}

/* ── TASKBAR ── */
#taskbar{position:fixed;bottom:0;left:0;right:0;height:40px;background:rgba(8,10,14,0.98);border-top:1px solid rgba(0,255,136,0.1);display:flex;align-items:center;padding:0 8px;gap:4px;z-index:9000;backdrop-filter:blur(16px)}
.tb-start{width:36px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:6px;cursor:pointer;border:1px solid rgba(0,255,136,0.2);background:rgba(0,255,136,0.06);transition:all 0.15s;flex-shrink:0}
.tb-start:hover{background:rgba(0,255,136,0.14)}
.tb-start-icon{display:flex;align-items:center;justify-content:center}
.tb-divider{width:1px;height:20px;background:rgba(0,255,136,0.1);margin:0 4px;flex-shrink:0}
#taskbar-apps{display:flex;gap:4px;overflow:hidden}
.tb-btn{font-family:'JetBrains Mono',monospace;font-size:9.5px;padding:3px 9px;border-radius:4px;border:1px solid rgba(0,255,136,0.15);background:rgba(0,255,136,0.03);color:#6b7280;cursor:pointer;transition:all 0.15s;white-space:nowrap;display:flex;align-items:center;gap:5px;max-width:100px}
.tb-btn:hover{background:rgba(0,255,136,0.09);color:#00ff88}
.tb-btn.active{background:rgba(0,255,136,0.1);color:#00ff88;border-color:rgba(0,255,136,0.3)}
.tb-btn-label{overflow:hidden;text-overflow:ellipsis}
.tb-spacer{flex:1}
.tb-notif{font-size:9px;color:#febc2e}
.tb-tray{display:flex;gap:6px;margin-right:8px}
.tb-tray-icon{display:flex;align-items:center;cursor:pointer;opacity:0.6;transition:opacity 0.15s}
.tb-tray-icon:hover{opacity:1}
.tb-datetime{text-align:right;min-width:70px}
.tb-clock{font-size:11px;color:#4a9eff;letter-spacing:2px;line-height:1.2}
.tb-date{font-size:8.5px;color:#6b7280;letter-spacing:0.5px}

/* ── WINDOWS ── */
.win{position:absolute;background:#0d1117;border:1px solid rgba(0,255,136,0.15);border-radius:10px;overflow:visible;display:flex;flex-direction:column;transition:box-shadow 0.2s;min-width:320px;min-height:160px}
.win.focused{border-color:rgba(0,255,136,0.35);box-shadow:0 0 0 1px rgba(0,255,136,0.07),0 28px 80px rgba(0,0,0,0.9)}
.win.minimized{display:none!important}
.titlebar{height:38px;background:linear-gradient(180deg,#1a2030,#161b22);border-bottom:1px solid rgba(0,255,136,0.1);display:flex;align-items:center;justify-content:space-between;padding:0 12px;cursor:grab;flex-shrink:0;border-radius:10px 10px 0 0}
.titlebar:active{cursor:grabbing}
.tb-dots{display:flex;gap:7px;align-items:center}
.tb-dot{width:12px;height:12px;border-radius:50%;border:none;cursor:pointer;flex-shrink:0;transition:filter 0.15s,transform 0.1s}
.tb-dot:hover{filter:brightness(1.3);transform:scale(1.1)}
.dot-close{background:#ff5f57}
.dot-min{background:#febc2e}
.dot-max{background:#28c940}
.tb-title{font-size:11px;color:#8b949e;letter-spacing:0.8px;flex:1;text-align:center}
.win-body{flex:1;overflow-y:auto;overflow-x:hidden;padding:20px;scrollbar-width:thin;scrollbar-color:rgba(0,255,136,0.12) transparent;border-radius:0 0 10px 10px}
.win-resize-h{position:absolute;right:0;top:8px;bottom:8px;width:6px;cursor:ew-resize;border-radius:3px}
.win-resize-h:hover{background:rgba(0,255,136,0.15)}
.win-resize-v{position:absolute;bottom:0;left:8px;right:8px;height:6px;cursor:ns-resize;border-radius:3px}
.win-resize-v:hover{background:rgba(0,255,136,0.15)}
.win-resize-c{position:absolute;right:0;bottom:0;width:14px;height:14px;cursor:nwse-resize}
.win-resize-c:hover::after{content:'';position:absolute;right:2px;bottom:2px;width:8px;height:8px;border-right:2px solid rgba(0,255,136,0.4);border-bottom:2px solid rgba(0,255,136,0.4)}

/* ── APP STYLES ── */
.a-label{font-size:8.5px;color:#4a9eff;letter-spacing:3px;text-transform:uppercase;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid rgba(74,158,255,0.15)}
.a-name{font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:700;color:#00ff88;margin-bottom:3px}
.a-role{font-size:9.5px;color:#4a9eff;letter-spacing:3px;margin-bottom:16px}
.a-text{font-size:12px;color:#c9d1d9;line-height:1.8}
.a-section{margin-bottom:20px}
.mono-sm{font-size:10.5px;color:#8b949e;line-height:2}
.avatar{width:48px;height:48px;border-radius:10px;background:linear-gradient(135deg,#00ff88,#4a9eff);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:#000;flex-shrink:0}
.contact-row{display:flex;align-items:center;gap:12px;margin-bottom:7px}
.contact-key{font-size:8.5px;color:#4a9eff;letter-spacing:2px;width:72px}
.contact-val{font-size:11px;color:#c9d1d9}
.badge-online{font-size:11px;color:#00ff88;display:inline-flex;align-items:center;gap:6px}

/* ── PROJECTS ── */
.proj-card{border:1px solid rgba(0,255,136,0.1);border-radius:8px;padding:13px 14px;margin-bottom:9px;background:rgba(0,255,136,0.01);transition:all 0.2s;cursor:pointer}
.proj-card:hover{border-color:rgba(0,255,136,0.25);background:rgba(0,255,136,0.03)}
.proj-header{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.proj-status{font-size:8.5px;padding:2px 7px;border-radius:3px;display:inline-block;letter-spacing:1px;flex-shrink:0}
.s-deployed{background:rgba(0,255,136,0.1);color:#00ff88;border:1px solid rgba(0,255,136,0.25)}
.s-running{background:rgba(74,158,255,0.1);color:#4a9eff;border:1px solid rgba(74,158,255,0.25)}
.s-dev{background:rgba(254,188,46,0.1);color:#febc2e;border:1px solid rgba(254,188,46,0.25)}
.proj-name{font-size:13px;color:#e6edf3;font-weight:500}
.proj-desc{font-size:11px;color:#6b7280;line-height:1.6;margin-bottom:6px}
.proj-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.tag{font-size:9px;color:#4a9eff;background:rgba(74,158,255,0.08);padding:2px 7px;border-radius:3px;border:1px solid rgba(74,158,255,0.15)}
.proj-link{margin-top:8px;font-size:10px}
.proj-link a{color:#00ff88;text-decoration:none;letter-spacing:0.5px}
.proj-link a:hover{text-decoration:underline}

/* ── SKILLS ── */
.sk-row{margin-bottom:12px}
.sk-head{display:flex;justify-content:space-between;margin-bottom:5px}
.sk-name{font-size:11px;color:#c9d1d9}
.sk-pct{font-size:9.5px;color:#4a9eff}
.sk-bg{height:4px;background:rgba(255,255,255,0.04);border-radius:2px;overflow:hidden}
.sk-fill{height:100%;border-radius:2px;background:linear-gradient(90deg,#00ff88,#4a9eff);width:0;transition:width 1.4s cubic-bezier(0.4,0,0.2,1)}
.cert-list{display:flex;flex-direction:column;gap:8px}
.cert-item{font-size:11px;color:#8b949e;display:flex;align-items:center;justify-content:space-between}
.cert-status{font-size:8.5px;padding:2px 7px;border-radius:3px}
.cert-status.in-progress{background:rgba(254,188,46,0.1);color:#febc2e;border:1px solid rgba(254,188,46,0.2)}
.cert-status.planned{background:rgba(74,158,255,0.1);color:#4a9eff;border:1px solid rgba(74,158,255,0.2)}

/* ── CV ── */
.cv-preview{border:1px solid rgba(0,255,136,0.1);border-radius:8px;padding:16px;font-size:11px;line-height:1.7;margin-bottom:12px;background:rgba(0,0,0,0.2)}
.cv-section-title{color:#00ff88;font-size:14px;font-weight:600;margin-bottom:4px}
.cv-meta{color:#4a9eff;font-size:10px;margin-bottom:12px}
.cv-divider{height:1px;background:rgba(0,255,136,0.1);margin:10px 0}
.cv-heading{color:#00ff88;font-size:11px;font-weight:600;margin:12px 0 6px}
.cv-entry{margin-bottom:10px}
.cv-entry-title{color:#e6edf3;font-size:11px;font-weight:500}
.cv-entry-meta{color:#6b7280;font-size:9.5px;margin:1px 0}
.cv-entry-body{color:#8b949e;font-size:10.5px;margin-top:2px}
.cv-btn{font-family:'JetBrains Mono',monospace;font-size:10px;padding:9px 18px;background:transparent;color:#00ff88;border:1px solid rgba(0,255,136,0.3);border-radius:6px;cursor:pointer;letter-spacing:1.5px;transition:all 0.2s}
.cv-btn:hover{background:rgba(0,255,136,0.07)}

/* ── FILE MANAGER ── */
.fm-toolbar{display:flex;align-items:center;padding:8px 14px;background:#161b22;border-bottom:1px solid rgba(0,255,136,0.08);gap:10px;font-size:11px}
.fm-path{font-size:10px;letter-spacing:0.5px}
.fm-view-btn{cursor:pointer;color:#6b7280;font-size:14px}
.fm-breadcrumb{display:flex;align-items:center;padding:6px 14px;font-size:10px;color:#6b7280;gap:4px;border-bottom:1px solid rgba(0,255,136,0.06)}
.fm-crumb{cursor:pointer;color:#6b7280;transition:color 0.1s}
.fm-crumb:hover,.fm-crumb.active{color:#00ff88}
.fm-crumb-sep{color:#3a4a5a}
.fm-list{padding:8px}
.fm-header{display:grid;grid-template-columns:1fr 70px 70px;padding:4px 10px;font-size:9px;color:#4a9eff;letter-spacing:2px;text-transform:uppercase;border-bottom:1px solid rgba(0,255,136,0.06);margin-bottom:4px}
.fm-row{display:grid;grid-template-columns:1fr 70px 70px;padding:6px 10px;font-size:11px;border-radius:5px;cursor:pointer;transition:background 0.1s}
.fm-row:hover{background:rgba(0,255,136,0.05)}
.fm-meta{color:#6b7280;font-size:10px}
.fm-status{padding:8px 14px;font-size:9px;color:#6b7280;border-top:1px solid rgba(0,255,136,0.06)}

/* ── NOTEPAD ── */
.notes-toolbar{display:flex;align-items:center;padding:6px 10px;background:#161b22;border-bottom:1px solid rgba(0,255,136,0.08);gap:6px}
.notes-btn{font-family:'JetBrains Mono',monospace;font-size:10px;padding:4px 12px;background:transparent;color:#8b949e;border:1px solid rgba(0,255,136,0.15);border-radius:4px;cursor:pointer;transition:all 0.15s}
.notes-btn:hover{color:#00ff88;border-color:rgba(0,255,136,0.3)}
.notes-ta{flex:1;width:100%;padding:14px 16px;background:#080a0d;border:none;outline:none;font-family:'JetBrains Mono',monospace;font-size:12px;color:#c9d1d9;line-height:1.8;resize:none;caret-color:#00ff88;min-height:300px}

/* ── SYSTEM MONITOR ── */
.mon-wrap{height:100%;display:flex;flex-direction:column;background:#080a0d}
.mon-header{display:flex;gap:2px;padding:8px 10px;background:#161b22;border-bottom:1px solid rgba(0,255,136,0.08)}
.mon-tab{font-size:10px;padding:4px 14px;color:#6b7280;cursor:pointer;border-radius:4px;transition:all 0.15s;letter-spacing:1px}
.mon-tab:hover{color:#c9d1d9}
.mon-tab.active{background:rgba(0,255,136,0.1);color:#00ff88}
.mon-panel{padding:16px;flex:1;overflow-y:auto}
.mon-stat-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.mon-stat-label{font-size:10px;color:#6b7280;letter-spacing:2px}
.mon-stat-val{font-size:18px;font-weight:700;color:#00ff88;font-variant-numeric:tabular-nums}
.mon-graph{height:60px;background:rgba(255,255,255,0.02);border-radius:6px;overflow:hidden;margin-bottom:16px;border:1px solid rgba(0,255,136,0.06)}
.graph-bars{display:flex;align-items:flex-end;height:100%;gap:1px;padding:2px}
.graph-bar{min-width:3px;flex:1;border-radius:1px 1px 0 0;transition:height 0.3s}
.mon-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mon-card{background:rgba(0,255,136,0.02);border:1px solid rgba(0,255,136,0.08);border-radius:6px;padding:10px 12px}
.mon-card-label{font-size:8.5px;color:#4a9eff;letter-spacing:2px;margin-bottom:4px}
.mon-card-val{font-size:12px;color:#e6edf3;font-variant-numeric:tabular-nums}
.proc-header{display:grid;grid-template-columns:60px 1fr 70px 70px;padding:6px 10px;font-size:9px;color:#4a9eff;letter-spacing:2px;border-bottom:1px solid rgba(0,255,136,0.08)}
.proc-row{display:grid;grid-template-columns:60px 1fr 70px 70px;padding:6px 10px;font-size:10.5px;border-radius:4px;transition:background 0.1s}
.proc-row:hover{background:rgba(0,255,136,0.03)}

/* ── TERMINAL ── */
#term-wrap{display:flex;flex-direction:column;height:100%;background:#060809;border-radius:0 0 10px 10px}
#term-out{flex:1;overflow-y:auto;padding:14px 16px;line-height:1.75;font-size:12px;scrollbar-width:thin;scrollbar-color:rgba(0,255,136,0.12) transparent}
.tl{display:block}
.t-prompt{color:#00ff88;font-weight:500}
.t-cmd{color:#e6edf3}
.t-out{color:#6b7280;padding-left:4px}
.t-ok{color:#00ff88;padding-left:4px}
.t-info{color:#4a9eff;padding-left:4px}
.t-warn{color:#febc2e;padding-left:4px}
.t-err{color:#ff5f57;padding-left:4px}
.t-secret{color:#ff79c6;padding-left:4px;font-style:italic}
#term-in-row{display:flex;align-items:center;padding:8px 14px;border-top:1px solid rgba(0,255,136,0.06);background:#060809;flex-shrink:0;border-radius:0 0 10px 10px}
.t-in-prompt{color:#00ff88;font-size:12px;margin-right:8px;white-space:nowrap;font-weight:500}
#term-in{flex:1;background:transparent;border:none;outline:none;font-family:'JetBrains Mono',monospace;font-size:12px;color:#e6edf3;caret-color:#00ff88}

/* ── NOTIFICATIONS ── */
#notif-area{position:fixed;top:16px;right:16px;z-index:99998;display:flex;flex-direction:column;gap:8px;pointer-events:none}
.notif{display:flex;align-items:flex-start;gap:10px;background:#161b22;border:1px solid rgba(0,255,136,0.2);border-radius:8px;padding:12px 14px;min-width:280px;max-width:320px;box-shadow:0 8px 32px rgba(0,0,0,0.8);pointer-events:all;transition:opacity 0.3s,transform 0.3s;animation:notifIn 0.25s ease}
@keyframes notifIn{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}
.notif-icon{width:18px;height:18px;display:flex;align-items:center;flex-shrink:0;margin-top:1px}
.notif-body{flex:1}
.notif-title{font-size:11px;color:#e6edf3;font-weight:600;margin-bottom:2px}
.notif-text{font-size:10px;color:#8b949e;line-height:1.4}
.notif-close{background:none;border:none;color:#6b7280;cursor:pointer;font-size:11px;padding:0 0 0 8px;line-height:1;flex-shrink:0}
.notif-close:hover{color:#c9d1d9}

/* ── SCROLLBAR ── */
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(0,255,136,0.15);border-radius:2px}
::-webkit-scrollbar-thumb:hover{background:rgba(0,255,136,0.25)}

/* ── SELECTION ── */
::selection{background:rgba(0,255,136,0.2);color:#e6edf3}
`