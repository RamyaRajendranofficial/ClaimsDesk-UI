// Claims list and claim details. Uses jQuery 1.12 (legacy).
function loadClaims(status) {
  $.ajax({ url: API_BASE + "/claims?status=" + status, type: "GET" }).done(function (rows) {
    var body = $("#claims tbody").empty();
    $.each(rows, function (i, c) {
      body.append("<tr><td><a href='claim.html?id=" + c.ClaimId + "'>" + c.ClaimNo + "</a></td><td>" + c.Amount + "</td><td>" + c.Status + "</td></tr>");
    });
  });
}

function loadClaim(id) {
  $.getJSON(API_BASE + "/claims/" + id, function (c) {
    $("#claimNo").text(c.ClaimNo);
    $("#amount").text(c.Amount);
    loadCustomer(c.CustomerId);
  });
}

function loadCustomer(customerId) {
  $.getJSON(API_BASE + "/customers/" + customerId, function (p) {
    $("#customer").text(p.FullName + " (" + p.Email + ")");
  });
}

function saveClaim(form) {
  $.ajax({
    url: API_BASE + "/claims",
    type: "POST",
    contentType: "application/json",
    data: JSON.stringify(form)
  }).done(function (r) { alert("Claim " + r.ClaimNo + " created"); });
}
