import { absoluteAsset, publicUrl, type PagePath } from '@/lib/site'

type PageMetaProps = { title: string; description: string; path: PagePath }

export default function PageMeta({ title, description, path }: PageMetaProps) {
  const url = publicUrl(path)

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {url && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="kk_KZ" />
      <meta property="og:site_name" content="Айнұр · цифрлық портфолио" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={absoluteAsset('og.jpg')} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Айнұр — корей және ағылшын тілдері, цифрлық портфолио" />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}
