const PDFDocument = require("pdfkit");

const generatePDF = (records, allStudents, res, sessionId) => {
  const doc = new PDFDocument({ margin: 40, size: "A4" });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=attendance_${sessionId}.pdf`
  );

  doc.pipe(res);

  // ============================
  // HEADER
  // ============================
  doc
    .fontSize(18)
    .text("Cambridge Institute of Technology", { align: "center" });
  doc.moveDown(0.3);
  doc.fontSize(14).text("Attendance Register", { align: "center" });
  doc.moveDown(1);

  doc.fontSize(10);
  doc.text(`Session ID : ${sessionId}`);
  doc.text(`Date       : ${new Date().toDateString()}`);
  doc.text(`Duration   : 10 Minutes`);
  doc.moveDown(1);

  // ============================
  // PREPARE DATA
  // ============================
  const presentMap = {};
  records.forEach(r => {
    presentMap[r.studentId._id.toString()] = true;
  });

  const tableTop = doc.y;
  const rowHeight = 22;

  const colSl = 40;
  const colName = 80;
  const colEmail = 260;
  const colStatus = 450;

  // ============================
  // TABLE HEADER
  // ============================
  drawRow(
    doc,
    tableTop,
    rowHeight,
    ["Sl No", "Student Name", "Email", "Status"],
    [colSl, colName, colEmail, colStatus],
    true
  );

  // ============================
  // TABLE ROWS
  // ============================
  let presentCount = 0;
  let absentCount = 0;

  allStudents.forEach((student, index) => {
    const isPresent = presentMap[student._id.toString()];
    const status = isPresent ? "PRESENT" : "ABSENT";

    if (isPresent) presentCount++;
    else absentCount++;

    if (!isPresent) doc.fillColor("red");
    else doc.fillColor("black");

    drawRow(
      doc,
      tableTop + rowHeight * (index + 1),
      rowHeight,
      [
        index + 1,
        student.name,
        student.email,
        status
      ],
      [colSl, colName, colEmail, colStatus]
    );
  });

  doc.fillColor("black");

  // ============================
  // SUMMARY
  // ============================
  doc.moveDown(2);
  doc.fontSize(12).text("Summary");
  doc.moveDown(0.5);
  doc.fontSize(10);
  doc.text(`Total Students : ${allStudents.length}`);
  doc.text(`Present        : ${presentCount}`);
  doc.text(`Absent         : ${absentCount}`);

  // ============================
  // SIGNATURES
  // ============================
  doc.moveDown(3);
  doc.text("Faculty Signature: ______________________");
  doc.moveDown(1);
  doc.text("HOD Signature    : ______________________");

  doc.end();
};

// ============================
// TABLE ROW HELPER
// ============================
function drawRow(doc, y, height, row, colPositions, header = false) {
  doc.font(header ? "Helvetica-Bold" : "Helvetica");
  doc.fontSize(10);

  doc.rect(30, y, 540, height).stroke();

  colPositions.forEach((x, i) => {
    doc.text(row[i], x, y + 6, { width: 170 });
    doc.moveTo(x - 5, y).lineTo(x - 5, y + height).stroke();
  });

  doc.moveTo(570, y).lineTo(570, y + height).stroke();
}

module.exports = generatePDF;
