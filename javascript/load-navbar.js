export async function loadnavbar(targetId = "inavbar", navbarfile = "navbar.html") {
    try {
      const res = await fetch(navbarfile);
      if (!res.ok) throw new Error("Network response was not ok");
      const html = await res.text();
      document.getElementById(targetId).innerHTML = html;
    } catch (err) {
      console.error("載入 navbar 失敗：", err);
    }
  }
  
loadnavbar();