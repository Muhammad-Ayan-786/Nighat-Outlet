import { useEffect } from 'react'
import { SITE } from '../data/site'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} | ${SITE.tagline}, ${SITE.city}`
  }, [title])
}
