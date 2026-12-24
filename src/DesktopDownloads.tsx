import { useState } from 'react';
import { Apple, Download, Monitor } from 'lucide-react';

type Package = { url: string; label: string; sha256: string; bytes: number; architectures?: string[] };
export type DesktopRelease = { version: string; notarized?: boolean; downloads: Record<string, Package> };

export default function DesktopDownloads({ release, close }: { release: DesktopRelease | null; close: () => void }) {
  const [copied, setCopied] = useState('');
  const mac = release?.downloads.mac;
  const windows = release?.downloads.windows;
  const rows = [
    ...(windows ? [{ key: 'windows', item: windows, title: 'Windows', detail: '64-bit installer', icon: Monitor }] : []),
    ...(mac ? [{ key: 'mac', item: mac, title: 'Mac', detail: mac.architectures?.includes('x86_64') ? 'Intel and Apple Silicon · macOS 13+' : 'Apple Silicon · macOS 13+', icon: Apple }] : [])
  ];
  return <>
    <h2>Download Zaudit</h2>
    {release && <p>Version {release.version.split('-')[0]} · Early access</p>}
    <div className="download-list">{rows.map(({key,item,title,detail,icon:Icon}) =>
      <div className="download-row" key={key}><Icon/><div><strong>{title}</strong><span>{detail} · {(item.bytes / 1_000_000).toFixed(1)} MB</span></div>
        <a className="button small" href={item.url} download>Download {key === 'mac' ? 'DMG' : 'EXE'} <Download size={15}/></a>
      </div>)}</div>
    {!rows.length && <p>Can’t see the downloads? Refresh the page.</p>}
    {windows && <p><strong>Windows</strong> — Run setup, then open Zaudit Local from Start. Windows may flag the unsigned installer.</p>}
    {mac && <p><strong>Mac</strong> — Open the disk image and drag Zaudit Local to Applications. {release?.notarized ? 'The app is signed and notarized.' : 'Apple hasn’t notarized this version, so macOS may block it.'}</p>}
    <p><a href="#/start" onClick={close}>Installation guide</a> · <a href="#/imports/tally" onClick={close}>Import from Tally</a></p>
    {!!rows.length && <details><summary>Verify your download</summary>{rows.map(({key,item,title}) =>
      <div className="checksum" key={key}><strong>{title} · SHA-256</strong><code>{item.sha256}</code><button className="text-button" onClick={async()=>{await navigator.clipboard.writeText(item.sha256);setCopied(key)}}>{copied===key?'Copied':'Copy checksum'}</button></div>
    )}</details>}
  </>;
}
