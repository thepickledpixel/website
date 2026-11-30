const link = document.querySelector("#fwrap-download");

if (link) {
  link.addEventListener("click", async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(
        "https://api.github.com/repos/thepickledpixel/website/releases/latest",
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!response.ok) throw new Error("release");
      const release = await response.json();
      const assets = release.assets || [];
      const zip = assets.find((asset) => /^FWRAP.*\.zip$/i.test(asset.name))
        || assets.find((asset) => asset.name.toLowerCase().endsWith(".zip"));
      if (!zip) throw new Error("asset");
      window.location.href = zip.browser_download_url;
    } catch (error) {
      window.location.href = link.href;
    }
  });
}
