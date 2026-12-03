---
title: "Is your business ready for UAT? Seven questions to ask before testing starts"
date: 2026-12-03
description: "User acceptance testing is where an ERP project finds out whether it works for the business. Seven questions that show whether you are ready to start, before the schedule starts slipping."
draft: false
---

User acceptance testing is the last real chance to find out whether a new ERP works for the people who will use it. It is also where many Dynamics 365 projects start to slip. Business testers, often called key users, are pulled back to their day jobs, scripts turn out to be unreadable, the environment misbehaves, and a go-live date that looked safe starts to move.

In this post, "business testers" and "key users" mean the same thing: the people from the business who test the system. Most of those problems are visible before UAT starts. If you can answer the seven questions below with a clear yes, you are in good shape. A maybe on any of them is worth fixing now, while it still costs a conversation and not a delay.

## 1. Have the earlier test cycles really finished?

UAT is not the place to find basic defects. Before it starts, the system integration test cycle should have met its exit criteria: no open critical defects, and a documented workaround for every high one. If UAT begins while SIT is still unstable, key users spend their limited time logging problems the project team should have caught, and they lose confidence in the system before they have judged whether it fits their work.

## 2. Are your key users named, and is their time protected?

"The business will test it" is not a plan. Every process needs a named business tester with real hours set aside, and their day job needs backfill where it cannot wait. A common reason UAT overruns is that key users end up with a fraction of the time they were promised. Ask their managers, not only the key users, whether the time is agreed.

## 3. Are the scripts written in business language?

Test scripts written by the implementation team often read like configuration notes. Business testers should be able to follow them without translation, using realistic scenarios and data from their own work: a real customer order, a real supplier invoice, a month-end close. If a key user has to ask what a step means, the script will not find the problems you care about.

## 4. Is the environment stable and loaded with realistic data?

A UAT environment that restarts, refreshes unexpectedly or holds only a few dummy records produces noise. Check that it has a recent data migration trial in it, that integrations point to test versions of external systems wherever the partner allows it, and that nobody is deploying changes into it halfway through a test cycle.

## 5. Do your key users know the system and how to log a defect?

Training before UAT is not optional. Business testers who are learning the screens while they test will report "defects" that are really misunderstandings, and miss genuine ones. They also need to know how to log an issue so the team can reproduce it: what they did, what they expected and what happened.

## 6. Is there a daily triage and a clear sign-off?

UAT needs a fast defect rhythm: a short daily triage, an agreed way to rank severity, and an owner for every defect. At the end, sign-off should be recorded for each process, not given verbally in a meeting. A signed process tells leadership something real. A general feeling that "it seems fine" does not.

## 7. Does an automated regression pack run before the build reaches testers?

If every fix is retested by hand, UAT slows down with each cycle. An automated regression pack that runs on the final build before testers start protects their time, and it will matter even more after go-live. Dynamics 365 is updated several times a year, and key users will not be able to retest every release by hand. The automation should be planned before go-live, with a tool, an owner and a budget, not discovered afterwards.

## What to do with the answers

Count the "maybe" answers. Each one is a risk to the date, and you can usually fix it in a few days if you start early. If several of them point the same way, such as key users without time and scripts nobody understands, that is the signal to pause and re-plan before UAT, not during it.

I put these questions, and the ones for the later stages of a Dynamics 365 project, into free checklists you can work through with your team. You can [preview and download them here](/readiness-checklists). If you would like an independent view of where your own project stands, [get in touch](/contact).
