# InDesign Missing Links Report

An ExtendScript for Adobe InDesign that lists the missing links in the active document and saves the list as a text file, with the file path InDesign has stored for each link.

- Video: https://youtu.be/2xSNOWfoaIQ
- Written guide: https://www.linguist-coder.com/2026/03/high-frequency-tasks-worth-automating.html
- Claude Code on Windows: a free plugin lets Claude run this check on an open document. It also lists modified and inaccessible links, with the page each one is on: https://www.linguist-coder.com/2026/12/claude-indesign-mcp-document-checks.html

## Install

1. Download `missingLinkReporter.jsx` from the [latest release](https://github.com/linguist-coder/indesign-missing-links-report/releases/latest).
2. In InDesign, open the Scripts panel (Window > Utilities > Scripts).
3. Right-click the User folder and choose Reveal in Explorer (Reveal in Finder on macOS).
4. Copy the file into that folder. It appears in the Scripts panel under User.

## Use

1. Open the document and make it the active one.
2. Double-click `missingLinkReporter.jsx` in the Scripts panel.
3. An alert shows the full path of the report. After you close it, the report opens in your default text editor.

## The report

```
Missing Links Report
Document: Manual_EN.indd
Generated: <date and time>
----------------------------------------

Link name: front_panel.png
Expected path:
C:\Demo\TX-200_links\Art\front_panel.png
----------------------------------------
```

Details:

- Only links with the status Missing are listed. Modified and embedded links are not.
- If the same missing file was placed more than once, each placement is listed.
- For a saved document, the report is saved in the document's folder as `<document name>_Missing_Links_Report.txt`. For example, `Manual_EN.indd` produces `Manual_EN_Missing_Links_Report.txt`.
- An existing report with the same name is overwritten without a prompt.
- If the document has never been saved, a save dialog asks where to save the report. Cancel shows "Save cancelled." and nothing is written.
- If there are no missing links, the alert "No missing links found." appears and no file is written.
- The report is saved as UTF-8.

The script only reports. Use the Links panel to relink the files.

## Tested with

Adobe InDesign 2026 (21.6) on Windows. Not tested on macOS.

## Custom scripts

Need a script for your own InDesign or Illustrator task? See [Work with me](https://www.linguist-coder.com/work-with-me.html).

## License

MIT. See [LICENSE](LICENSE).
