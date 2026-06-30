exports.handler = async (event) => {
  const fileUrl = event.queryStringParameters?.url;
  if (!fileUrl) {
    return { statusCode: 400, body: "Missing url" };
  }

  try {
    const res = await fetch(fileUrl);
    const buffer = await res.arrayBuffer();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": res.headers.get("content-type") || "video/mp4",
        "Content-Disposition": 'attachment; filename="video.mp4"',
      },
      body: Buffer.from(buffer).toString("base64"),
      isBase64Encoded: true,
    };
  } catch (err) {
    return { statusCode: 500, body: "Proxy failed: " + err.message };
  }
};
