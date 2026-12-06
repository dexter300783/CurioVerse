/* CurioVerse shared catalogue loader
   Loads collection metadata and the six independent project catalogues. */
window.loadCatalogue = async function loadCatalogue() {
  const files = [
    'data/warposter.json',
    'data/coinfographics.json',
    'data/heritage.json',
    'data/creative.json',
    'data/apps.json',
    'data/stories.json'
  ];
  const [siteResponse, ...responses] = await Promise.all([
    fetch('data/site.json'),
    ...files.map(file => fetch(file))
  ]);
  if (!siteResponse.ok) throw new Error('Could not load data/site.json');
  const failed = responses.findIndex(response => !response.ok);
  if (failed !== -1) throw new Error('Could not load ' + files[failed]);
  const [siteData, ...catalogues] = await Promise.all([
    siteResponse.json(),
    ...responses.map(response => response.json())
  ]);
  const projects = catalogues.flat();
  return {
    site: siteData.site || {},
    collections: siteData.collections || [],
    projects
  };
};
