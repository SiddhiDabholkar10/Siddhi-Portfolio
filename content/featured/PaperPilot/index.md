---
date: '1'
title: 'PaperPilot AI'
cover: '../Picture6.png'
github: 'https://github.com/SiddhiDabholkar10/PaperPilot'
tech:
  - Python
  - LangGraph
  - Pinecone
  - BM25
  - FastAPI
  - React
  - SQLite
  - GROBID
# Once the December version is pushed to GitHub, replace "The result" below with:
# - **The result:** I tested it on 100 questions and kept improving it. The share of citations that were correct rose from 20% to 57%, it now cites 77% of the papers it should (up from 63%), and failed answers dropped from 23 to 0.
---

An AI research assistant that answers questions from 803 research papers and shows where each answer came from.

- **The problem:** AI tools can sound confident and still be wrong. For research, you need to know which paper a claim came from.
- **What I built:** a team of AI agents with one job each. One breaks down the question, one finds evidence, one decides if the evidence is good enough, one writes the answer, and one checks each cited sentence against its source.
- **The result:** I tested it on 100 questions. On average it cited 71% of the papers it should have, and it cited every expected paper on 58 of them.
