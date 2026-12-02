import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import original_script_studio as studio


class ScriptStudioTests(unittest.TestCase):
    def test_parse_json_and_fenced_json(self):
        self.assertEqual(studio.parse('{"ok": true}'), {"ok": True})
        self.assertEqual(studio.parse('\\n```json\\n{"ok": true}\\n```'), {"ok": True})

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

    def test_duration_ranges(self):
        self.assertEqual(studio.duration_bounds("8–12 minutes"), (8.0, 12.0))
        self.assertEqual(studio.duration_bounds("10 minutes"), (10.0, 10.0))
        self.assertIsNone(studio.duration_bounds("Topic-dependent"))

    def test_word_count(self):
        self.assertEqual(studio.word_count("A curious science story."), 4)

    def test_source_schema_rejects_invalid_url(self):
        with self.assertRaises(ValueError):
            studio.validate_sources([{"source_id":"S1","url":"http://bad","domain":"bad","http_status":200}] * 3)

    def test_scene_schema_requires_claim_mapping_and_visuals(self):
        scenes=[]
        for i in range(1,7):
            scenes.append({
                "scene_number":i,"narration":"Explain a supported fact.",
                "visual_beat":"A clear visual demonstration.","visual_strategy":"chart_or_diagram",
                "duration_seconds":20,"claim_ids":["C1"],"on_screen_citation_ids":["S1"]
            })
        self.assertTrue(studio.validate_scenes(scenes, {"C1"}, {"S1"}))
        scenes[0]["claim_ids"]=[]
        with self.assertRaises(ValueError):
            studio.validate_scenes(scenes, {"C1"}, {"S1"})


if __name__ == "__main__":
    unittest.main()
