exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  const { url } = JSON.parse(event.body || "{}");
  if (!url) {
    return { statusCode: 400, body: JSON.stringify({ error: "No URL provided" }) };
  }

  try {
    const res = await fetch("https://api.cobalt.tools/api/json", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ url, vCodec: "h264", vQuality: "720", isAudioOnly: false }),
    });

    const data = await res.json();

    if (data.status === "error" || !data.url) {
      return { statusCode: 400, body: JSON.stringify({ error: data.text || "Download failed for this link." }) };
    }

    return { statusCode: 200, body: JSON.stringify({ downloadUrl: data.url }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: "Server error: " + err.message }) };
  }
};
