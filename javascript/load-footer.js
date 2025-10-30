export async function loadFooter(targetId = "ifooter", footerFile = "footer.html") {
  try {
    const res = await fetch(footerFile);
    if (!res.ok) throw new Error("Network response was not ok");
    const html = await res.text();
    document.getElementById(targetId).innerHTML = html;
  } catch (err) {
    console.error("載入 Footer 失敗：", err);
  }
}

loadFooter();
