import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent))
import original_script_studio as studio


class FakeResponse:
    status_code = 200
    headers = {"Content-Type": "text/html; charset=utf-8"}
    text = "<html><body>" + ("independent science evidence " * 250) + "</body></html>"

    def __init__(self, url):
        self.url = url


def grounded_sources():
    return {"groundingChunks": [
        {"web": {"uri": f"https://example.org/source-{i}", "title": f"Research source {i}"}}
        for i in range(1, 4)
    ]}


def evidence_ledger():
    return {"research_summary": "A mocked evidence summary.", "open_questions": [],
            "story_outline": ["Question", "Evidence", "Conclusion"],
            "claims": [
                {"claim_id": f"CLM-{i:03d}", "claim": f"Supported claim {i}",
                 "evidence_summary": "The retrieved test corpus supports this.",
                 "source_ids": [f"SRC-0{((i - 1) % 3) + 1}"],
                 "importance": "medium", "confidence": "medium",
                 "review_status": "supported", "caveat": ""}
                for i in range(1, 7)
            ]}


def episode_draft():
    narration = " ".join(["supported", "science", "fact"] * 50)
    return {"title": "A Test of How the World Works", "description": "A mocked documentary.",
            "target_minutes": "6 minutes", "alternative_titles": ["Alternative title"],
            "alternative_hooks": ["Alternative hook"], "visual_style_prefix": "clean scientific illustration",
            "pronunciation_guide": [{"term": "test", "pronunciation": "test"}],
            "scenes": [
                {"scene_number": i, "section_title": f"Scene {i}", "narration": narration,
                 "duration_seconds": 60, "visual_beat": "A clear explanatory diagram",
                 "claim_ids": [f"CLM-{i:03d}"], "visual_strategy": "chart_or_diagram",
                 "stock_video_search": [], "stock_image_search": [],
                 "ai_image_prompt": "a diagram", "ai_video_prompt": "",
                 "animation_notes": "", "on_screen_citation_ids": ["SRC-01"]}
                for i in range(1, 7)
            ]}


