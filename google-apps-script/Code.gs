/**
 * Google Apps Script — ₹0 Backend for Static Firebase Spark Hosting
 * ----------------------------------------------------------------
 * 1. Open a Google Sheet in the Bhoomi / Client Google account.
 * 2. Go to Extensions -> Apps Script, paste this code, and save.
 * 3. Update RECEIVER_EMAIL below.
 * 4. Click Deploy -> New deployment -> Web app -> Execute as: Me, Who has access: Anyone.
 * 5. Copy the Web App URL into .env as VITE_APPS_SCRIPT_URL=...
 */

const RECEIVER_EMAIL = 'test.nalvazhvumayam@example.org'; // Replace with real Gmail before handover
const SHEET_NAME = 'Inquiries';

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    const inquiryId = 'BNM-' + String(Date.now()).slice(-6);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Timestamp',
        'Inquiry ID',
        'Role',
        'Language',
        'Name',
        'Email',
        'Phone',
        'Organization',
        'Message',
      ]);
    }

    sheet.appendRow([
      new Date(),
      inquiryId,
      payload.role || 'general',
      payload.language || 'en',
      payload.name || '',
      payload.email || '',
      payload.phone || '',
      payload.organization || '',
      payload.message || '',
    ]);

    // 1. Notify Team Gmail
    MailApp.sendEmail({
      to: RECEIVER_EMAIL,
      replyTo: payload.email || RECEIVER_EMAIL,
      subject: '[' + inquiryId + '] New ' + (payload.role || 'general').toUpperCase() + ' Inquiry from ' + (payload.name || 'Visitor'),
      body:
        'Inquiry ID: ' + inquiryId + '\n' +
        'Category: ' + (payload.role || '') + '\n' +
        'Language: ' + (payload.language || 'en') + '\n' +
        'Name: ' + (payload.name || '') + '\n' +
        'Email: ' + (payload.email || '') + '\n' +
        'Phone: ' + (payload.phone || '') + '\n' +
        'Organization: ' + (payload.organization || '') + '\n\n' +
        'Message:\n' + (payload.message || ''),
    });

    // 2. Auto-Reply to Sender
    if (payload.email) {
      MailApp.sendEmail({
        to: payload.email,
        subject: 'Thank you for connecting with Bhoomi Nalvazhvu Mayam (' + inquiryId + ')',
        body:
          'Vanakkam ' + (payload.name || '') + ',\n\n' +
          'Thank you for reaching out to Bhoomi Nalvazhvu Mayam (Bhoomi Network / KNA Foundation for Education).\n' +
          'Your inquiry has been recorded under reference ID: ' + inquiryId + '.\n\n' +
          'Our Tiruvannamalai team will connect with you shortly.\n\n' +
          'Warm regards,\nBhoomi Nalvazhvu Mayam Team',
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, inquiryId })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(
      ContentService.MimeType.JSON
    );
  }
}
