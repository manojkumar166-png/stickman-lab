import { createSam } from './sam-character.js';
import { resetSam } from './sam-rig.js';
import { SAM_SCENES, SCENE_DATA, CATEGORIES, getScene } from './sam-scenes.js';
import { validateSceneRegistry, validateAllScenes } from './sam-quality-check.js';

const $ = id => document.getElementById(id);
const sam = createSam($('sam-stage'), { id: 'wealthcraft-sam' });
let current = SAM_SCENES.SCENE_001;
let timeline = null;
const tested = new Set();

const categorySelect = $('categorySelect');
const sceneSelect = $('sceneSelect');
categorySelect.innerHTML = '<option value="">All categories (200)</option>' +
  CATEGORIES.map(([id, name]) => `<option value="${id}">${name}</option>`).join('');

function fillScenes() {
  const cat = categorySelect.value;
  const rows = SCENE_DATA.filter(d => !cat || d.category === cat);
  sceneSelect.innerHTML = rows.map(d => `<option value="${d.id}">${d.id} — ${d.name}</option>`).join('');
  $('sceneList').innerHTML = rows.map(d =>
    `<button type="button" data-scene="${d.id}" class="${d.id === current.id ? 'active' : ''}">${d.id}<br>${d.name}</button>`).join('');
  document.querySelectorAll('[data-scene]').forEach(btn =>
    btn.addEventListener('click', () => selectScene(btn.dataset.scene, true)));
}
function meta(duration) {
  const catName = CATEGORIES.find(c => c[0] === current.category)?.[1] || current.category;
  $('sceneMeta').innerHTML = `
    <dt>Scene</dt><dd>${current.id} — ${current.name}</dd>
    <dt>Category</dt><dd>${catName}</dd>
    <dt>Action</dt><dd>${current.action}</dd>
    <dt>Expression</dt><dd>${current.expression}</dd>
    <dt>Props</dt><dd>${current.props.length ? current.props.join(', ') : 'none'}</dd>
    <dt>Duration</dt><dd>${duration ? duration.toFixed(2) + 's' : '—'}</dd>
    <dt>Tested here</dt><dd>${tested.size}/200</dd>`;
}
function updateCompletion() {
  const reg = validateSceneRegistry();
  $('completion').textContent = reg.valid
    ? `${reg.implemented}/${reg.total} scenes implemented`
    : `Registry errors: ${reg.errors.length}`;
}
function build(autoplay = false) {
  if (timeline) timeline.kill();
  timeline = current.create(sam);
  sam.activeTimeline = timeline;
  timeline.timeScale(Number($('speed').value));
  timeline.eventCallback('onUpdate', () => {
    $('sceneProgress').value = timeline.progress();
  });
  timeline.eventCallback('onComplete', () => {
    $('sceneProgress').value = 1;
    tested.add(current.id);
    meta(timeline.duration());
  });
  meta(timeline.duration());
  if (autoplay) timeline.play(0); else timeline.pause(0);
  return timeline;
}
function selectScene(id, autoplay = false) {
  current = getScene(id);
  sceneSelect.value = current.id;
  fillScenes();
  sceneSelect.value = current.id;
  build(autoplay);
}
categorySelect.addEventListener('change', () => {
  fillScenes();
  if (sceneSelect.value) selectScene(sceneSelect.value, false);
});
sceneSelect.addEventListener('change', () => selectScene(sceneSelect.value, true));
$('playBtn').addEventListener('click', () => { if (!timeline || timeline.progress() >= 1) build(true); else timeline.play(); });
$('replayBtn').addEventListener('click', () => build(true));
$('pauseBtn').addEventListener('click', () => timeline?.pause());
$('resumeBtn').addEventListener('click', () => timeline?.resume());
$('resetBtn').addEventListener('click', () => {
  if (timeline) timeline.kill();
  resetSam(sam, { expression: current.expression });
  $('sceneProgress').value = 0;
  build(false);
});
$('speed').addEventListener('input', e => {
  $('speedValue').textContent = `${e.target.value}×`;
  timeline?.timeScale(Number(e.target.value));
});
$('qualityBtn').addEventListener('click', () => {
  $('qualityResult').textContent = 'Running all 200 scenes…';
  setTimeout(() => {
    const report = validateAllScenes(sam);
    report.tested && SCENE_DATA.forEach(d => tested.add(d.id));
    $('qualityResult').textContent = report.valid
      ? `PASS — ${report.tested}/${report.total} scenes played, seeked and reset with no errors.`
      : `FAIL — ${report.errors.length} error(s):\n` + report.errors.slice(0, 30).join('\n');
    updateCompletion();
    build(false);
  }, 30);
});

fillScenes();
updateCompletion();
build(false);

// Exposed for automated tests and video-render tooling.
window.SamPreview = {
  sam, scenes: SAM_SCENES, sceneData: SCENE_DATA, categories: CATEGORIES,
  selectScene, build,
  get timeline() { return timeline; },
  get current() { return current; },
  validateAll: () => validateAllScenes(sam),
  validateRegistry: validateSceneRegistry
};
