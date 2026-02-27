# Resume Generator

Extract job descriptions from job pages, paste them into ChatGPT, and update a Word resume from ChatGPT’s output using a document macro and a configurable hotkey.

## Parts

- **Chrome extension** – Blue button on job pages (extract JD, paste to ChatGPT); purple button on ChatGPT (trigger Word refresh via configured hotkey).
- **App (exe)** – Local server that sends keyboard shortcuts (Ctrl+V, Enter) and the configured hotkey to Word.

## 1. Word macro (document-only)

The macro runs only in your resume document, not in every Word file.

### Add the macro to this document only

1. Open your resume Word file (e.g. `Fernando.docx`).
2. Press **Alt + F11** to open the VBA editor.
3. In the left **Project** pane, expand **VBAProject** and find your document name (e.g. **Fernando.docx**), **not** “Normal”.
4. Double‑click **Microsoft Word Objects** under that document → double‑click **ThisDocument** (or right‑click the document name → **Insert** → **Module** and use that module).
5. To keep code in the document: right‑click the **document name** (e.g. Fernando.docx) → **Insert** → **Module**. Put all macro code in this new module under the document. Do **not** put it under **Normal**; that would make it global.
6. Paste your macro code into that module (the one under your .docx). Save (Ctrl+S), then close the VBA editor. Save the Word document (e.g. “Save as” → enable “Save as type: Word Macro-Enabled Document (\*.docm)” if you get a macro warning).

Result: the macro lives only in this file. Other documents and Normal.dotm are unchanged.

### Macro code (full)

Paste this into the module you created under your document (Alt+F11 → your document → Insert → Module).

