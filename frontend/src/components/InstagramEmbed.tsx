interface InstagramEmbedProps {
  url: string;
}

// Extract the embed URL from a full Instagram post/reel URL
function getEmbedUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.endsWith('/') ? parsed.pathname : `${parsed.pathname}/`;
    return `https://www.instagram.com${path}embed/captioned/`;
  } catch {
    return `${url}embed/captioned/`;
  }
}

function InstagramEmbed({ url }: InstagramEmbedProps) {
  const embedUrl = getEmbedUrl(url);

  return (
    <div className="instagram-embed-wrapper">
      <iframe
        className="instagram-embed-iframe"
        src={embedUrl}
        allow="encrypted-media"
        title="Instagram post"
        loading="lazy"
      />
    </div>
  );
}

export default InstagramEmbed;
