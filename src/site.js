import { aggregatorModules, databaseModules, farmerModules, metrics, roadmap } from './blueprint.js';

const endpoints = ['/auth/otp', '/farmers', '/farms', '/water-sources', '/fertilizer-usages', '/planting-records', '/weeding-records', '/pest-control-records', '/harvest-records', '/storage-metrics', '/produce-batches', '/dpp/generate', '/dpp/verify', '/inspections', '/rejections', '/stock-inventory', '/warehouse-storage', '/transport-logs', '/invoices', '/payments', '/distribution-records', '/sync/push', '/sync/pull'];

function list(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
}
function pills(items) {
  return items.map((item) => `<span class="pill">${item}</span>`).join('');
}
function moduleCard(module, index, platform) {
  return `<article class="module-card"><div class="module-number">${index + 1}</div><div><p class="platform-label">${platform}</p><h3>${module.title}</h3><p>${module.goal}</p><h4>Capture</h4><div class="chip-cloud">${pills(module.captures)}</div>${module.features ? `<h4>System features</h4>${list(module.features)}` : ''}${module.decision ? `<p class="decision"><strong>Decision rule:</strong> ${module.decision}</p>` : ''}</div></article>`;
}
function renderList(id, items) {
  document.getElementById(id).innerHTML = items.map((item) => `<li>${item}</li>`).join('');
}

document.getElementById('farmer-modules').innerHTML = farmerModules.map((module, index) => moduleCard(module, index, 'Farmer platform')).join('');
document.getElementById('aggregator-modules').innerHTML = aggregatorModules.map((module, index) => moduleCard(module, index, 'Aggregator platform')).join('');
renderList('farmer-schema', databaseModules.farmer);
renderList('aggregator-schema', databaseModules.aggregator);
document.getElementById('api-grid').innerHTML = endpoints.map((endpoint) => `<code>${endpoint}</code>`).join('');
document.getElementById('roadmap-grid').innerHTML = roadmap.map((phase) => `<article class="card"><h3>${phase.phase}</h3>${list(phase.items)}</article>`).join('');
document.getElementById('metrics').innerHTML = pills(metrics);
