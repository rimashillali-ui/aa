import { useEffect, useState } from 'react'
import { supabase, type Ad } from '~/lib/supabase'

export function AdSlot({ slot }: { slot: string }) {
  const [ad, setAd] = useState<Ad | null>(null)
  useEffect(() => {
    supabase.from('ads').select('*').eq('slot', slot).eq('enabled', true).single().then(({ data }) => setAd(data))
  }, [slot])
  if (!ad) return null
  if (ad.provider === 'propellerads' && ad.code_html) return <div dangerouslySetInnerHTML={{ __html: ad.code_html }} />
  if (ad.provider === 'custom' && ad.image_url && ad.link_url) return (
    <a href={ad.link_url} target="_blank" rel="noopener noreferrer">
      <img src={ad.image_url} alt="pub" loading="lazy" className="max-w-full" />
    </a>
  )
  return null
}