```vba
'========================
' Windows API functions to get clipboard text
'========================
Declare PtrSafe Function OpenClipboard Lib "user32" (ByVal hwnd As LongPtr) As Long
Declare PtrSafe Function GetClipboardData Lib "user32" (ByVal wFormat As Long) As LongPtr
Declare PtrSafe Function CloseClipboard Lib "user32" () As Long
Declare PtrSafe Function GlobalLock Lib "kernel32" (ByVal hMem As LongPtr) As LongPtr
Declare PtrSafe Function GlobalUnlock Lib "kernel32" (ByVal hMem As LongPtr) As Long
Declare PtrSafe Function GlobalSize Lib "kernel32" (ByVal hMem As LongPtr) As Long
Declare PtrSafe Function lstrcpy Lib "kernel32" (ByVal lpString1 As Any, ByVal lpString2 As Any) As Long

Const CF_TEXT As Long = 1

'========================
' Get text from clipboard
'========================
Function GetClipboardText() As String
    Dim hClipMemory As LongPtr, lpClipMemory As LongPtr
    Dim RetVal As Long, strBuffer As String

    If OpenClipboard(0&) <> 0 Then
        hClipMemory = GetClipboardData(CF_TEXT)
        If hClipMemory <> 0 Then
            lpClipMemory = GlobalLock(hClipMemory)
            If lpClipMemory <> 0 Then
                strBuffer = Space$(GlobalSize(hClipMemory))
                RetVal = lstrcpy(strBuffer, lpClipMemory)
                GlobalUnlock hClipMemory
                GetClipboardText = Left$(strBuffer, InStr(strBuffer, vbNullChar) - 1)
            End If
        End If
        CloseClipboard
    End If
End Function

'========================
' Main macro
'========================
Sub UpdateResumeAndSwitchOriginal()
    Dim ClipText As String
    Dim folderName As String
    Dim savedDocPath As String
    Dim originalPath As String
    Dim newWordApp As Object
    Dim sections As Variant
    Dim bookmarks As Variant
    Dim i As Long

    On Error GoTo ErrHandler

    ' 1. Get clipboard text
    ClipText = GetClipboardText()
    If ClipText = "" Then Exit Sub

    ' 2. Extract folder name from clipboard
    folderName = ExtractFolderNameFromClipboard(ClipText)
    If folderName = "" Then folderName = "Resume"
    folderName = CleanFolderName(folderName)

    ' 3. Define sections and bookmarks
    sections = Array("[Title]:", "[Summary]:", "[Skills]:", "[Subtitle 1]:", "[Experience 1]:", _
                     "[Subtitle 2]:", "[Experience 2]:", "[Subtitle 3]:", "[Experience 3]:")

    bookmarks = Array("bmTitle", "bmSummary", "bmSkills", "bmSubtitle1", "bmExperience1", _
                      "bmSubtitle2", "bmExperience2", "bmSubtitle3", "bmExperience3")

    ' 4. Fill bookmarks
    For i = LBound(sections) To UBound(sections)
        InsertSection ClipText, sections(i), bookmarks(i), sections
    Next i

    ' 5. Save Word + PDF in new folder
    SaveResumeAutomatically folderName

    ' 8. Quit current Word application completely (current document + app)
    Application.Quit SaveChanges:=wdDoNotSaveChanges

    Exit Sub

ErrHandler:
    ' Optional: silently handle errors
End Sub

'========================
' Clipboard helper functions (unchanged)
'========================
Function ExtractFolderNameFromClipboard(ByVal fullText As String) As String
    Dim startPos As Long, nextPos As Long
    Dim folderText As String

    startPos = InStr(fullText, "[FolderName]:")
    If startPos = 0 Then
        ExtractFolderNameFromClipboard = ""
        Exit Function
    End If

    startPos = startPos + Len("[FolderName]:")
    nextPos = InStr(startPos, fullText, "[")
    If nextPos = 0 Then nextPos = Len(fullText) + 1

    folderText = Mid(fullText, startPos, nextPos - startPos)
    ExtractFolderNameFromClipboard = Trim(folderText)
End Function

Function CleanFolderName(name As String) As String
    Dim i As Long, c As String, tempName As String
    tempName = ""
    For i = 1 To Len(name)
        c = Mid(name, i, 1)
        If Asc(c) >= 32 And Asc(c) <= 126 Then tempName = tempName & c
    Next i
    tempName = SanitizeFolderName(tempName)
    CleanFolderName = Trim(tempName)
End Function

Function SanitizeFolderName(name As String) As String
    Dim illegalChars As String, i As Long
    illegalChars = "\/:*?""<>|"
    SanitizeFolderName = name
    For i = 1 To Len(illegalChars)
        SanitizeFolderName = Replace(SanitizeFolderName, Mid(illegalChars, i, 1), "-")
    Next i
End Function

Sub InsertSection(ByVal fullText As String, ByVal sectionLabel As String, ByVal bookmarkName As String, ByVal allLabels As Variant)
    Dim startPos As Long, nextPos As Long, label As Variant
    Dim sectionText As String, lines() As String, cleanText As String, i As Long, rng As Range

    startPos = InStr(fullText, sectionLabel)
    If startPos = 0 Then Exit Sub
    startPos = startPos + Len(sectionLabel)

    nextPos = Len(fullText) + 1
    For Each label In allLabels
        Dim pos As Long
        pos = InStr(startPos, fullText, label)
        If pos > 0 And pos < nextPos Then nextPos = pos
    Next label

    Dim folderPos As Long
    folderPos = InStr(startPos, fullText, "[FolderName]:")
    If folderPos > 0 And folderPos < nextPos Then nextPos = folderPos

    sectionText = Mid(fullText, startPos, nextPos - startPos)

    sectionText = Replace(sectionText, vbCrLf, vbLf)
    lines = Split(sectionText, vbLf)
    cleanText = ""
    For i = LBound(lines) To UBound(lines)
        If Trim(lines(i)) <> "" Then
            If cleanText <> "" Then cleanText = cleanText & vbCrLf
            cleanText = cleanText & Trim(lines(i))
        End If
    Next i

    If ActiveDocument.bookmarks.Exists(bookmarkName) Then
        Set rng = ActiveDocument.bookmarks(bookmarkName).Range
        rng.Text = cleanText

        ' Convert **bold** to Word bold
        With rng.Find
            .Text = "\*\*(*)\*\*"
            .Replacement.Text = "\1"
            .Replacement.Font.Bold = True
            .Forward = True
            .Wrap = wdFindStop
            .Format = True
            .MatchWildcards = True
        End With
        rng.Find.Execute Replace:=wdReplaceAll
    End If
End Sub

Sub SaveResumeAutomatically(folderName As String)
    Dim basePath As String, fullPath As String, docPath As String, pdfPath As String

    basePath = "E:\Study\resume\Fernando"
    fullPath = basePath & "\" & folderName

    If Dir(fullPath, vbDirectory) = "" Then MkDir fullPath

    docPath = fullPath & "\Fernando.docx"
    pdfPath = fullPath & "\Fernando.pdf"

    ActiveDocument.SaveAs2 FileName:=docPath, FileFormat:=wdFormatXMLDocument

    ActiveDocument.ExportAsFixedFormat _
        OutputFileName:=pdfPath, _
        ExportFormat:=wdExportFormatPDF, _
        OpenAfterExport:=False, _
        OptimizeFor:=wdExportOptimizeForPrint, _
        Range:=wdExportAllDocument, _
        Item:=wdExportDocumentContent, _
        IncludeDocProps:=True, _
        KeepIRM:=True, _
        CreateBookmarks:=wdExportCreateNoBookmarks, _
        DocStructureTags:=True, _
        BitmapMissingFonts:=True, _
        UseISO19005_1:=False
End Sub
```

