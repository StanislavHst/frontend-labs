const SHEET_NAME = 'TRAFFIC_LIGHTS';
const SIGNALS = ['red', 'yellow', 'green'];

function json_(data, error = null) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: error === null, data, error }))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonError_(code, message) {
  return json_(null, { code, message });
}

function getSheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('DB_SPREADSHEET_ID');
  if (!id) throw new Error('Missing DB_SPREADSHEET_ID Script Property.');

  const sheet = SpreadsheetApp.openById(id).getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error('Sheet TRAFFIC_LIGHTS was not found.');
  return sheet;
}

function listTrafficLights_() {
  const rows = getSheet_().getDataRange().getValues();
  return rows.slice(1).map(row => ({
    id: String(row[0]),
    currentSignal: String(row[1]),
  }));
}

function doGet(e) {
  try {
    if (e?.parameter?.action !== 'list') {
      return jsonError_('unknown_action', 'Unsupported action.');
    }
    return json_({ trafficLights: listTrafficLights_() });
  } catch (error) {
    return jsonError_('storage_error', error.message);
  }
}

function doPost(e) {
  try {
    const command = JSON.parse(e?.postData?.contents || '{}');
    if (command.action !== 'updateState') {
      return jsonError_('unknown_action', 'Unsupported action.');
    }
    if (!command.id || !SIGNALS.includes(command.currentSignal)) {
      return jsonError_('invalid_signal', 'Use red, yellow, or green.');
    }

    const sheet = getSheet_();
    const rows = sheet.getDataRange().getValues();
    const rowIndex = rows.findIndex((row, index) => index > 0 && String(row[0]) === String(command.id));
    if (rowIndex < 1) return jsonError_('not_found', 'Traffic light was not found.');

    sheet.getRange(rowIndex + 1, 2).setValue(command.currentSignal);
    return json_({
      trafficLight: { id: String(command.id), currentSignal: command.currentSignal },
    });
  } catch (error) {
    return jsonError_('bad_request', error.message);
  }
}
