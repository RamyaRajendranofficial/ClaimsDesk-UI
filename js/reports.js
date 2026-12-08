// TEST TRAP 1: GET /api/reports/aging does NOT exist in ClaimsDesk-API -> "missing API".
function loadAging() {
  $.getJSON(API_BASE + "/reports/aging", function (r) {
    $("#aging").text(JSON.stringify(r));
  });
}

// TEST TRAP 2: outside service, not part of this application -> "external", not missing.
function loadHolidays() {
  $.getJSON("https://date.nager.at/api/v3/PublicHolidays/2026/IN", function (days) {
    $("#holidays").text(days.length + " holidays");
  });
}
