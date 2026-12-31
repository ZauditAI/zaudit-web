export default function TallyGuide({download}: {download: () => void}) {
  return <>
    <p className="lead">Open a Tally company folder directly on Windows or Mac with Zaudit 0.23 or later. You can import offline without installing Tally.</p>

    <section className="guide-section">
      <h2>1. Find your company files</h2>
      <p><strong>If you have a ZIP,</strong> open it and check that one company folder contains <code>Manager.1800</code>, <code>TranMgr.1800</code> and <code>VchStatus.1800</code>. Keep <code>Company.1800</code> with them too. Some older companies need it to date their opening balances. If all three are there, go to step 3.</p>
      <p><strong>If you have the company files,</strong> search for <code>TranMgr.1800</code> in File Explorer or Finder. Open its folder. If several companies appear, ask your bookkeeper which folder belongs to your business. If they use TallyPrime, its Data menu shows the company data location. <a href="https://help.tallysolutions.com/tally-prime/set-up-tally-prime/set-up-tallyprime-auto-login-language-multiple-addresses/">Find the data location in TallyPrime ↗</a></p>
      <p><strong>TBK, .900 and XML files</strong> won’t work here. Ask your bookkeeper for a copy of the numbered company folder with the three .1800 files above.</p>
    </section>

    <section className="guide-section">
      <h2>2. Copy the company folder</h2>
      <p>Have everyone close the company in Tally. Copy the whole numbered folder, for example <code>100001</code>, to your computer. Leave the original in place.</p>
      <p>Keep <code>Manager.1800</code>, <code>TranMgr.1800</code> and <code>VchStatus.1800</code> together. Choosing one file tells Zaudit where to find the other two. A single file on its own is incomplete. Copy <code>Company.1800</code> as well, especially for older data.</p>
    </section>

    <section className="guide-section">
      <h2>3. Install and open Zaudit Local</h2>
      <button className="button" onClick={download}>Download Zaudit</button>
      <p><strong>Windows:</strong> Download the EXE, run it, then open <strong>Zaudit Local</strong> from Start. <strong>Apple silicon Mac:</strong> Download the DMG, open it, drag Zaudit Local to Applications and open it from there. <a href="#/start">Installation details →</a></p>
    </section>

    <section className="guide-section">
      <h2>4. Open the company in Zaudit</h2>
      <p><strong>Windows</strong> — Choose <strong>File → Import Tally company folder…</strong> and select the numbered folder. To pick a file instead, choose <strong>File → Import Tally voucher history…</strong> and open <code>Manager.1800</code> or your ZIP.</p>
      <p><strong>Mac</strong> — Choose <strong>File → Import Tally voucher history…</strong> in the menu bar. Select the numbered folder, <code>Manager.1800</code> inside it or a ZIP. Click <strong>Open</strong>.</p>
      <p>If the ZIP contains multiple supported company folders, choose the folder you want and click <strong>Review selected company</strong>. Check the folder number against your source. Repeat for each company.</p>
      <p><strong>Mac:</strong> Enter a name you’ll recognise and click <strong>Import company</strong>. <strong>Windows:</strong> A list of the source entries opens in your browser. Switch back to Zaudit and click <strong>Yes</strong>.</p>
      <p>Zaudit creates a separate company in Indian rupees. Opening the same data again keeps the existing books unchanged, even if you switch from a ZIP to a folder. An earlier import will keep its existing groups. A changed backup creates a separate company.</p>
    </section>

    <section className="guide-section">
      <h2>5. Check your first entry</h2>
      <p>Choose the imported company from the company list. Open <strong>Day book</strong> and set <strong>Period</strong> to dates covered by your backup. Find a payment you recognise. Open it and compare the date, voucher number, ledgers and amount with your records.</p>
      <p>Open <strong>Trial balance</strong> and compare each ledger balance with your Tally figures for the same date. Keep your original backup. New imports check each posting and both sides of each ledger against the decoded data. In the source register, review opening balances, ledger totals and any monthly Duties &amp; Taxes entries. Records outside the voucher index stay in the register and do not post.</p>
      <p>If Tally stored opening amounts in the ledgers without an opening voucher, Zaudit checks the two start dates in <code>Company.1800</code>. When they match, it creates one opening journal. You may see one extra entry in the Day book. Compare it with the opening balances in the source register.</p>
      <p>Keep the original books for bill allocations, stock movements, GST filing details and edit history. The import does not recreate those records.</p>
    </section>

    <section className="guide-section">
      <h2>Use AI with your imported books</h2>
      <p>Select the company you imported, connect to the internet and open <strong>AI assistance</strong>. Sign in with your invited account. If the app asks you to activate your trial, <a href="mailto:vaibhavmaloopm@gmail.com?subject=Try%20Zaudit%20AI">email us for access</a>.</p>
      <p>Try “Show the Cash ledger for April 2025.” Use a ledger name and dates from your company. Choose <strong>Make a plan</strong>. Zaudit sends your request and relevant company records to its AI providers and checks the proposed steps on your computer.</p>
      <p>To record a real payment, include the date, amount, expense ledger and bank or cash ledger. Check those details in the preview, then choose <strong>Approve and run workflow</strong>. Open <strong>Day book</strong> to check the entry. Imported vouchers do not create outstanding bills. Check older invoices against the original records.</p>
    </section>

    <section className="guide-section">
      <h2>If you get stuck</h2>
      <p><strong>No import option?</strong> Install the latest version of Zaudit Local and reopen the app.</p>
      <p><strong>Import rejected?</strong> Check that the three files in step 1 are together in one folder and from the same backup. The ZIP can be up to 256 MB. Each of the three required files can be up to 64 MB. Keep each company in its own folder. Avoid nested ZIP files and password protection. Never split a data file. If Zaudit still shows an error, send us the message and your app version. Keep your company files private.</p>
      <a href="mailto:vaibhavmaloopm@gmail.com?subject=Help%20importing%20Tally%20books">Email for import help →</a>
    </section>
  </>;
}
