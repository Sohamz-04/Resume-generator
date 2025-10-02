const previewBtn = document.getElementById("previewBtn");
const downloadBtn = document.getElementById("downloadBtn");
const previewFrame = document.getElementById("previewFrame");

function generateHTML(data){
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>${data.name}'s Portfolio</title>
  <style>
    body{font-family:Arial,sans-serif;margin:0;padding:0;background:#f9fafb;color:#111;}
    header{background:#2563eb;color:#fff;padding:40px;text-align:center;}
    header h1{margin:0;font-size:32px;}
    section{padding:20px;max-width:800px;margin:auto;}
    h2{color:#2563eb;margin-top:0;}
    .skills{display:flex;flex-wrap:wrap;gap:8px;}
    .skill{background:#2563eb;color:#fff;padding:6px 10px;border-radius:6px;font-size:14px;}
    footer{text-align:center;padding:20px;background:#f1f5f9;margin-top:40px;}
    .socials a{margin:0 8px;color:#2563eb;text-decoration:none;font-weight:bold;}
  </style>
</head>
<body>
  <header>
    <h1>${data.name}</h1>
    <p>${data.about}</p>
  </header>
  <section>
    <h2>Skills</h2>
    <div class="skills">
      ${data.skills.map(s=>`<span class="skill">${s.trim()}</span>`).join("")}
    </div>
  </section>
  <section>
    <h2>Connect</h2>
    <div class="socials">
      ${data.github ? `<a href="${data.github}" target="_blank">GitHub</a>`:""}
      ${data.linkedin ? `<a href="${data.linkedin}" target="_blank">LinkedIn</a>`:""}
      ${data.twitter ? `<a href="${data.twitter}" target="_blank">Twitter</a>`:""}
    </div>
  </section>
  <footer>
    <small>Generated Portfolio • ${new Date().getFullYear()}</small>
  </footer>
</body>
</html>`;
}

function getFormData(){
  return {
    name: document.getElementById("nameInput").value || "Your Name",
    about: document.getElementById("aboutInput").value || "This is my bio...",
    skills: (document.getElementById("skillsInput").value || "").split(","),
    github: document.getElementById("githubInput").value,
    linkedin: document.getElementById("linkedinInput").value,
    twitter: document.getElementById("twitterInput").value
  };
}

// Live preview
previewBtn.addEventListener("click", ()=>{
  const data = getFormData();
  const html = generateHTML(data);
  previewFrame.srcdoc = html;
});

// Download HTML
downloadBtn.addEventListener("click", ()=>{
  const data = getFormData();
  const html = generateHTML(data);
  const blob = new Blob([html], {type:"text/html"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "portfolio.html";
  a.click();
  URL.revokeObjectURL(url);
});