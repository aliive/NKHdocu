// Receives questionnaire answers and writes each submission as one row.
// The first submission also writes the header row (the question texts).
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var answers = data.answers || [];
    if (sheet.getLastRow() === 0) {
      var header = ['زمان ارسال', 'نام و سمت'].concat(answers.map(function (a) { return a[0]; }));
      sheet.appendRow(header);
      sheet.setFrozenRows(1);
      sheet.setRightToLeft(true);
    }
    var row = [new Date(), data.name || ''].concat(answers.map(function (a) { return a[1]; }));
    sheet.appendRow(row);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
