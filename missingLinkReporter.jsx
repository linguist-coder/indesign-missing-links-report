#target indesign

if (app.documents.length === 0) {
    alert("Open a document first.");
    exit();
}

var doc = app.activeDocument;
var links = doc.links;
var report = "";
var missingCount = 0;

// Header
report += "Missing Links Report\r";
report += "Document: " + (doc.name || "Untitled") + "\r";
report += "Generated: " + new Date().toString() + "\r";
report += "----------------------------------------\r\r";

// Scan links
for (var i = 0; i < links.length; i++) {
    var link = links[i];

    if (link.status === LinkStatus.LINK_MISSING) {
        missingCount++;
        report += "Link name: " + (link.name || "(no name)") + "\r";
        report += "Expected path:\r";
        report += (link.filePath != null ? link.filePath : "(unknown)") + "\r";
        report += "----------------------------------------\r\r";
    }
}

if (missingCount === 0) {
    alert("No missing links found.");
    exit();
}

// Save report: use the document folder only if the document has been saved.
// doc.filePath throws an error on a never-saved document, so check doc.saved first.
var reportFile;

if (doc.saved) {
    // One report per document: <document name>_Missing_Links_Report.txt
    var baseName = doc.name.replace(/\.[^.]+$/, "");
    reportFile = new File(doc.filePath.fsName + "/" + baseName + "_Missing_Links_Report.txt");
} else {
    // Document not saved: let user choose location
    reportFile = File.saveDialog("Save Missing Links Report As", "Missing_Links_Report.txt");
    if (reportFile === null) {
        alert("Save cancelled.");
        exit();
    }
}

reportFile.encoding = "UTF-8";

if (reportFile.open("w")) {
    reportFile.write(report);
    reportFile.close();
    alert("Report created:\r" + reportFile.fsName);
    reportFile.execute();  // Open with default app (e.g. Notepad)
} else {
    alert("Failed to create the report file.");
}