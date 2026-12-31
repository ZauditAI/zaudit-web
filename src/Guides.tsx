import TallyGuide from './TallyGuide';
import {useState} from 'react';
const contact='mailto:vaibhavmaloopm@gmail.com?subject=Zaudit%20migration';
const links=[['/start','Install Zaudit'],['/daily','User guide'],['/imports','Import data'],['/imports/tally','Import from Tally'],['/imports/spreadsheets','From Excel or CSV'],['/imports/other','From other software'],['/shortcuts','Keyboard shortcuts']];
const keys=[['F4','Contra','Choose a transfer voucher'],['F5','Payment','Choose a payment voucher'],['F6','Receipt','Choose a receipt voucher'],['F7','Journal','Choose a journal voucher'],['F8','Sales','Choose a sales ledger voucher'],['F9','Purchase','Choose a purchase ledger voucher'],['Ctrl+A','Review','Review a ledger voucher before posting'],['Alt+C','Create ledger','Create a ledger. In an invoice, select the customer or supplier field first.'],['Cmd+A / C / V / X','Edit text','Select, copy, paste and cut in text fields']];
const prep:Record<string,[string,string][]>={
 '/imports/spreadsheets':[['Keep the source files','Keep your original Excel or CSV export. Preserve account names, identifiers, dates, currencies and amounts.'],['Separate your records','Keep ledgers, customers, suppliers, invoices and payments in separate sheets. Retain invoice references and payment allocations.'],['Check your opening balances','Compare each account with your original trial balance before entering new transactions.']],
 '/imports/other':[['Choose the period','Decide whether you need opening balances or full transaction history. Keep access to your old system.'],['Export the records','Gather the chart of accounts, customers, suppliers, invoices, payments and financial reports as of the same date. Keep inventory and tax details with the original books.'],['Check your exports','Check that the exported totals match the reports in your old software.']]
};
export const guideTitle=(path:string)=>links.find(x=>x[0]===path)?.[1]||'Page not found';
function Example({image,label}:{image:string;label:string}){
 const src='/manual/'+image+'.png';
 return <details className="manual-example"><summary>View screenshot · {label}</summary><a href={src} target="_blank" rel="noreferrer"><img loading="lazy" src={src} alt={label}/></a></details>
}
export default function Guides({path,download}:{path:string;download:()=>void}){
 const [query,setQuery]=useState('');const title=guideTitle(path);
 return <div className="guide-layout wrap"><aside className="guide-nav"><span className="eyebrow">GUIDES</span>{links.map(([url,label])=><a key={url} aria-current={url===path?'page':undefined} href={'#'+url}>{label}</a>)}<a className="guide-contact" href={contact}>Ask for help ↗</a></aside><article className="guide-content"><h1>{title}</h1>
 {path==='/start'&&<>
  <button className="button" onClick={download}>Download Zaudit</button>
  <section className="guide-section"><h2>Install Zaudit Local</h2><p><strong>Windows</strong> · Choose Download EXE and run the installer. Setup may need internet to install Microsoft WebView2. Open Zaudit Local from Start. The installer is unsigned, so Windows may show an unknown-publisher notice.</p><p><strong>Mac with Apple silicon</strong> · Choose Download DMG, open the disk image and drag Zaudit Local to Applications. Apple hasn’t notarized this version, so macOS may block it.</p></section>
  <section className="guide-section"><h2>Open your books</h2><p>For new books, choose <strong>New company</strong>. Enter your business name, currency and financial year. You can work offline without signing in.</p><p>Already have Tally data? On Mac or Windows, use the File menu to choose your company folder, a .1800 file inside it or a ZIP. Zaudit creates a separate company for the import. <a href="#/imports/tally">Follow the Tally import guide →</a></p></section>
  <section className="guide-section"><h2>Record your first payment</h2><p>If you paid ₹500 in cash for stationery, open <strong>Ledgers</strong>. Create Cash under Asset and Stationery under Expense if you need them.</p><p>Press <kbd>F5</kbd> for Payment. Check the date, debit Stationery ₹500 and credit Cash ₹500. Review the voucher, then choose <strong>Post voucher</strong>. Open <strong>Day book</strong> to see the entry.</p><a href="#/daily">Invoices, reports and backups →</a></section>
  <section className="guide-section"><h2>Use AI assistance</h2><p><a href="mailto:vaibhavmaloopm@gmail.com?subject=Try%20Zaudit%20AI">Request an invitation by email</a>. Use the private link in your invitation email to choose a password. Connect to the internet, open <strong>AI assistance</strong> and sign in with that email and password. Start with a test company. AI sends your request and relevant accounting records to online services. Try “Pay ₹500 for stationery from Cash and show me the Cash ledger.” Check the company, date, amounts and ledgers before approving.</p></section></>}
 {path==='/daily'&&<>
 <p className="lead">Follow the steps below in Zaudit Local 0.22 or later. Open any screenshot to see the example with sample data.</p>
 <section className="guide-section">
  <h2>Correct a posted stock invoice</h2>
  <ol className="manual-steps">
   <li>Open <strong>Invoices &amp; bills</strong> and click the invoice reference. You can also open the purchase or sale from <strong>Day book</strong>, the ledger, or <strong>Inventory → Movements → Ledger entry</strong>.
    <Example image="invoice" label="Find Edit invoice and Cancel invoice"/></li>
   <li>Choose <strong>Edit invoice</strong>. Enter a reason, check the new reference and correct the entry. For example, change the quantity from 2 to 3. Choose <strong>Review stock invoice</strong>.</li>
   <li>Check the old and new references, quantity, tax and net due. In this example, three items at ₹100 plus ₹54 IGST bring the total to ₹354. Choose <strong>Post stock invoice</strong>. Zaudit reverses the original and posts the replacement together.
    <Example image="review" label="Review the corrected purchase"/></li>
   <li>To cancel a duplicate without replacing it, choose <strong>Cancel invoice</strong> instead. Check the date, enter the reason and choose <strong>Confirm cancellation</strong>. The bill, stock and ledger entries reverse together. The original stays in the history.
    <Example image="cancel" label="Cancel a duplicate purchase"/></li>
  </ol>
  <p>If a payment, goods return or later stock movement depends on this invoice, check those entries first. Only reverse them if you intend to undo them too. Keep a backup before making corrections.</p>
 </section>
 <section className="guide-section"><h2>Invoices and payments</h2><p>Open <strong>Invoices &amp; bills</strong> to record a sale or purchase with a due date. Record the payment against its bill. Use <strong>Outstanding bills</strong> to check the amount still due after a partial payment.</p></section>
 <section className="guide-section">
  <h2>Item codes and ledger changes</h2>
  <p>Choose <strong>Inventory → New item</strong> and enter the HSN or SAC code, including any leading zeros. Open <strong>Item codes</strong> to check the saved code.</p>
  <Example image="item" label="Enter an item code"/>
  <p>Open <strong>Ledgers → Alter ledger</strong>. Change the name, group or contact details and choose <strong>Save changes</strong>.</p>
  <p>To move a ledger from Asset to Expense, change <strong>Accounting category</strong> and select a matching group or <strong>Ungrouped</strong>. If the ledger has entries, enter a reason. Check earlier reports after saving because the change applies to past entries too.</p>
  <p>If the category is locked, read the reason below it. Choose <strong>Open linked entry</strong> when available. In the example, Zaudit requires an Asset ledger for input IGST. To change the purchase clearing ledger, edit the invoice and select an Expense ledger there. For a separate expense, create a new ledger.</p>
  <Example image="ledger" label="Open an entry linked to a ledger"/>
 </section>
 <section className="guide-section">
  <h2>Create a supplier during a purchase</h2>
  <p>Open <strong>Invoices &amp; bills → New stock invoice</strong>, choose <strong>Purchase</strong> and click <strong>+ Create supplier</strong> beside the supplier field. You can also press <strong>Alt+C</strong> while that field is selected. For sales, choose <strong>+ Create customer</strong>.</p>
  <p>Enter the name. Expand the sections for address and contact information, GST registration, GSTIN, PAN or bank details as needed. Choose <strong>Create ledger</strong> to select the new party and return to the invoice with your entries intact. These details are saved in the local books and backups. Keep backups private.</p>
  <p>Under <strong>GST registration and PAN</strong>, use the effective date on the supplier’s GST certificate. Leave it blank if you don’t know it. The date you created the ledger is unrelated.</p>
  <p>If a warning appears, compare all 15 GSTIN characters with the certificate and check that the PAN matches. Zaudit checks the format and checksum offline. It cannot confirm that a registration is active or belongs to this supplier.</p>
  <Example image="supplier" label="Supplier GSTIN, PAN and registration date"/>
 </section>
 <section className="guide-section">
  <h2>GST and TDS on stock invoices</h2>
  <p>In INR books, choose <strong>Invoices &amp; bills → New stock invoice</strong>. Enter prices before tax. Under <strong>Taxation</strong>, choose CGST plus SGST, IGST, TDS or a combination. Enter the default GST and TDS rates that apply. Zaudit calculates tax after discounts and splits local GST equally between CGST and SGST.</p>
  <p>For different rates on the same invoice, go back to the items. Leave a rate blank to use the default, enter a different rate to override it, or enter 0 to skip that tax on that item. For example, if most items have 18% GST and one has 5%, set the default to 18 and enter 5 on that item.</p>
  <p>Select a separate ledger for each tax. For sales, use Liability for output GST and Asset for TDS receivable. For purchases, use Asset for input GST and Liability for TDS payable. Use the create button below a tax field to add a missing tax ledger without leaving your invoice.</p>
  <Example image="tax" label="Set the default IGST rate and ledger"/>
  <p>Choose <strong>Review stock invoice</strong> and check each amount and the net due before posting.</p>
 </section>
 <section className="guide-section">
  <h2>Return part of a taxed invoice</h2>
  <p>Open <strong>Invoices &amp; bills → Return goods</strong>. Choose the original sale or purchase, enter a return reference and date, then fill in only the quantities being returned. Check the location, enter a reason and, for a purchase, select the expense ledger for any difference in stock value.</p>
  <p>Choose <strong>Review goods return</strong>. Check the GST, TDS and net credit, then choose <strong>Post goods return</strong>. Zaudit updates stock and creates a credit note for a sale or a debit note for a purchase. The final return includes any rounding difference.</p>
  <p>Choose <strong>Apply credit</strong> to reduce an unpaid bill or <strong>Refund a credit</strong> to record a refund. For example, returning half of a ₹100 line with 5% GST and no TDS creates a ₹52.50 note.</p>
 </section>
 <section className="guide-section"><h2>Check your books</h2><p>In <strong>Day book</strong>, open an entry to see both sides. Choose <strong>Period</strong> to change the dates. Use <strong>Trial balance</strong> for ledger balances, <strong>Profit &amp; loss</strong> for income and expenses, or <strong>Balance sheet</strong> for assets and liabilities. Choose <strong>Export CSV</strong> on a report to save a copy.</p></section>
 <section className="guide-section"><h2>Payroll and GST on Windows</h2><p>Under <strong>Overview → Monthly payroll</strong>, choose a month and start a new pay run. Enter each employee’s earnings and deductions, review the amounts and post to create payslips. You supply the statutory deduction amounts.</p><p>Choose <strong>File → Compare GSTR-1 with sales</strong> to check the dates, references and gross totals in a prepared B2B JSON file. Review the results before filing through the GST portal.</p></section>
 <section className="guide-section"><h2>Back up and restore</h2><p>On Windows, choose <strong>File → Back up books</strong> and save the backup somewhere you can recover it if the PC is lost. <strong>File → Restore backup</strong> replaces the current books with the Zaudit backup you choose. To bring in Tally data, use the separate import option.</p><a href="#/shortcuts">Keyboard shortcuts →</a></section></>}
 {path==='/imports'&&<><p className="lead">Zaudit imports ledger history from Tally. For other software and spreadsheets, these guides explain which records to save.</p><div className="guide-choices">{[['tally','Tally','Open a .1800 company folder or a ZIP.'],['spreadsheets','Excel or CSV','Prepare your spreadsheets for a manual transfer.'],['other','Other software','Prepare exports from your current system.']].map(([slug,name,desc])=><a key={slug} href={'#/imports/'+slug}><h2>{name} ↗</h2><p>{desc}</p></a>)}</div></>}
 {path==='/imports/tally'&&<TallyGuide download={download}/>}
 {prep[path]&&<><p className="lead">{path==='/imports/spreadsheets'?'Zaudit can’t import a full set of books from Excel or CSV.':'Zaudit can’t import directly from this software.'} Keep a copy of your records and check the balances before switching.</p><ol className="steps">{prep[path].map(([name,text],i)=><li key={name}><span className="step-number">0{i+1}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}</ol><section className="guide-section"><h2>What to check before switching</h2><ul className="checklist"><li>Every ledger in the trial balance.</li><li>Each outstanding customer and supplier invoice.</li><li>Cash, bank balances and unreconciled payments.</li><li>Stock quantities, values and tax balances in the original system.</li><li>A sample invoice, partial payment and correction.</li></ul></section><a className="button" href={contact}>Ask about moving your books ↗</a><p className="small-note">Send the software name and version first. No need to email your books or passwords.</p></>}
 {path==='/shortcuts'&&<><p className="lead">Press F4 to F9 to choose a voucher type, just as you would in Tally.</p><label className="search-label">Find a shortcut<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try receipt or F6"/></label><div className="shortcut-table"><table><thead><tr><th>Keys</th><th>Action</th><th>In the desktop app</th></tr></thead><tbody>{keys.filter(k=>k.join(' ').toLowerCase().includes(query.toLowerCase())).map(([key,name,detail])=><tr key={key}><td><kbd>{key}</kbd></td><td>{name}</td><td>{detail}</td></tr>)}</tbody></table></div><section className="guide-section"><h2>Invoices and vouchers</h2><p>F8 and F9 choose a ledger voucher type. To create an invoice with a due date and track partial payments, use Invoices &amp; bills.</p><h2>On a Mac keyboard</h2><p>You may need Fn with a function key. Use the on-screen buttons if macOS handles a key itself. In text fields, Cmd+A selects text. Ctrl+A opens the voucher for review.</p><h2>What is not included</h2><p>Some Tally shortcuts for stock, taxes and orders are unavailable in Zaudit.</p></section></>}
 {!links.some(x=>x[0]===path)&&<a href="#/">Return home →</a>}
 </article></div>
}
