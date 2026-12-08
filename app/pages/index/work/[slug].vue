<template>
  <!-- The panel itself lives in pages/index.vue; this route only names it. -->
  <span hidden />
</template>

<script setup lang="ts">
  definePageMeta({ scrollToTop: false })

  const route = useRoute()
  const { data: caseStudies } = await useCaseStudies()

  const study = computed(() =>
    caseStudies.value.find((item) => item.slug === route.params.slug),
  )

  if (!study.value) {
    throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
  }

  const url = computed(() => `https://ohiosveryown.co/work/${study.value?.slug}`)
  const title = computed(() => study.value?.title)
  // The post's own summary for search results and link previews: its Intro
  // in Craft, or its tooltip; without either, the site's (nuxt.config).
  const description = computed(
    () => study.value?.intro ?? study.value?.tooltip?.text,
  )
  // A card made for a post's link preview, in public/og (1200 × 630 JPEG,
  // named by its slug), where there is one. Bump `v` when the card's
  // image changes, so LinkedIn and others fetch it again.
  const PREVIEW_CARDS: Record<string, { alt: string; v: number }> = {
    'appendages-of-the-machine': {
      alt: '“ai, craft & communism” in white script over a grainy blue sky, with Mallow as a cloud behind the words and a cursor at the end.',
      v: 2,
    },
  }
  const card = computed(() => {
    const slug = study.value?.slug
    const entry = slug ? PREVIEW_CARDS[slug] : undefined
    return slug && entry
      ? { src: `https://ohiosveryown.co/og/${slug}.jpg?v=${entry.v}`, alt: entry.alt }
      : undefined
  })
  // Otherwise its cover as the preview image (see craft-images' OG),
  // described by its caption; without one, the site's Mallow card
  // (nuxt.config).
  const image = computed(() => card.value?.src ?? study.value?.hero?.og)
  const imageAlt = computed(
    () =>
      card.value?.alt ||
      study.value?.hero?.caption?.replace(/<[^>]*>/g, '') ||
      study.value?.hero?.alt ||
      study.value?.title,
  )

  useHead({
    title,
    // The post as an article by Matt (utils/structuredData).
    script: computed(() =>
      study.value
        ? [jsonLd(postGraph(study.value, `${SITE_URL}/og.jpg`), 'ld-post')]
        : [],
    ),
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { property: 'og:title', content: title },
      { property: 'og:url', content: url },
      { property: 'og:type', content: 'article' },
      { name: 'twitter:title', content: title },
      ...(image.value
        ? [
            { property: 'og:image', content: image },
            { property: 'og:image:width', content: '1200' },
            { property: 'og:image:height', content: '630' },
            { property: 'og:image:alt', content: imageAlt },
            { name: 'twitter:image', content: image },
            { name: 'twitter:image:alt', content: imageAlt },
          ]
        : []),
      ...(description.value
        ? [
            { name: 'description', content: description },
            { property: 'og:description', content: description },
            { name: 'twitter:description', content: description },
          ]
        : []),
    ],
  })
</script>
