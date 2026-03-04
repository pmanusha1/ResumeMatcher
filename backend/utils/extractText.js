const pdf = require("pdf-parse-new");
const mammoth = require("mammoth");

const extractText = async (file) => {
  let text = "";

  if (file.mimetype === "application/pdf") {
    const data = await pdf(file.buffer);
    text = data.text;
  }

  if (
    file.mimetype ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const data = await mammoth.extractRawText({
      buffer: file.buffer,
    });

    text = data.value;
  }

  return text.replace(/\s+/g, " ").trim();
};

module.exports = extractText;