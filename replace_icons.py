#!/usr/bin/env python3
"""
Ganti semua emoji di app/page.js dengan Lucide SVG icons.
Jalankan dari root project: python3 replace_icons.py
"""
import re, sys, os

FILE = "app/page.js"
if not os.path.exists(FILE):
    print(f"Error: {FILE} not found. Run from project root.")
    sys.exit(1)

with open(FILE, "r") as f:
    code = f.read()

# ─── SVG ICON DEFINITIONS ────────────────────────────────────────────────────
U = {
  "user":       '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  "folder":     '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  "zap":        '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  "filetext":   '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  "terminal":   '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  "activity":   '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  "folderopen": '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4l2 2h4a2 2 0 0 1 2 2v1"/><path d="M5 19h14a2 2 0 0 0 2-2l-1-5a2 2 0 0 0-2-2H4"/></svg>',
  "fileedit":   '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  "wifi":       '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
  "volume2":    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
  "battery":    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/></svg>',
  "battlow":    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#febc2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/></svg>',
  "battalert":  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5f57" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/><line x1="10" y1="10" x2="10" y2="14"/></svg>',
  "refresh":    '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  "palette":    '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  "power":      '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>',
  "termsmall":  '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  "foldsmall":  '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  "zapsmall":   '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  "rocket":     '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
  "wrench":     '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  "box":        '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
  "settings":   '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  "cloud":      '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
  "download":   '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  "mappin":     '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  "heart":      '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#ff5f57" stroke="#ff5f57" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  "menu":       '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  "linuxterm":  '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><polyline points="8 14 10 12 8 10"/><line x1="12" y1="14" x2="16" y2="14"/></svg>',
}

# ─── ICON_DEFS JS constant to inject into page.js ───────────────────────────
ICON_DEFS_JS = "\n/* ─── LUCIDE SVG ICONS ───────────────────────────────────────────────── */\nconst ICO = {\n"
for k, v in U.items():
    # Escape backticks in SVG (none expected but safe)
    v_esc = v.replace('`', '\\`')
    ICON_DEFS_JS += f"  {k}: `{v_esc}`,\n"
ICON_DEFS_JS += "}\n\n"

# ─── REPLACE FUNCTIONS ──────────────────────────────────────────────────────
changes = 0

def rep(old, new, src):
    global changes
    if old in src:
        changes += 1
        return src.replace(old, new)
    return src

# 1. Inject ICO object before startBoot function
code = rep(
    "function startBoot() {",
    ICON_DEFS_JS + "function startBoot() {",
    code
)

# 2. Desktop icons array — emoji property → icon, dicon-emoji → dicon-icon
code = rep(
    "{id:'about',    emoji:'\U0001f464', label:'About Me'},",
    "{id:'about',    icon:ICO.user,       label:'About Me'},",
    code
)
code = rep(
    "{id:'projects', emoji:'\U0001f4c1', label:'Projects'},",
    "{id:'projects', icon:ICO.folder,    label:'Projects'},",
    code
)
code = rep(
    "{id:'skills',   emoji:'\u26a1', label:'Skills'},",
    "{id:'skills',   icon:ICO.zap,        label:'Skills'},",
    code
)
code = rep(
    "{id:'cv',       emoji:'\U0001f4c4', label:'CV'},",
    "{id:'cv',       icon:ICO.filetext,   label:'CV'},",
    code
)
code = rep(
    "{id:'terminal', emoji:'\U0001f4bb', label:'Terminal'},",
    "{id:'terminal', icon:ICO.terminal,   label:'Terminal'},",
    code
)
code = rep(
    "{id:'monitor',  emoji:'\U0001f4ca', label:'System Monitor'},",
    "{id:'monitor',  icon:ICO.activity,   label:'System Monitor'},",
    code
)
# files emoji has variation selector \ufe0f
for old_files in [
    "{id:'files',    emoji:'\U0001f5c2\ufe0f', label:'File Manager'},",
    "{id:'files',    emoji:'\U0001f5c2', label:'File Manager'},",
]:
    code = rep(old_files, "{id:'files',    icon:ICO.folderopen, label:'File Manager'},", code)
code = rep(
    "{id:'notes',    emoji:'\U0001f4dd', label:'Notepad'},",
    "{id:'notes',    icon:ICO.fileedit,   label:'Notepad'},",
    code
)