class ScriptStudioTests(unittest.TestCase):
    def test_parse_json_and_fenced_json(self):
        self.assertEqual(studio.parse('{"ok": true}'), {"ok": True})
        self.assertEqual(studio.parse('''```json
{"ok": true}
```'''), {"ok": True})

    def test_manual_topic_is_preserved(self):
        topic, selection = studio.choose_topic("A topic I chose", [{"topic": "Different"}])
        self.assertEqual(topic, "A topic I chose")
        self.assertEqual(selection["mode"], "manual")

    def test_blank_topic_uses_highest_ranked_candidate(self):
        topic, selection = studio.choose_topic("", [
            {"topic": "Best topic", "total_score": 19, "rationale": "Strong sources"},
            {"topic": "Second topic", "total_score": 15},
        ])
        self.assertEqual(topic, "Best topic")
        self.assertEqual(selection["mode"], "automatic_trending")

    def test_blank_topic_without_candidates_fails_closed(self):
        with self.assertRaises(ValueError):
            studio.choose_topic("", [])

    def test_duration_ranges_and_word_count(self):
        self.assertEqual(studio.duration_bounds("8–12 minutes"), (8.0, 12.0))
        self.assertEqual(studio.duration_bounds("10 minutes"), (10.0, 10.0))
        self.assertIsNone(studio.duration_bounds("Topic-dependent"))
        self.assertEqual(studio.word_count("A curious science story."), 4)

    def test_render_ready_scene_contract(self):
        scenes = [{"title": f"Scene {i}", "narration": "Explain the mechanism.",
                   "background": "laboratory", "action": "explain", "visual": "A labelled diagram.",
                   "duration_seconds": 20, "source_claim_ids": ["C1"]} for i in range(1, 7)]
        self.assertTrue(studio.validate_render_ready_scenes(scenes))
        scenes[0].pop("source_claim_ids")
        with self.assertRaises(ValueError):
            studio.validate_render_ready_scenes(scenes)

    def test_failure_updates_partial_episode_and_keeps_run_report(self):
        with tempfile.TemporaryDirectory() as tmp:
            output = Path(tmp) / "output"
            episode_folder = output / "episode"
            episode_folder.mkdir(parents=True)
            episode_path = episode_folder / "episode.json"
            episode_path.write_text(json.dumps({"status": "generating"}), encoding="utf-8")
            with patch.object(studio, "OUT", output), patch.object(studio, "RUN_ID", "failure-test"), patch.object(studio, "CURRENT_STAGE", "quality_review"), patch.object(studio, "CURRENT_EPISODE_FOLDER", episode_folder):
                studio.write_failure(RuntimeError("simulated failure"))
            saved = json.loads(episode_path.read_text(encoding="utf-8"))
            self.assertEqual(saved["status"], "failed")
            self.assertEqual(saved["failure"]["stage"], "quality_review")
            report = json.loads((output / "_failures" / "failure-test.json").read_text(encoding="utf-8"))
            self.assertEqual(report["status"], "failed")

    def test_claim_coverage_rejects_unmapped_claims(self):
        scenes = [{"claim_ids": ["C1"]}]
        claims = [{"claim_id": "C1", "source_ids": ["S1"], "evidence_summary": "Evidence"},
                  {"claim_id": "C2", "source_ids": ["S1"], "evidence_summary": "Evidence"}]
        with self.assertRaises(ValueError):
            studio.validate_claim_coverage(scenes, claims, {"S1"})

    def test_source_schema_rejects_invalid_url(self):
        with self.assertRaises(ValueError):
            studio.validate_sources([{"source_id": f"S{i}", "url": "http://bad",
                                      "domain": "bad", "http_status": 200} for i in range(3)])

    def test_scene_schema_requires_claim_mapping_and_visuals(self):
        scenes = [{"scene_number": i, "narration": "Explain a supported fact.",
                   "visual_beat": "A clear visual demonstration.", "visual_strategy": "chart_or_diagram",
                   "duration_seconds": 20, "claim_ids": ["C1"], "on_screen_citation_ids": ["S1"]}
                  for i in range(1, 7)]
        self.assertTrue(studio.validate_scenes(scenes, {"C1"}, {"S1"}))
        scenes[0]["claim_ids"] = []
        with self.assertRaises(ValueError):
            studio.validate_scenes(scenes, {"C1"}, {"S1"})

    def run_mocked_generation(self, manual_topic):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            project = root / "youtube-science-channel"
            output = project / "output"
            output.mkdir(parents=True)
            schema_source = Path(studio.__file__).resolve().parents[1] / "schemas"
            shutil.copytree(schema_source, project / "schemas")
            topic_history = output / "topics-used.json"
            discovery = {"candidates": [
                {"topic": "How a New Battery Chemistry Stores Energy", "why_now": "Recent grounded work",
                 "trend_signals": ["Recent university research"], "evergreen_angle": "How batteries store energy",
                 "novelty_score": 5, "visual_potential_score": 5, "source_availability_score": 5,
                 "evergreen_score": 5, "copyright_footage_risk": "low", "rationale": "Strong evidence"}
            ]}
            responses = []
            if not manual_topic:
                responses.append((discovery, {}))
            responses.extend([
                ({"research_question": "How does it work?", "scope": "Mechanism", "search_queries": []}, grounded_sources()),
                (evidence_ledger(), {}),
                (episode_draft(), {}),
                ({"overall_assessment": "Mock review: verify all claims.", "issues": [],
                  "missing_evidence": [], "human_checks": [], "sensitive_content_flags": [],
                  "human_narration_notes": []}, {})
            ])
            with patch.object(studio, "ROOT", root), patch.object(studio, "OUT", output), \
                 patch.object(studio, "TOPIC_HISTORY", topic_history), \
                 patch.object(studio, "TOPIC", manual_topic), \
                 patch.object(studio, "DURATION", "Topic-dependent"), \
                 patch.object(studio, "LANGUAGE", "English"), \
                 patch.object(studio, "DRY_RUN", False), \
                 patch.object(studio, "RUN_ID", "test-run"), \
                 patch.object(studio, "gemini", side_effect=responses) as gemini_mock, \
                 patch.object(studio.HTTP, "get", side_effect=lambda url, **kwargs: FakeResponse(url)):
                studio.main()
            packages = [p.parent for p in output.rglob("episode.json")]
            self.assertEqual(len(packages), 1)
            saved = json.loads((packages[0] / "episode.json").read_text(encoding="utf-8"))
            self.assertEqual(saved["language"], "English")
            self.assertEqual(saved["actual_narration_word_count"], 900)
            self.assertEqual(saved["status"], "awaiting_human_fact_check")
            self.assertTrue((packages[0] / "render-ready-scenes.json").is_file())
            self.assertTrue((packages[0] / "quality-review.md").is_file())
            self.assertTrue((packages[0] / "human-review.md").is_file())
            history = json.loads(topic_history.read_text(encoding="utf-8"))
            self.assertEqual(history[-1]["topic"], saved["topic"])
            self.assertEqual(gemini_mock.call_count, 4 if manual_topic else 5)
            return saved

    def test_manual_topic_end_to_end_with_mocked_gemini_and_sources(self):
        saved = self.run_mocked_generation("Manual test topic")
        self.assertEqual(saved["topic"], "Manual test topic")
        self.assertEqual(saved["topic_selection"]["mode"], "manual")

    def test_automatic_topic_end_to_end_with_mocked_gemini_and_sources(self):
        saved = self.run_mocked_generation("")
        self.assertEqual(saved["topic"], "How a New Battery Chemistry Stores Energy")
        self.assertEqual(saved["topic_selection"]["mode"], "automatic_trending")
        self.assertEqual(len(saved["topic_candidates"]), 1)


if __name__ == "__main__":
    unittest.main()
