import StatusMessage from '@/components/site/StatusMessage'

// The build prerenders this route as 404.html. GitHub Pages returns that file for unknown paths,
// and the catch-all route renders the same markup in the browser, so hydration matches.
export default function NotFound() {
  return (
    <>
      <title>Бет табылмады — Айнұр</title>
      <meta name="robots" content="noindex" />
      <StatusMessage title="Бет табылмады" text="Мұндай бет жоқ. Мүмкін, оның мекенжайы өзгерген шығар." />
    </>
  )
}
