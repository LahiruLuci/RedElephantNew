const interests: Record<string, string> = {
  '/tours/cultural-classic': 'the 9-day Cultural Classic tour',
  '/tours/coastal-escape': 'the 5-day Coastal Escape tour',
  '/tours/wildlife-safari': 'the 8-day Ultimate Safari tour',
  '/tours/highland-retreat': 'the 7-day Highland Retreat tour',
  '/tours/adventure-rush': 'the 8-day Adventure Rush tour',
  '/tours/honeymoon-bliss': 'the 12-day Honeymoon Bliss tour',
  '/destinations/hillcountry': 'a private Hill Country tour including Kandy, Nuwara Eliya and Ella',
  '/destinations/airport': 'Colombo airport transfers',
  '/destinations/trincomalee': 'Trincomalee and Pasikuda',
  '/blog/whales': 'whale watching in Mirissa',
  '/wellness': 'a wellness retreat in Sri Lanka',
  '/weddings': 'planning a wedding or event in Sri Lanka',
};

export function whatsappUrl(path: string) {
  const route = path.split(/[?#]/)[0].replace(/\/$/, '');
  const slug = route.match(/^\/(?:destinations|itineraries|tours)\/([a-z0-9-]+)$/)?.[1];
  const interest = interests[route] ?? (slug ? slug.replaceAll('-', ' ') : 'a private Sri Lanka tour');
  const message = 'Hello Red Elephant! I’m interested in ' + interest + '. Could you share options and a quote?';
  return 'https://wa.me/94773157171?text=' + encodeURIComponent(message);
}
