import { useEffect, useState } from 'react'

function getFaviconSources(value: string) {
  try {
    const site = new URL(value)
    if (!['http:', 'https:'].includes(site.protocol)) return []
    return [
      new URL('/favicon.ico', site.origin).href,
      `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(site.origin)}&sz=64`,
    ]
  } catch {
    return []
  }
}

export default function SocialFavicon({ name, url }: { name: string; url: string }) {
  const [attempt, setAttempt] = useState(0)
  const sources = getFaviconSources(url)

  useEffect(() => setAttempt(0), [url])

  return (
    <span className="social-account-icon" aria-hidden="true">
      {sources[attempt] ? (
        <img
          src={sources[attempt]}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setAttempt(current => Math.min(current + 1, sources.length))}
        />
      ) : (
        <span>{name.trim().slice(0, 2).toUpperCase() || '?'}</span>
      )}
    </span>
  )
}
