---
date: '4'
title: 'CaseQuery'
cover: '../Picture1.jpeg'
github: 'https://github.com/SiddhiDabholkar10/caseQuery'
tech:
  - Python
  - FAISS
  - Sentence Transformers
  - BM25
  - Llama
---

An AI assistant that answers legal questions using real contracts and court opinions.

- **The problem:** finding the one passage that answers a legal question can mean reading through hundreds of pages.
- **What I built:** a search tool over 510 business contracts and Illinois court opinions. It finds the relevant passages first, then writes an answer based only on them and points to the source.
- **The result:** in a small 10-question test, its answers were closer to the reference answers than the same AI model working without the documents.
