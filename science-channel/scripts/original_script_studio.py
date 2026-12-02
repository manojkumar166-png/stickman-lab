#!/usr/bin/env python3
import datetime as dt, html, json, os, re, time
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import requests

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/"science-channel"/"original-scripts"
KEY=os.getenv("GEMINI_API_KEY","").strip()
MODEL=os.getenv("GEMINI_MODEL","gemini-3.5-flash-lite").strip()
TOPIC=os.getenv("SCRIPT_TOPIC","").strip()
DURATION=os.getenv("TARGET_DURATION","Topic-dependent").strip()
API=f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
HTTP=requests.Session()
HTTP.headers["User-Agent"]="ScienceScriptStudio/1.0 (educational research)"

class Extractor(HTMLParser):
    def __init__(self): super().__init__(); self.parts=[]; self.skip=0
    def handle_starttag(self,t,a):
        if t.lower() in ("script","style","noscript","svg","nav","footer","header"): self.skip+=1
    def handle_endtag(self,t):
        if t.lower() in ("script","style","noscript","svg","nav","footer","header") and self.skip: self.skip-=1
    def handle_data(self,d):
        if not self.skip and d.strip(): self.parts.append(d.strip())

def parse(raw):
    lines=raw.strip().splitlines()
    fence=chr(96)*3
    if lines and lines[0].lstrip().startswith(fence): lines=lines[1:]
    if lines and lines[-1].strip().startswith(fence): lines=lines[:-1]
    raw="\n".join(lines); start=raw.find("{")
    if start<0: raise ValueError("No JSON object in model response")
    depth=0; quoted=False; escaped=False
    for i in range(start,len(raw)):
        c=raw[i]
        if quoted:
            if escaped: escaped=False
            elif c=="\\": escaped=True
            elif c=='"': quoted=False
        elif c=='"': quoted=True
        elif c=="{": depth+=1
        elif c=="}":
            depth-=1
            if depth==0: return json.loads(raw[start:i+1])
    raise ValueError("Incomplete JSON")

def gemini(prompt,search=False,temp=0.2):
    if not KEY: raise RuntimeError("GEMINI_API_KEY is required")
    body={"contents":[{"parts":[{"text":prompt}]}],
          "generationConfig":{"temperature":temp,"maxOutputTokens":14000}}
    if search: body["tools"]=[{"google_search":{}}]
    else: body["generationConfig"]["responseMimeType"]="application/json"
    last=None
    for attempt in range(3):
        try:
            r=HTTP.post(API,params={"key":KEY},json=body,timeout=(10,180)); r.raise_for_status()
            c=(r.json().get("candidates") or [])[0]
            raw="".join(p.get("text","") for p in c.get("content",{}).get("parts",[]) if isinstance(p,dict))
            if not raw: raise RuntimeError("No model text returned")
            return parse(raw),c.get("groundingMetadata",{})
        except Exception as e:
            last=e; print(f"Gemini attempt {attempt+1}/3: {e}",flush=True)
            if attempt<2: time.sleep(2**(attempt+1))
    raise RuntimeError(f"Gemini failed: {last}")

