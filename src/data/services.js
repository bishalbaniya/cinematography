/**
 * Normalizes backend services into the shape the shared ServiceCard expects.
 * Used by both the Services page and the homepage overview.
 */
export function mapServices(services) {
  return (services || [])
    .filter((service) => service.active !== false)
    .map((service, index) => ({
      number: service.number || String(index + 1).padStart(2, '0'),
      category: service.category || service.discipline || '',
      title: service.title || '',
      tagline: service.tagline || '',
      summary: service.summary || service.description || '',
      capabilities: service.capabilities || service.highlights || [],
      tools: service.tools || [],
      deliveryScope: service.deliveryScope || '',
    }));
}
