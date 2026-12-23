Bishoftu Polytechnic College - Feedback website, backend and staff dashboard

FILES
  index.html        Public feedback form (logo, three languages).
  admin.html        Staff dashboard (sign in with an access code, read feedback, mark New/Read/Done, export CSV).
  backend/Code.gs   The backend (Google Apps Script). Saves feedback in a Google Sheet.

PART 1 - BACKEND (about 10 minutes, free)
  1. Go to sheets.google.com and create a blank Sheet named "College Feedback".
  2. Menu: Extensions > Apps Script. Delete the sample code, paste all of backend/Code.gs, Save.
  3. At the top of the script, change ADMIN_CODE to a long secret code only staff know.
     (Optional) put your email in NOTIFY_EMAIL to get an email for each message.
  4. Deploy > New deployment > Web app.   Execute as: Me.   Who has access: Anyone.   Deploy, allow permissions.
  5. Copy the Web app URL (ends with /exec).

PART 2 - CONNECT THE PAGES
  Open index.html in Notepad, find   const ENDPOINT = "";   paste the URL between the quotes. Save.
  Open admin.html the same way and paste the SAME URL.

PART 3 - PUT THEM ONLINE
  Go to app.netlify.com/drop and drag the folder onto the page.
    https://YOUR-SITE.netlify.app/             public form (share this)
    https://YOUR-SITE.netlify.app/admin.html   staff dashboard (share only with staff, with the code)

SECURITY NOTES
  - Do not publish the admin link or the code. Anyone with both can read feedback.
  - Use a long code (for example 4 random words). Change it in Code.gs, then
    Deploy > Manage deployments > edit > New version > Deploy.
  - The Google Sheet is also a private copy. Share it only with people who must read it.
  - admin.html asks search engines not to list it (noindex).

IF YOU CHANGE Code.gs LATER
  Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.
