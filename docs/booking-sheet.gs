// Google Apps Script: receives bookings from naturemedicure.in and writes them to a Google Sheet.
// Setup (do this in the clinic's Google account):
// 1. Create a Google Sheet named "Nature Medi-Cure Bookings".
// 2. Extensions -> Apps Script. Paste this file, save.
// 3. Deploy -> New deployment -> type "Web app". Execute as: Me. Who has access: Anyone.
// 4. Copy the Web app URL and set it as sheetUrl in src/data/clinic.js, then redeploy the site.

const SHEET_NAME = 'Bookings';

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Created', 'Token', 'Name', 'Phone', 'Age', 'Gender', 'Area', 'Concerns', 'Date', 'Slot', 'Notes', 'Status']);
    sheet.setFrozenRows(1);
  }
  const concerns = Array.isArray(data.concerns) ? data.concerns.join('; ') : '';
  sheet.appendRow([
    data.createdAt || new Date().toISOString(),
    data.token || '',
    data.name || '',
    data.phone || '',
    data.age || '',
    data.gender || '',
    data.area || '',
    concerns,
    data.date || '',
    data.slot || '',
    data.notes || '',
    data.status || 'New',
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