---

## 2. Hardcoded values in the macro

Edit these in the VBA module (Alt+F11 → your document’s module).

### Base path and file names

In **`SaveResumeAutomatically`**:

- **`basePath`** – Parent folder where resume subfolders are created.
  - Example: `basePath = "E:\Study\resume\Fernando"` → change to your folder, e.g. `"C:\Users\YourName\Documents\Resumes"`.
- **`docPath`** and **`pdfPath`** – File names inside each subfolder.
  - Example: `docPath = fullPath & "\Fernando.docx"` and `pdfPath = fullPath & "\Fernando.pdf"` → change `"Fernando"` to your name or desired file name if needed.

### Section labels and bookmarks

In **`UpdateResumeAndSwitchOriginal`**:

- **`sections`** – Labels that must match the prompt output (e.g. `[Title]:`, `[Summary]:`, …). Change only if you change the ChatGPT prompt format.
- **`bookmarks`** – Word bookmark names in your template. These must exist in the document and match what the macro uses (e.g. `bmTitle`, `bmSummary`, …). Add/rename bookmarks in Word (Insert → Bookmark) and update this array to match.

If you add or remove sections in the prompt, add/remove the same labels in **`sections`** and the matching bookmark names in **`bookmarks`**, and extend **`InsertSection`** usage if needed.

### How to set bookmarks in Word

The macro replaces the content inside each bookmark with the text from the chatgpt. Create these bookmarks in your resume document so the names match the macro (e.g. `bmTitle`, `bmSummary`, `bmSkills`, `bmSubtitle1`, `bmExperience1`, `bmSubtitle2`, `bmExperience2`, `bmSubtitle3`, `bmExperience3`).

1. Open your resume document in Word.
2. Select the **place or text** you want the macro to replace (e.g. the title line, or a placeholder like “Summary here”). The bookmark will wrap the current selection; the macro will replace it with the content for that section.
3. On the **Insert** tab, click **Bookmark** (or **Links** → **Bookmark** depending on your Word version).
4. In **Bookmark name**, type the exact name (e.g. `bmTitle`, `bmSummary`, `bmSkills`). Names must start with a letter; use only letters, numbers, and underscores.
5. Click **Add**. Repeat for each section: select the target place in the document, then Insert → Bookmark, add the next name.
6. To view or edit bookmarks later: Insert → Bookmark to see the list; you can delete or go to a bookmark from there.

---

## 3. Assign a hotkey to the macro (e.g. F9)

1. In Word, open the same document that contains the macro.
2. Go to **File** → **Options** → **Customize Ribbon**.
3. At the bottom, click **Keyboard Shortcuts: Customize…**.
4. Under **Categories**, select **Macros**.
5. Under **Macros**, select **UpdateResumeAndSwitchOriginal** (or the name of your main macro).
6. Click in **Press new shortcut key** and press the key you want (e.g. **F9**, **F10**, **Ctrl+Shift+F9**). Click **Assign** → **Close** → **OK**.

**Important:** Set the **same** hotkey in **config.json** (Section 4) so the app sends the correct key when you click the purple button.

---

## 4. config.json (path and hotkey for the exe)

The app reads **config.json** in the **same folder as the exe** (or as `server.py` when run as script).

- **config.json must be in the same folder as the exe.** When distributing, include config.json next to the exe and tell recipients to edit `word_doc_path` to their Word file path.
- If **config.json** is missing, create it there (copy from `app/config.json.example`).
- Open **config.json** in Notepad and edit the values. Save and close. Restart the exe if it’s already running.

### Keys

| Key               | Required         | Description                                                                                                              |
| ----------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **word_doc_path** | Yes              | Full path to your Word resume file. On Windows, use **double backslashes** in the path: `"C:\\Users\\Name\\resume.docx"` |
| **word_hotkey**   | No (default: F9) | Hotkey the app sends to Word. Must **exactly match** the key you assigned in Word (Section 3).                           |

