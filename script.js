let extractedCode = "";

async function fetchSource() {
  const url = document.getElementById("urlInput").value;
  const terminal = document.getElementById("terminal");

  if (!url) {
    terminal.textContent += "\nProxAbhee:~# Please enter a valid URL.";
    return;
  }

  terminal.textContent += `\nAITMAD:~# Fetching source from ${url} ...`;

  try {
    const response = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`);
    if (!response.ok) throw new Error("Failed to fetch");
    const html = await response.text();
    extractedCode = html;

    terminal.textContent += `\nAITMAD:~# ✅ Source code fetched successfully.\n\n----- HTML CODE -----\n\n`;
    terminal.textContent += html;
    terminal.scrollTop = terminal.scrollHeight;

  } catch (error) {
    terminal.textContent += `\nAITMAD:~# ❌ Error: ${error.message}`;
  }
}

function copyToClipboard() {
  if (!extractedCode) return alert("No code to copy!");
  navigator.clipboard.writeText(extractedCode).then(() => {
    alert("✅ HTML code copied to clipboard!");
  });
}

function downloadSource() {
  if (!extractedCode) return alert("No code to download!");
  const blob = new Blob([extractedCode], { type: "text/html" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "source-code.html";
  a.click();
}