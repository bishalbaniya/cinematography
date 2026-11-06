/**
 * Centralized WordPress REST API Client for Gyan CineArt
 */

export function getApiBase() {
  if (typeof window === 'undefined') {
    return (typeof process !== 'undefined' && process.env?.VITE_WP_API_URL) || 'http://127.0.0.1:8080/wp-json/wp/v2';
  }
  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WP_API_URL) {
    return import.meta.env.VITE_WP_API_URL.replace(/\/+$/, '');
  }
  return '/wp-json/wp/v2';
}

async function fetchJson(endpoint, options = {}) {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${getApiBase()}${cleanEndpoint}`;
  try {
    const res = await fetch(url, {
      headers: {
        'Accept': 'application/json',
      },
      ...options,
    });
    if (!res.ok) {
      throw new Error(`WordPress API Error ${res.status}: ${res.statusText} for ${url}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`[WP API] Fetch failed for ${endpoint}:`, err.message);
    throw err;
  }
}

export async function fetchSettings() {
  try {
    return await fetchJson('/site-settings');
  } catch {
    // Fallback to root /wp-json/gyan-cineart/v1/settings if base URL has /wp/v2
    const rootBase = getApiBase().replace(/\/wp\/v2\/?$/, '');
    const url = `${rootBase}/gyan-cineart/v1/settings`;
    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`Settings fetch failed: ${res.status}`);
    return await res.json();
  }
}

export async function fetchProjects() {
  const data = await fetchJson('/projects?per_page=100&_embed');
  return data.map((item) => item.normalized || item);
}

export async function fetchPeople() {
  const data = await fetchJson('/people?per_page=100&_embed');
  return data.map((item) => item.normalized || item);
}

export async function fetchServices() {
  const data = await fetchJson('/services?per_page=100&_embed');
  return data.map((item) => item.normalized || item);
}

export async function fetchBlogPosts() {
  const data = await fetchJson('/posts?per_page=100&_embed');
  return data.map((item) => item.normalized || item);
}

/**
 * Submit Contact Inquiry to WordPress CMS
 */
export async function submitContactMessage(formData) {
  const rootBase = getApiBase().replace(/\/wp\/v2\/?$/, '');
  const url = `${rootBase}/gyan-cineart/v1/inquiries`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(formData),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `Submission failed with status ${res.status}`);
  }
  return data;
}

/**
 * Sort by explicit display order, then oldest first so newly added posts
 * (which default to order 999) land at the bottom rather than the top.
 */
function sortByDisplayOrder(a, b) {
  const orderA = Number(a.displayOrder) || 9999;
  const orderB = Number(b.displayOrder) || 9999;
  if (orderA !== orderB) return orderA - orderB;
  return (Number(a.wp_id) || 0) - (Number(b.wp_id) || 0);
}

/**
 * Fetch all CMS content concurrently with resilient fallback handling
 */
export async function fetchAllSiteData(fallbackData) {
  const results = await Promise.allSettled([
    fetchSettings(),
    fetchProjects(),
    fetchPeople(),
    fetchServices(),
    fetchBlogPosts(),
  ]);

  const [settingsRes, projectsRes, peopleRes, servicesRes, postsRes] = results;

  const merged = { ...fallbackData };

  // 1. Settings (brand, hero, stats, contact, social, values, approach, collaboration)
  if (settingsRes.status === 'fulfilled' && settingsRes.value && typeof settingsRes.value === 'object') {
    const s = settingsRes.value;
    if (s.brand?.name) merged.brand = { ...merged.brand, ...s.brand };
    if (s.hero?.image) merged.hero = { ...merged.hero, ...s.hero };
    if (s.cta?.headline) merged.cta = { ...merged.cta, ...s.cta };
    if (s.about?.title) merged.about = { ...merged.about, ...s.about };
    if (Array.isArray(s.stats) && s.stats.length > 0) merged.stats = s.stats;
    if (s.contact?.email) merged.contact = { ...merged.contact, ...s.contact };
    if (Array.isArray(s.social) && s.social.length > 0) merged.social = s.social;
    if (Array.isArray(s.values) && s.values.length > 0) merged.values = s.values;
    if (Array.isArray(s.approach) && s.approach.length > 0) merged.approach = s.approach;
    if (s.collaboration?.headline) merged.collaboration = { ...merged.collaboration, ...s.collaboration };
  }

  // 2. Projects
  if (projectsRes.status === 'fulfilled' && Array.isArray(projectsRes.value)) {
    merged.projects = [...projectsRes.value].sort(sortByDisplayOrder);
  }

  // 3. People
  if (peopleRes.status === 'fulfilled' && Array.isArray(peopleRes.value)) {
    merged.people = [...peopleRes.value].sort(sortByDisplayOrder);
  }

  // 4. Services
  if (servicesRes.status === 'fulfilled' && Array.isArray(servicesRes.value)) {
    merged.services = [...servicesRes.value].sort(sortByDisplayOrder);
  }

  // 5. Blog
  if (postsRes.status === 'fulfilled' && Array.isArray(postsRes.value)) {
    merged.blog = [...postsRes.value].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  const isLive = [settingsRes, projectsRes, peopleRes, servicesRes, postsRes].some(
    (r) => r.status === 'fulfilled'
  );

  return { data: merged, isLive };
}