def main():
    topic=TOPIC
    topic_selection={"mode":"manual","topic":topic,"reason":"User supplied a manual topic."}
    if not topic:
        discovery,_=gemini("""Find ONE strong current/trending documentary topic for a faceless YouTube channel in the niche “Science, Technology & How the World Works”.
Use Google Search grounding to assess what is attracting credible attention RIGHT NOW: recent scientific discoveries, technology developments, space missions, engineering breakthroughs, energy, computing/AI, Earth systems, and surprising explanations of everyday infrastructure. Prefer topics with multiple recent independent, reputable sources and a clear evergreen explanatory angle.
Do not choose celebrity gossip, politics, generic AI hype, unverified viral claims, or speculation presented as fact. Do not claim popularity without evidence. Choose a compelling topic that can be accurately explained to a general audience and has enough credible source material for a 6–18 minute documentary.
Return JSON only: {"topic":"A specific compelling video topic phrased as a question or clear premise","why_now":"Why it appears timely, with dates where available","trend_signals":["specific grounded signal"],"evergreen_angle":"The lasting science/technology question beyond the news spike","search_queries":["..."]}. Never invent search trends, traffic numbers, dates or source URLs. If trend evidence is weak, say so clearly.""",True,temp=0.35)
        topic=str(discovery.get("topic","")).strip()
        if not topic or len(topic)>180:
            raise RuntimeError("Gemini did not return a valid automatically selected topic (max 180 characters).")
        topic_selection={"mode":"automatic_trending","topic":topic,"why_now":discovery.get("why_now",""),
            "trend_signals":discovery.get("trend_signals",[]),"evergreen_angle":discovery.get("evergreen_angle","")}
        print(f"Gemini selected current niche topic: {topic}",flush=True)
    if len(topic)>180: raise ValueError("Topic must be at most 180 characters")
    research,meta=gemini(f"""Research this topic for the documentary channel niche Science, Technology & How the World Works: {topic}.
Use Google Search grounding to discover 8-12 credible sources. Prioritise peer-reviewed original research, scientific reviews, NASA/ISRO/NOAA/USGS/NIST, universities and research institutes. Avoid Wikipedia, forums, social posts, SEO farms and unsourced blogs. Seek independent sources, not copies of one press release.
Return JSON only: {{"research_question":"...","scope":"...","search_queries":["..."]}}. Do not invent source URLs; source URLs must come from grounding metadata.""",True)
    candidates=[]; seen=set()
    for ch in meta.get("groundingChunks",[]) or []:
        w=ch.get("web",{}) if isinstance(ch,dict) else {}; u=w.get("uri","")
        if u.startswith("https://") and u not in seen: seen.add(u); candidates.append((u,w.get("title","")))
    if len(candidates)<3: raise RuntimeError("Fewer than 3 grounded source URLs; stopping unsourced draft.")
    sources=[]
    for n,(url,title) in enumerate(candidates[:14],1):
        try:
            r=HTTP.get(url,timeout=(10,35),allow_redirects=True)
            if r.status_code>=400 or "html" not in r.headers.get("Content-Type","").lower(): continue
            p=Extractor(); p.feed(r.text); txt=re.sub(r"\s+"," ",html.unescape(" ".join(p.parts))).strip()
            if len(txt)<500: continue
            sources.append({"source_id":f"SRC-{n:02d}","title":title or r.url,"url":r.url,
                "domain":urlparse(r.url).netloc.lower(),"retrieved_utc":dt.datetime.now(dt.timezone.utc).isoformat(),
                "http_status":r.status_code,"text":txt[:10000]})
        except Exception as e: print(f"Source retrieval skipped {url}: {e}",flush=True)
    if len(sources)<3: raise RuntimeError(f"Only {len(sources)} source pages retrieved; refusing to draft.")
    source_ids={x["source_id"] for x in sources}
    corpus=[{k:x[k] for k in ("source_id","title","url","domain","text")} for x in sources]
    evidence,_=gemini(f"""Use ONLY the retrieved source text below; do not use outside knowledge. Build a claim-by-claim ledger with 12-25 factual claims. Every claim must cite one or more supplied source IDs and an evidence summary that accurately reflects the text. Important claims should use two independent sources where possible; otherwise mark single_source_human_check. Mark uncertainty and disagreement. Never invent details, quotes, statistics, URLs or page numbers.
Return JSON: {{"research_summary":"...","claims":[{{"claim_id":"CLM-001","claim":"...","evidence_summary":"...","source_ids":["SRC-01"],"importance":"high|medium|low","confidence":"high|medium|low","review_status":"supported|single_source_human_check|uncertain|unsupported","caveat":"..."}}],"open_questions":["..."],"story_outline":["..."]}}
Topic: {topic}. Corpus: {json.dumps(corpus,ensure_ascii=False)}""",temp=0.1)
    claims=evidence.get("claims",[])
    if len(claims)<5: raise RuntimeError("Too few evidence-backed claims")
    claim_ids=set()
    for c in claims:
        cid=c.get("claim_id"); ids=c.get("source_ids",[])
        if not cid or cid in claim_ids or not ids or any(x not in source_ids for x in ids): raise ValueError("Invalid claim ID or un-retrieved source reference")
        claim_ids.add(cid)
        if c.get("importance")=="high" and len(set(ids))<2:
            c["review_status"]="single_source_human_check"
            c["caveat"]=(c.get("caveat","")+" High-importance claim has fewer than two independent sources; human check required.").strip()
    length="Choose duration based on topic complexity; do not pad." if DURATION.lower()=="topic-dependent" else f"Target duration {DURATION}; do not pad."
    episode,_=gemini(f"""Write an original, human-quality documentary narration in English for Science, Technology & How the World Works. Topic: {topic}. Style: documentary storytelling with investigative curiosity and clear conversational explanations. {length}
Use ONLY the supplied evidence ledger and source text for factual claims. Never invent facts, numbers, dates, studies, quotes, scientists, experiments or causal mechanisms. Every factual scene must cite claim IDs. Preserve uncertainty; do not present hypotheses as settled facts. If evidence is insufficient, narrow the story or state the gap. No filler, repetitive restatement, clickbait or generic AI intro. Explain how we know, what evidence shows and what remains unknown. Paraphrase source material.

YOUTUBE POLICY-AWARE EDITORIAL STANDARD (apply to meaning, not keyword tricks):
- Aim for broadly advertiser-friendly educational science narration. Avoid gratuitous profanity, slurs, sexual detail, graphic injury/blood/gore, sensational descriptions of death or violence, shocking phrasing and needless descriptions of dangerous acts.
- When sensitive subjects are scientifically or historically necessary, keep treatment factual, brief, contextualised and non-graphic. Prefer neutral wording such as “died” rather than graphic detail. Name abuse or sexual violence accurately when essential, without explicit detail. Never euphemise in a way that changes facts, hides harm or trivialises victims.
- Do not provide actionable instructions facilitating self-harm, violence, weapon construction, dangerous stunts or illegal activity. Explain risks and prevention at a high level where relevant.
- Do not use slurs, demeaning language, stereotypes or hateful framing. Avoid misleading hooks, titles and thumbnail claims.
- Never promise guaranteed monetisation or YouTube approval. Educational context does not automatically make all content advertiser-suitable.
- Do not mechanically swap flagged words to evade moderation. Use precise, respectful, less graphic language only when accurate. Flag unavoidable sensitive content for human review with a reason.

HUMAN-LIKE NARRATION STANDARD:
- Sound like a thoughtful human science presenter speaking to one curious viewer. Use natural contractions where suitable, varied sentence lengths, concrete accurate analogies and story-led transitions.
- Open with a specific puzzle, verified surprising observation or relatable question. Avoid generic openings such as “In today's video”, “Welcome back”, “Have you ever wondered” and “Imagine a world”.
- Avoid formulaic phrases, repetitive rhetorical questions, fake suspense, overblown adjectives, robotic summaries and repeated AI clichés.
- Explain technical terms in plain language at first use. Keep narration speakable aloud; avoid dense academic prose and long lists.
- Create a distinct original voice. Do not imitate a named creator, channel, living person or copyrighted script. Never sacrifice accuracy for personality.
Determine the number of scenes from topic complexity and natural visual changes. NO fixed scene count; never force 48. Use only as many scenes as the story needs (6-60). Do not pad.
For each scene choose visual strategy stock_video, stock_image, archival_or_scientific_source, ai_image, ai_video, custom_animation, chart_or_diagram or mixed. Give stock search phrases, AI prompts where useful, and equations/units/assumptions/animation steps for calculations. Stock phrases are not proof assets exist. AI visuals are illustrative, not evidence.
Return JSON: {{"title":"...","description":"...","target_minutes":"...","estimated_word_count":0,"story_angle":"...","scenes":[{{"scene_number":1,"section_title":"...","narration":"...","visual_beat":"...","claim_ids":["CLM-001"],"visual_strategy":"...","stock_video_search":["..."],"stock_image_search":["..."],"ai_image_prompt":"...","ai_video_prompt":"...","animation_notes":"...","on_screen_citation_ids":["SRC-01"]}}]}}
Only use supplied IDs. Ledger: {json.dumps(evidence,ensure_ascii=False)}. Retrieved sources: {json.dumps(corpus,ensure_ascii=False)}""",temp=0.5)
    scenes=episode.get("scenes",[])
    if not 6<=len(scenes)<=60: raise ValueError("Variable scene count must be 6-60; no fixed 48-scene requirement")
    for i,sc in enumerate(scenes,1):
        if sc.get("scene_number")!=i or not str(sc.get("narration","")).strip(): raise ValueError(f"Invalid scene {i}")
        if any(x not in claim_ids for x in sc.get("claim_ids",[])): raise ValueError(f"Unknown claim ID in scene {i}")
        if any(x not in source_ids for x in sc.get("on_screen_citation_ids",[])): raise ValueError(f"Unknown source ID in scene {i}")
    review,_=gemini(f"""Adversarially check this script against ONLY its evidence ledger and retrieved text. Flag unsupported/overstated claims, missing citations, wrong numbers or units, hypotheses presented as facts, misleading analogies and missing qualifications. Also audit for YouTube policy/advertiser-suitability risks and natural human delivery: gratuitously graphic or sensational wording, profanity, slurs, sexual detail, dangerous actionable instructions, hateful framing, misleading hooks, AI clichés and repetitive phrasing. Suggest neutral alternatives only when they preserve facts. Never recommend keyword substitutions to evade moderation. If sensitive wording is necessary for accuracy, explain why human contextual review is needed. Do not approve it or invent sources.
Return JSON: {{"overall_assessment":"...","issues":[{{"severity":"critical|high|medium|low","scene_number":1,"problem":"...","suggested_fix":"...","category":"factual|youtube_safety|advertiser_suitability|human_narration"}}],"missing_evidence":["..."],"human_checks":["..."],"sensitive_content_flags":[{{"scene_number":1,"phrase_or_topic":"...","reason":"...","neutral_alternative":"..."}}],"human_narration_notes":["..."]}}
Script: {json.dumps(episode,ensure_ascii=False)} Ledger: {json.dumps(evidence,ensure_ascii=False)} Sources: {json.dumps(corpus,ensure_ascii=False)}""",temp=0.1)
    day=dt.date.today().isoformat(); slug=re.sub(r"[^a-z0-9]+","-",episode.get("title",TOPIC).casefold()).strip("-")[:70] or "science-topic"
    base=OUT/day/slug; folder=base; n=2
    while folder.exists(): folder=base.with_name(base.name+f"-{n:02d}"); n+=1
    folder.mkdir(parents=True)
    pub=[{k:x[k] for k in ("source_id","title","url","domain","retrieved_utc","http_status")} for x in sources]
    (folder/"sources.json").write_text(json.dumps(pub,indent=2,ensure_ascii=False)+"\n")
    (folder/"episode.json").write_text(json.dumps({"title":episode.get("title",TOPIC),"topic":topic,"topic_selection":topic_selection,
        "niche":"Science, Technology & How the World Works","date":day,"target_minutes":episode.get("target_minutes",DURATION),
        "scene_count":len(scenes),"source_count":len(sources),"claim_count":len(claims),
        "status":"awaiting_human_fact_check","human_verified":False,"generated_by":MODEL},indent=2,ensure_ascii=False)+"\n")
    (folder/"research-notes.md").write_text("# Research notes\n\n"+evidence.get("research_summary","")+
        "\n\n## Open questions\n"+"\n".join("- "+x for x in evidence.get("open_questions",[]))+
        "\n\n## Story outline\n"+"\n".join(f"{i}. {x}" for i,x in enumerate(evidence.get("story_outline",[]),1))+"\n")
    ledger=["# Claim-evidence ledger","","AI-generated mapping; human verification required.",""]
    for c in claims: ledger += [f"## {c['claim_id']} — {c.get('claim','')}","",f"- Status: {c.get('review_status','unspecified')}",
        f"- Importance/confidence: {c.get('importance')} / {c.get('confidence')}",f"- Sources: {', '.join(c.get('source_ids',[]))}",
        f"- Evidence: {c.get('evidence_summary','')}",f"- Caveat: {c.get('caveat','') or 'None'}",""]
    (folder/"claim-evidence-ledger.md").write_text("\n".join(ledger))
    refs=["# Sources and references","","URLs below came from Google Search grounding and were retrieved over HTTPS. Retrieval alone does not prove claim support; inspect originals.",""]
    for x in pub: refs += [f"## {x['source_id']} — {x['title']}","",f"- URL: {x['url']}",f"- Domain: {x['domain']}",f"- Retrieved: {x['retrieved_utc']}",""]
    (folder/"sources-and-references.md").write_text("\n".join(refs))
    script=[f"# {episode.get('title',TOPIC)}","",episode.get("description",""),"",
        f"Recommended duration: {episode.get('target_minutes',DURATION)}","",
        "DRAFT — AI-assisted and source-linked, NOT human-verified. Inspect original sources before recording or publishing.",""]
    for sc in scenes: script += [f"## Scene {sc['scene_number']:02d} — {sc.get('section_title','')}","",sc["narration"],"",
        "Evidence claims: "+(", ".join(sc.get("claim_ids",[])) or "No claim IDs; review narration."),""]
    (folder/"script.md").write_text("\n".join(script))
    (folder/"scenes.json").write_text(json.dumps(scenes,indent=2,ensure_ascii=False)+"\n")
    visual=["# Visual production plan",f"Scene count: {len(scenes)} (topic-dependent)",""]
    stock=["# Stock search prompts",""]; ai=["# AI visual prompts",""]; anim=["# Calculations and animations",""]
    for sc in scenes:
        visual += [f"## Scene {sc['scene_number']:02d} — {sc.get('section_title','')}","",
            f"- Strategy: {sc.get('visual_strategy','human selection required')}",f"- Visual: {sc.get('visual_beat','')}",
            f"- Video searches: {'; '.join(sc.get('stock_video_search',[]))}",f"- Image searches: {'; '.join(sc.get('stock_image_search',[]))}",
            f"- AI image: {sc.get('ai_image_prompt','')}",f"- AI video: {sc.get('ai_video_prompt','')}",
            f"- Animation: {sc.get('animation_notes','')}",f"- On-screen sources: {', '.join(sc.get('on_screen_citation_ids',[]))}",""]
        if sc.get("stock_video_search") or sc.get("stock_image_search"):
            stock += [f"## Scene {sc['scene_number']:02d}",""]+[f"- Video: {x}" for x in sc.get("stock_video_search",[])]+[f"- Image: {x}" for x in sc.get("stock_image_search",[])]+[""]
        if sc.get("ai_image_prompt") or sc.get("ai_video_prompt"):
            ai += [f"## Scene {sc['scene_number']:02d}","","- Image: "+sc.get("ai_image_prompt",""),"- Video: "+sc.get("ai_video_prompt",""),"AI visuals are illustrative, not evidence.",""]
        if sc.get("animation_notes"): anim += [f"## Scene {sc['scene_number']:02d}","",sc["animation_notes"],""]
    for name,lines in [("visual-production-plan.md",visual),("stock-search-prompts.md",stock),("ai-visual-prompts.md",ai),("calculation-animations.md",anim)]:
        (folder/name).write_text("\n".join(lines))
    issues=review.get("issues",[])
    (folder/"quality-review.md").write_text("# Automated quality review\n\n"+review.get("overall_assessment","No assessment returned")+
        "\n\nAI review only; not proof of accuracy or human fact-checking.\n\n## Issues\n"+
        ("\n".join(f"- {x.get('severity')} scene {x.get('scene_number')}: {x.get('problem')} Fix: {x.get('suggested_fix')}" for x in issues) or "- No issues returned; human review still required.")+
        "\n\n## Missing evidence\n"+"\n".join("- "+x for x in review.get("missing_evidence",[]))+
        "\n\n## Human checks\n"+"\n".join("- "+x for x in review.get("human_checks",[]))+"\n")
    (folder/"human-review.md").write_text("# Human review and approval\n\nSTATUS: PENDING — NOT HUMAN VERIFIED\n\n"
        "A person must inspect original sources and verify claims, calculations, dates, units, uncertainty, quotations, visuals and asset licences. AI cannot approve its own work.\n\n"
        "## Checklist\n- [ ] Open and inspect every cited source.\n- [ ] Confirm every important claim is directly supported.\n"
        "- [ ] Cross-check high-importance claims against two independent sources, or document the single authoritative source.\n"
        "- [ ] Independently verify dates, figures, units and calculations.\n- [ ] Preserve scientific uncertainty.\n"
        "- [ ] Verify quotations and historical details.\n- [ ] Check asset licences and attribution.\n"
        "- [ ] Edit narration for originality, clarity and natural delivery.\n- [ ] Approve for recording.\n\nReviewer: \nReview date: \nDecision: PENDING\n")
    (folder/"README.md").write_text(f"# {episode.get('title',TOPIC)}\n\nNiche: Science, Technology & How the World Works\n\nScenes: {len(scenes)} (variable) | Sources: {len(sources)} | Claims: {len(claims)}\n\nStatus: awaiting human fact-check. Review script.md, claim-evidence-ledger.md, sources-and-references.md, scenes.json, visual-production-plan.md, stock-search-prompts.md, ai-visual-prompts.md, calculation-animations.md, quality-review.md and human-review.md.\n")
    print(f"Created {folder.relative_to(ROOT)}: {len(scenes)} scenes, {len(sources)} retrieved sources, {len(claims)} claims. Human approval pending.",flush=True)

if __name__=="__main__": main()
