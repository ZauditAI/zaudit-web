export default function TallyGuide({download}: {download: () => void}) {
  return <>
    <p className="lead">Import ledgers and vouchers from a Tally company ZIP on Windows or Mac. You can do this offline without installing Tally.</p>

    <section className="guide-section">
      <h2>1. Find your company files</h2>
      <p><strong>If you have a ZIP,</strong> open it and check that one company folder contains <code>Manager.1800</code>, <code>TranMgr.1800</code> and <code>VchStatus.1800</code>. Keep the other files with them. If all three are there, go to step 3.</p>
      <p><strong>If you have the company files,</strong> search for <code>TranMgr.1800</code> in File Explorer. Open its folder. If several companies appear, ask your bookkeeper which folder belongs to your business. If they use TallyPrime, its Data menu shows the company data location. <a href="https://help.tallysolutions.com/tally-prime/set-up-tally-prime/set-up-tallyprime-auto-login-language-multiple-addresses/">Find the data location in TallyPrime ↗</a></p>
      <p><strong>TBK, .900 and XML files</strong> won’t work here. Ask your bookkeeper for a ZIP of the company folder with the three .1800 files above.</p>
    </section>

    <section className="guide-section">
      <h2>2. Make a ZIP of the company folder</h2>
      <p>If the company is open in Tally, have everyone close it so the files are copied together. Copy the whole company folder to your Desktop. Keep the original in place.</p>
      <p><strong>Windows:</strong> Right-click the copied folder and choose <strong>Compress to ZIP file</strong> or <strong>Send to → Compressed (zipped) folder</strong>.</p>
      <p><strong>Mac:</strong> In Finder, Control-click the copied folder and choose <strong>Compress</strong>. A file ending in <code>.zip</code> appears beside it. If you made the ZIP on a different computer, copy it to the one running Zaudit.</p>
    </section>

    <section className="guide-section">
      <h2>3. Install and open Zaudit Local</h2>
      <button className="button" onClick={download}>Download Zaudit</button>
      <p><strong>Windows:</strong> Download the EXE, run it, then open <strong>Zaudit Local</strong> from Start. <strong>Apple silicon Mac:</strong> Download the DMG, open it, drag Zaudit Local to Applications and open it from there. <a href="#/start">Installation details →</a></p>
    </section>

    <section className="guide-section">
      <h2>4. Import the ZIP</h2>
      <p>In the Zaudit desktop app, choose <strong>File → Import Tally voucher history…</strong>. On Mac, the File menu is at the top of your screen. Select the ZIP you saved and click <strong>Open</strong>.</p>
      <p>If the ZIP contains multiple supported company folders, choose the folder you want and click <strong>Review selected company</strong>. Check the folder number against your source. Repeat for each company.</p>
      <p><strong>Mac:</strong> Enter a name you’ll recognise and click <strong>Import company</strong>. <strong>Windows:</strong> A list of the source entries opens in your browser. Switch back to Zaudit and click <strong>Yes</strong>.</p>
      <p>Zaudit creates a separate company in Indian rupees. Importing the same ZIP again opens the same set of books without adding duplicate entries.</p>
    </section>

    <section className="guide-section">
      <h2>5. Check your first entry</h2>
      <p>Choose the imported company from the company list. Open <strong>Day book</strong> and set <strong>Period</strong> to dates covered by your backup. Find a payment you recognise. Open it and compare the date, voucher number, ledgers and amount with your records.</p>
      <p>Open <strong>Trial balance</strong> and compare each ledger balance with your Tally figures for the same date. Keep your original backup. Zaudit skips invoice settlements, stock movements, GST details and edit history.</p>
    </section>

    <section className="guide-section">
      <h2>Use AI with your imported books</h2>
      <p>Select the company you imported, connect to the internet and open <strong>AI assistance</strong>. Sign in with your invited account. If the app asks you to activate your trial, <a href="mailto:vaibhavmaloopm@gmail.com?subject=Try%20Zaudit%20AI">email us for access</a>.</p>
      <p>Try “Show the Cash ledger for April 2025.” Use a ledger name and dates from your company. Choose <strong>Make a plan</strong>. Zaudit sends your request and relevant company records to its AI providers and checks the proposed steps on your computer.</p>
      <p>To record a real payment, include the date, amount, expense ledger and bank or cash ledger. Check those details in the preview, then choose <strong>Approve and run workflow</strong>. Open <strong>Day book</strong> to check the entry. Check the outstanding balance in Zaudit before applying a payment to an older invoice.</p>
    </section>

    <section className="guide-section">
      <h2>If you get stuck</h2>
      <p><strong>No import option?</strong> Install the latest version of Zaudit Local and reopen the app.</p>
      <p><strong>ZIP rejected?</strong> Check that the three files in step 1 are together in one folder inside the ZIP. The ZIP can be up to 256 MB. Each of the three required files can be up to 64 MB. Keep each company in its own folder. Avoid nested ZIP files and password protection. Never split a data file. If Zaudit still shows an error, send us the message and your app version. Keep your company files private.</p>
      <a href="mailto:vaibhavmaloopm@gmail.com?subject=Help%20importing%20Tally%20books">Email for import help →</a>
    </section>
  </>;
}
