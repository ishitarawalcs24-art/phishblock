function checkURL() {
  const url = document.getElementById("urlInput").value;
  const result = document.getElementById("result");

  if (url === "") {
    result.innerHTML = "❗ Please enter a URL";
    result.style.color = "orange";
    return;
  }

  if (
    url.includes("login") ||
    url.includes("verify") ||
    url.includes("secure") ||
    url.includes("account")
  ) {
    result.innerHTML = "⚠️ This URL looks like PHISHING";
    result.style.color = "red";
  } else {
    result.innerHTML = "✅ This URL looks SAFE";
    result.style.color = "green";
  }
}
