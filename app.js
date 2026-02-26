async function generate() {
  const thesis = document.getElementById("thesis").value;
  const risk = document.getElementById("risk").value;
  const audience = document.getElementById("audience").value;

  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ thesis, risk, audience })
  });

  const data = await res.json();
  document.getElementById("output").innerText = data.result || data.error;
}