# 3. Change .map destructuring from emoji to icon
code = rep(
    ".map(({id,emoji,label})=>(",
    ".map(({id,icon,label})=>(",
    code
)

# 4. Replace <span className="dicon-emoji">{emoji}</span>
code = rep(
    '<span className="dicon-emoji">{emoji}</span>',
    '<span className="dicon-icon" dangerouslySetInnerHTML={{__html:icon}}/>',
    code
)

# 5. Context menu emoji → SVG+text
code = rep(
    ">\U0001f4bb Open Terminal<",
    ' dangerouslySetInnerHTML={{__html:ICO.termsmall+\' Open Terminal\'}}><',
    code
)
code = rep(
    ">\U0001f5c2\ufe0f Open File Manager<",
    ' dangerouslySetInnerHTML={{__html:ICO.foldsmall+\' Open File Manager\'}}><',
    code
)
code = rep(
    ">\U0001f5c2 Open File Manager<",
    ' dangerouslySetInnerHTML={{__html:ICO.foldsmall+\' Open File Manager\'}}><',
    code
)
code = rep(
    ">\U0001f504 Refresh Desktop<",
    ' dangerouslySetInnerHTML={{__html:ICO.refresh+\' Refresh Desktop\'}}><',
    code
)
code = rep(
    ">\U0001f3a8 Toggle Theme<",
    ' dangerouslySetInnerHTML={{__html:ICO.palette+\' Toggle Theme\'}}><',
    code
)
code = rep(
    ">\u23fb Shut Down<",
    ' dangerouslySetInnerHTML={{__html:ICO.power+\' Shut Down\'}}><',
    code
)

# 6. Taskbar start icon
code = rep(
    '<span className="tb-start-icon">\u26a1</span>',
    '<span className="tb-start-icon" dangerouslySetInnerHTML={{__html:ICO.zapsmall}}/>',
    code
)

# 7. Taskbar tray icons
code = rep(
    'title="Network: Connected">\U0001f4f6<',
    'title="Network: Connected" dangerouslySetInnerHTML={{__html:ICO.wifi}}><',
    code
)
code = rep(
    'title="Sound">\U0001f50a<',
    'title="Sound" dangerouslySetInnerHTML={{__html:ICO.volume2}}><',
    code
)
code = rep(
    'title="Battery">\U0001f50b<',
    'title="Battery" dangerouslySetInnerHTML={{__html:ICO.battery}}><',
    code
)

# 8. CFG icons (window titlebar icons in JS)
cfg_emoji_map = [
    ("icon:'\U0001f464'", "icon:ICO.user"),
    ("icon:'\U0001f4c1'", "icon:ICO.folder"),
    ("icon:'\u26a1'",     "icon:ICO.zap"),
    ("icon:'\U0001f4c4'", "icon:ICO.filetext"),
    ("icon:'\U0001f4bb'", "icon:ICO.terminal"),
    ("icon:'\U0001f4ca'", "icon:ICO.activity"),
    ("icon:'\U0001f5c2\ufe0f'", "icon:ICO.folderopen"),
    ("icon:'\U0001f5c2'", "icon:ICO.folderopen"),
    ("icon:'\U0001f4dd'", "icon:ICO.fileedit"),
]
for old, new in cfg_emoji_map:
    code = rep(old, new, code)

# 9. Battery simulation — textContent → innerHTML with SVG
code = rep(
    "el.textContent=bat>80?'\U0001f50b':bat>30?'\U0001fab4':'\U0001f534'",
    "el.innerHTML=bat>80?ICO.battery:bat>30?ICO.battlow:ICO.battalert",
    code
)

# 10. showNotif calls — emoji args
code = rep("showNotif('\U0001f680','", "showNotif(ICO.rocket,'", code)
code = rep("showNotif('\U0001f504','", "showNotif(ICO.refresh,'", code)
code = rep("showNotif('\U0001f3a8','", "showNotif(ICO.palette,'", code)

