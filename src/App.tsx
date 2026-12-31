import DesktopDownloads, { type DesktopRelease } from './DesktopDownloads';
import Guides, {guideTitle} from './Guides';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, Download, X, Menu, Plus, ReceiptText, Wallet, BookOpen } from 'lucide-react';


const examples = {
  sales: {title:'Sales', amount:'₹48,200', caption:'Sales this month', columns:['Invoice','Customer','Amount','Status'], rows:[['INV-104','Mehta Stores','₹12,400','Paid'],['INV-103','Asha Traders','₹8,600','Due'],['INV-102','Green Leaf Café','₹18,000','Paid'],['INV-101','Kumar & Sons','₹9,200','Paid']]},
  payments: {title:'Payments',amount:'₹8,600',caption:'Unpaid invoices',columns:['Customer','Invoice','Balance','Due date'],rows:[['Asha Traders','INV-103','₹8,600','30 Oct'],['Mehta Stores','INV-104','₹0','Paid'],['Green Leaf Café','INV-102','₹0','Paid'],['Kumar & Sons','INV-101','₹0','Paid']]},
  reports: {title:'Reports',amount:'₹39,600',caption:'Payments received',columns:['Ledger','Type','Debit','Credit'],rows:[['Cash','Asset','₹39,600','—'],['Customers','Asset','₹8,600','—'],['Sales','Income','—','₹48,200'],['Total','','₹48,200','₹48,200']]}
};
export default function App(){
 const [path,setPath]=useState(location.hash.startsWith('#/')?location.hash.slice(1):'/');
 useEffect(()=>{const change=()=>{if(['#pricing','#questions'].includes(location.hash)){setPath('/');setMenu(false);requestAnimationFrame(()=>document.getElementById('questions')?.scrollIntoView());return;}if(!location.hash.startsWith('#/'))return;setPath(location.hash.slice(1));setMenu(false);window.scrollTo(0,0);};window.addEventListener('hashchange',change);if(['#pricing','#questions'].includes(location.hash))change();return()=>window.removeEventListener('hashchange',change);},[]);
 useEffect(()=>{document.title=path==='/'?'Zaudit — Accounting for small businesses':guideTitle(path)+' — Zaudit';},[path]);
 const [tab,setTab]=useState<keyof typeof examples>('sales');
 const [modal,setModal]=useState<'download'|'signin'|null>(null);
 const [menu,setMenu]=useState(false);const [release,setRelease]=useState<DesktopRelease|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);const example=examples[tab];
 useEffect(()=>{fetch('/release.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(setRelease).catch(()=>setRelease(null));},[]);
 useEffect(()=>{if(modal)dialog.current?.showModal();else dialog.current?.close();},[modal]);
 const close=()=>setModal(null);
 return <><a className="skip" href="#main">Skip to content</a>
 <header className="header"><a className="wordmark" href="#/" aria-label="Zaudit home"><span className="brand-mark">z</span>zaudit<span className="brand-dot">.</span></a>
 <nav className={menu?'nav open':'nav'} aria-label="Main navigation"><a href="#/start">Setup</a><a href="#/daily">User guide</a><a href="#/imports">Import data</a><a href="#/shortcuts">Shortcuts</a></nav>
 <div className="header-actions"><button className="text-button signin" onClick={()=>setModal('signin')}>AI access</button><button className="button small" onClick={()=>setModal('download')}>Download <Download size={16}/></button><button className="menu-button" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
 <main id="main">{path!=='/'?<Guides key={path} path={path} download={()=>setModal("download")}/>:<><section className="hero wrap"><div className="hero-copy">
   <h1>Accounting for small businesses</h1>
   <p>Create invoices, track payments and manage stock. Zaudit is free and works offline.</p>
   <div className="hero-actions">
    <button className="button" onClick={()=>setModal('download')}>Download Zaudit <Download size={18}/></button>
    <a className="quiet-link" href="#/imports/tally">Import from Tally <ArrowRight size={17}/></a>
   </div>
   <div className="hero-note">Early access for Windows and Macs with Apple silicon</div>
  </div>
 <div className="product-frame" id="example"><div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>Zaudit</span><span className="example-label">Sample data</span></div><div className="product-body"><aside className="product-sidebar"><div className="store-avatar">M</div><strong>Malhotra &amp; Co.</strong><div className="sidebar-divider"/><button className={tab==='sales'?'selected':''} onClick={()=>setTab('sales')}><ReceiptText size={16}/>Sales</button><button className={tab==='payments'?'selected':''} onClick={()=>setTab('payments')}><Wallet size={16}/>Payments</button><button className={tab==='reports'?'selected':''} onClick={()=>setTab('reports')}><BookOpen size={16}/>Reports</button><div className="sidebar-bottom"><span className="tiny-dot"/> On this computer</div></aside><div className="product-content"><div className="product-title"><h2>{example.title}</h2><span>October 2026</span></div><div className="balance"><span>{example.caption}</span><strong>{example.amount}</strong></div><div className="table-scroll"><table><thead><tr>{example.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{example.rows.map((row,i)=><tr key={i}>{row.map((c,j)=><td key={j}>{j===3&&['Paid','Due'].includes(c)?<span className={'badge '+c.toLowerCase()}>{c}</span>:c}</td>)}</tr>)}</tbody></table></div></div></div></div></section>
 <section className="migration-band wrap"><div><h2>Keyboard shortcuts</h2><p>F4 to F9 open the same voucher types as in Tally.</p><a className="inline-link" href="#/shortcuts">View all shortcuts →</a></div><div className="key-strip">{[["F4","Contra"],["F5","Payment"],["F6","Receipt"],["F7","Journal"],["F8","Sales"],["F9","Purchase"]].map(([key,label])=><a href="#/shortcuts" key={key}><kbd>{key}</kbd><span>{label}</span></a>)}</div></section>
 <section className="section wrap faq" id="questions">
  <div><h2>Common questions</h2><a className="inline-link" href="#/daily">Read the user guide →</a></div>
  <div className="faq-list">{[
   ['Do I need an account?', 'You can keep your books for free without signing in. Only AI assistance requires an account and an internet connection.'],
   ['Where does Zaudit save my data?', 'Your books stay on your computer. Save backups on a separate drive. If you use AI, Zaudit sends your request and the relevant records to its AI providers.'],
   ['What can I import from Tally?', <>Choose a supported .1800 company folder, a file inside it or a ZIP. Zaudit imports ledger groups, opening balances and voucher entries. Bill allocations, stock movements, GST return details and edit history stay in Tally. <a href="#/imports/tally">See the import instructions</a>.</>],
   ['Can I record GST and TDS?', 'Yes. You can set GST and TDS rates for each item on a stock invoice. You still need to file returns on the GST portal.'],
   ['How does payroll work?', 'On Windows, enter each employee’s earnings and deductions to create payslips. You calculate statutory deductions yourself.'],
   ['How do I try the AI features?', <>You can ask Zaudit to check a balance or prepare an entry. You review changes before they’re posted. <a href="mailto:vaibhavmaloopm@gmail.com?subject=Try%20Zaudit%20AI">Email us for an invitation</a>.</>]
 ].map(([q,a])=><details key={String(q)}><summary>{q}<Plus size={17}/></summary><p>{a}</p></details>)}</div></section>
 </>}</main><footer className="footer wrap"><a href="#/" className="wordmark"><span className="brand-mark">z</span>zaudit.</a><div><button className="text-button" onClick={()=>setModal('download')}>Download</button><a href="#/start">Setup guide</a><a href="#/imports">Import data</a><a href="mailto:vaibhavmaloopm@gmail.com">Contact</a><a href="#/shortcuts">Shortcuts</a><span>© 2026 Zaudit</span></div></footer>
 <dialog ref={dialog} onCancel={close} onClick={e=>{if(e.target===dialog.current)close();}}><button className="dialog-close" aria-label="Close" onClick={close}><X size={21}/></button>{modal==='download'?<DesktopDownloads release={release} close={close}/>:<><h2>AI assistance</h2><p>To try AI, request an invitation by email. Use the link in your invitation to set a password.</p><p>Already have an account? Open Zaudit Local, choose <strong>AI assistance</strong> and sign in.</p><a className="button" href="mailto:vaibhavmaloopm@gmail.com?subject=Try%20Zaudit%20AI">Request AI access <ArrowUpRight size={17}/></a><p><button className="text-button" onClick={()=>setModal('download')}>Download Zaudit →</button></p></>}</dialog>
 </>;
}
