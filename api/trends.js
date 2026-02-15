export default async function handler(req, res) {
  const geo = req.query.geo || "US";
  const url = `https://trends.google.com/trending/rss?geo=${geo}`;

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "TrendScoutApp" }
    });

    const xml = await response.text();

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    res.status(200).send(xml);
  } catch (error) {
    res.status(500).send("Error fetching trends.");
  }
}
