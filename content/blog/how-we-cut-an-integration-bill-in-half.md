---
title: "How we cut an integration platform bill in half"
date: 2026-12-01
description: "What an audit of 250+ integrations found, and how redesigning around common patterns cut usage by more than half without hurting uptime."
draft: true
---

DRAFT: needs Garry's review and extra specifics before publishing. Set `draft: false` in the front matter to publish.

Usage-based integration platforms are easy to start and hard to keep tidy. On a US pharmaceutical logistics platform I led in-house, annual usage had grown to roughly 600 million tasks across more than 250 business-critical integrations. Licensing cost followed usage.

## What we did

We audited every integration, retired the redundant ones, redesigned the rest around shared patterns, and set standards for new builds.

## The result

Usage fell to about 250 million tasks a year, a reduction of more than half, and uptime stayed above 99%.

## What this means for your environment

(Add 3 to 4 anonymized, specific lessons here: what drove most of the usage, what kinds of flows were redundant, how ownership was assigned, what the new standards require.)
