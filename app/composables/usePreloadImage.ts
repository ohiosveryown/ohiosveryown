// Fetches an image quietly once the page has loaded and gone idle, so a
// tooltip that shows it (data-tooltip-image) has it ready on the first
// hover instead of popping in. Call from a component's setup.
export function usePreloadImage(src: string) {
  onMounted(() => {
    const fetchImage = () => {
      const img = new Image()
      img.fetchPriority = 'low'
      img.src = src
    }
    const whenIdle = () =>
      'requestIdleCallback' in window
        ? requestIdleCallback(fetchImage, { timeout: 3000 })
        : setTimeout(fetchImage, 1000)
    if (document.readyState === 'complete') whenIdle()
    else window.addEventListener('load', whenIdle, { once: true })
  })
}