### word_doc_path examples

```json
"word_doc_path": "C:\\Users\\John\\Documents\\MyResume.docx"
```

```json
"word_doc_path": "E:\\Study\\resume\\Fernando\\Fernando.docx"
```

```json
"word_doc_path": "D:\\Work\\Resumes\\template.docx"
```

**Tip:** In JSON, a backslash is escaped, so `\\` becomes one `\` in the actual path. Wrong: `"C:\Users\..."` — Right: `"C:\\Users\\..."`

### word_hotkey examples

Supported: **F1–F24**, letters (**A–Z**), digits (**0–9**), with **Ctrl**, **Shift**, **Alt**. Use the same format you see in Word when you assign the shortcut.

| Hotkey in Word | config.json value                 |
| -------------- | --------------------------------- |
| F9             | `"word_hotkey": "F9"`             |
| F10            | `"word_hotkey": "F10"`            |
| Ctrl+F9        | `"word_hotkey": "Ctrl+F9"`        |
| Ctrl+Shift+F10 | `"word_hotkey": "Ctrl+Shift+F10"` |
| Alt+Shift+R    | `"word_hotkey": "Alt+Shift+R"`    |
| Ctrl+R         | `"word_hotkey": "Ctrl+R"`         |
| R (letter)     | `"word_hotkey": "R"`              |
| 5 (digit)      | `"word_hotkey": "5"`              |

### Full config.json examples

**Minimal (F9, default hotkey):**

```json
{
  "word_doc_path": "C:\\Users\\YourName\\Documents\\resume.docx",
  "word_hotkey": "F9"
}
```

**Using F10:**

```json
{
  "word_doc_path": "E:\\Study\\resume\\Fernando\\Fernando.docx",
  "word_hotkey": "F10"
}
```

**Using Ctrl+Shift+F9:**

```json
{
  "word_doc_path": "C:\\Users\\Jane\\Documents\\MyResume.docx",
  "word_hotkey": "Ctrl+Shift+F9"
}
```

**Using a letter (e.g. R) with Alt:**

```json
{
  "word_doc_path": "D:\\Resumes\\template.docx",
  "word_hotkey": "Alt+R"
}
```

**Omitting word_hotkey (uses F9 by default):**

```json
{
  "word_doc_path": "C:\\Users\\YourName\\Documents\\resume.docx"
}
```

---

## 5. ChatGPT prompt (output format)

Use this (or adapt it) in ChatGPT so the model returns one copy-ready block. The macro reads the clipboard and expects this section order and labels.

```
Output Format Rules:

Output Format:
- :::writing{id="unique-id" variant="email" subject="<INSERT SUBJECT>"} <Your email content here> :::
- Follow this exact section order:

[Title]:
Title

[Summary]:
Summary

[Skills]:
Skills

[Subtitle 1]:
TrioSpace Subtitle

[Experience 1]:
TrioSpace Experience

[Subtitle 2]:
Confiz Subtitle

[Experience 2]:
Confiz Experience

[Subtitle 3]:
Slalom Subtitle

[Experience 3]:
Slalom Experience

[FolderName]:
Folder Name

Rules:
- Don't include SUBJECT and GREATING and ENDING GREATING. Only contain CONTENT
- Each section contains ONLY its content; do NOT include headers or company names inside the block
- Experience blocks must contain ONLY that company’s experience lines; do NOT add company header or extra text
- After each label (e.g., [Title]:) start content on a new line
- Title section contains ONLY the title (don't include industry and format)
- Subtitle sections contain ONLY the subtitle (actual job title, not template); do NOT include company name or industry
- Folder name format: [company name]-[role]-[skills]
- Maintain exact section order as listed above
- One blank line allowed ONLY between company experience blocks; no blank lines within an experience block
```

---

## 6. How to use the project

### One-time setup

1. **Word**
   - Add the macro to your resume document only (Section 1).
   - Set base path and file names in the macro (Section 2).
   - Assign F9 (or your chosen key) to the macro (Section 3).

2. **App**
   Put **config.json** next to the exe and set **word_doc_path** (Section 4). Run the exe and leave it running.

3. **Extension**
   - In Chrome, go to **chrome://extensions** → turn on **Developer mode** → **Load unpacked** → select the **extension** folder from this project.
