# Contact form -> Google Sheet setup

Flow: website form -> `/api/contact` (our server) -> Google Apps Script web app -> Google Sheet row.
The script URL and secret live only in server env vars.

## 1. Sheet
1. Create a new Google Sheet (e.g. "Guruji Contact Form").
2. Rename the first tab to `Messages`.
3. Row 1 headers: `Time | Name | Email | Phone | Subject | Message`

## 2. Apps Script
1. In the Sheet: Extensions -> Apps Script.
2. Replace the code with the script below. Change `SECRET` to a long random string (keep it, you need it in step 4).
3. Deploy -> New deployment -> type **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Authorize when asked, then copy the **Web app URL** (ends with `/exec`).

```js
const SECRET = "CHANGE_ME_TO_A_LONG_RANDOM_STRING";

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.secret !== SECRET) return out({ ok: false, error: "unauthorized" });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Messages");
    // Prefix with ' so text like "=SUM(...)" is never executed as a formula.
    const safe = (v) => "'" + String(v || "");
    sheet.appendRow([new Date(), safe(d.name), safe(d.email), safe(d.phone), safe(d.subject), safe(d.message)]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
```

Optional email alert: add inside `doPost` before `return out({ ok: true })`:
`MailApp.sendEmail("you@example.com", "New contact: " + d.name, d.message + "\n\n" + d.email + " " + d.phone);`

## 3. Env vars
Create `.env.local` in the project root (it is git-ignored):

```
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXXXXXX/exec
GOOGLE_SCRIPT_SECRET=the same string as SECRET in the script
```

Restart `npm run dev`. On the live host (e.g. Vercel) add the same two variables in its settings and redeploy.

## 4. After changing the script
Apps Script needs Deploy -> Manage deployments -> edit -> **New version** for changes to go live (the URL stays the same).
