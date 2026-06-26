/**
 * まなびの軌跡 - Google Drive読込API
 *
 * Apps Scriptの「サービス」から Drive API を追加してから、
 * 「デプロイ」→「新しいデプロイ」→「ウェブアプリ」で公開してください。
 * 実行ユーザー: ウェブアプリにアクセスしているユーザー
 * アクセスできるユーザー: 組織内の全員（運用方針に合わせて変更）
 */
function doGet(e) {
  try {
    var url = String(e.parameter.url || "");
    var id = extractDriveId_(url);
    if (!id) throw new Error("評価票のURLが正しくありません。");

    var file = DriveApp.getFileById(id);
    var mimeType = file.getMimeType();
    var spreadsheetId = id;
    var temporaryId = "";

    if (mimeType !== MimeType.GOOGLE_SHEETS) {
      var copied = Drive.Files.copy(
        {
          title: "一時変換_" + file.getName(),
          mimeType: MimeType.GOOGLE_SHEETS
        },
        id
      );
      spreadsheetId = copied.id;
      temporaryId = copied.id;
    }

    try {
      var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
      var sheets = spreadsheet.getSheets().map(function(sheet) {
        return {
          name: sheet.getName(),
          rows: sheet.getDataRange().getDisplayValues()
        };
      });
      var main = sheets.sort(function(a, b) { return b.rows.length - a.rows.length; })[0];
      return json_({
        ok: true,
        fileName: file.getName(),
        modifiedTime: file.getLastUpdated().toISOString(),
        rows: main ? main.rows : [],
        sheets: sheets
      });
    } finally {
      if (temporaryId) DriveApp.getFileById(temporaryId).setTrashed(true);
    }
  } catch (error) {
    return json_({ ok: false, error: error.message });
  }
}

function extractDriveId_(url) {
  var match = String(url).match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : "";
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