# 11. File manager file icons
fm_map = [
    ("{icon:'\U0001f4c1',name:'projects'",  "{icon:ICO.folder,name:'projects'"),
    ("{icon:'\U0001f4c1',name:'skills'",    "{icon:ICO.folder,name:'skills'"),
    ("{icon:'\U0001f4c1',name:'.config'",   "{icon:ICO.folder,name:'.config'"),
    ("{icon:'\U0001f4c4',name:'README.md'", "{icon:ICO.filetext,name:'README.md'"),
    ("{icon:'\U0001f4c4',name:'cv.pdf'",    "{icon:ICO.filetext,name:'cv.pdf'"),
    ("{icon:'\U0001f527',name:'.bashrc'",   "{icon:ICO.wrench,name:'.bashrc'"),
    ("{icon:'\U0001f433',name:'docker-compose.yml'", "{icon:ICO.box,name:'docker-compose.yml'"),
    ("{icon:'\u2699\ufe0f',name:'.gitconfig'", "{icon:ICO.settings,name:'.gitconfig'"),
    ("{icon:'\u2699',name:'.gitconfig'",    "{icon:ICO.settings,name:'.gitconfig'"),
]
for old, new in fm_map:
    code = rep(old, new, code)

# 12. File manager view button ☰
code = rep(
    '><\u2630</div>',
    ' dangerouslySetInnerHTML={{__html:ICO.menu}}></div>',
    code
)
# In JS innerHTML string
code = rep(
    'class="fm-view-btn" title="List view">\u2630<',
    'class="fm-view-btn" title="List view">${ICO.menu}<',
    code
)

# 13. Certifications in skills window
code = rep(
    ">\U0001f433 Docker Certified Associate ",
    ">${ICO.box} Docker Certified Associate ",
    code
)
code = rep(
    ">\U0001f427 LFCS Linux Foundation ",
    ">${ICO.linuxterm} LFCS Linux Foundation ",
    code
)
code = rep(
    ">\u2601\ufe0f AWS Cloud Practitioner ",
    ">${ICO.cloud} AWS Cloud Practitioner ",
    code
)
code = rep(
    ">\u2601 AWS Cloud Practitioner ",
    ">${ICO.cloud} AWS Cloud Practitioner ",
    code
)

# 14. CV buttons
code = rep(
    ">\u2b07 DOWNLOAD PDF<",
    ">${ICO.download} DOWNLOAD PDF<",
    code
)
code = rep(
    ">\U0001f4bb View in Terminal<",
    ">${ICO.termsmall} View in Terminal<",
    code
)

# 15. Contact location icon
code = rep(
    ">\U0001f4cd ${p.location}<",
    ">${ICO.mappin} ${p.location}<",
    code
)

# 16. Neofetch penguin
code = rep(
    "' |   v1.0  \U0001f427   |',",
    "' |   v1.0  [LX] |',",
    code
)

# 17. cat README heart
code = rep(
    "'Built with \u2764\ufe0f  by Aldo",
    "'Built with ${ICO.heart} by Aldo",
    code
)
code = rep(
    "'Built with \u2764  by Aldo",
    "'Built with ${ICO.heart} by Aldo",
    code
)

# 18. Update CSS: .dicon-emoji → .dicon-icon
code = rep(
    ".dicon-emoji{font-size:24px;filter:drop-shadow(0 2px 8px rgba(0,255,136,0.2))}",
    ".dicon-icon{width:20px;height:20px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 2px 8px rgba(0,255,136,0.25))}",
    code
)
# Fallback CSS pattern
code = re.sub(
    r'\.dicon-emoji\{[^}]+\}',
    ".dicon-icon{width:20px;height:20px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 2px 8px rgba(0,255,136,0.25))}",
    code
)

# 19. .tb-tray-icon CSS — font-size no longer applicable for SVG
code = re.sub(
    r'(\.tb-tray-icon\{)[^}]+(font-size:[^;]+;)',
    r'\1display:flex;align-items:center;',
    code
)
code = re.sub(
    r'\.tb-tray-icon\{font-size:12px;',
    '.tb-tray-icon{display:flex;align-items:center;',
    code
)

# 20. .notif-icon CSS — font-size to width/height for SVG
code = re.sub(
    r'\.notif-icon\{font-size:18px;',
    '.notif-icon{width:18px;height:18px;display:flex;align-items:center;',
    code
)

# 21. .tb-start-icon CSS
code = re.sub(
    r'\.tb-start-icon\{font-size:14px\}',
    '.tb-start-icon{display:flex;align-items:center;justify-content:center}',
    code
)

# Write output
with open(FILE, "w") as f:
    f.write(code)

print(f"Done! Made {changes} replacements in {FILE}")
