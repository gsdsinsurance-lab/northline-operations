---
title: "How we avoided a six-figure integration renewal"
date: 2026-12-01
description: "Most integration spend is data moving more often than the business needs it. How matching sync frequency to real need cut usage by more than half and avoided an estimated $200K+ a year in licensing."
draft: true
---

DRAFT: needs Garry's review and a few specifics before publishing (see the bracketed notes). Set `draft: false` in the front matter to publish.

Usage-based integration platforms are easy to start and hard to keep tidy. On a US pharmaceutical logistics platform I led in-house, annual usage had grown to roughly 600 million tasks across more than 250 business-critical integrations. Licensing cost followed usage.

The integrations connected an ERP, a transportation and fleet platform, a custom warehouse application, a customer service application, an EDI network and a CRM. Very little transformation happened inside the integrations themselves. We had deliberately kept calculations and business logic outside the platform, so the integrations only had to move data. That made the usage question simple to ask: why is data moving, and how often does anyone actually need it?

## The question that mattered: how often is the data needed?

Most reviews of an integration bill start with the recipes. We started with the business process. For every flow we asked two questions:

1. How often does the business actually need this data in the target system?
2. How often is the integration actually pushing it?

When the second number is much bigger than the first, you are paying for movement nobody uses. A flow that pushes every few minutes to feed a report read once a day is a typical example.

## What we did

- **Analyzed the data and the process behind each flow.** We looked at what was being moved, who consumed it, and when they needed it.
- **Closed flows the business no longer needed.** Some integrations supported processes that had changed or ended.
- **Reduced frequency where data was not needed continuously.** Many flows moved to a schedule that matched the real need.
- **Moved some flows from continuous push to on-demand.** If the data is only needed when someone asks for it, fetch it then.
- **Reviewed the structure of the recipes themselves** to find where tasks were being consumed unnecessarily, and restructured them to use fewer tasks per run.

## The result

Usage fell from about 600 million tasks a year to about 250 million, a reduction of more than half, and uptime stayed above 99%.

Because usage came down, we were able to negotiate a lower committed tier with the platform vendor and avoid the higher renewal pricing we had been facing, an estimated $200K or more a year in avoided licensing cost. Figures are rounded estimates.

[Garry: optionally add roughly how the reduction split between closing flows, lowering frequency and restructuring recipes, and how long the work took.]

## What this means for your environment

- **Start with need, not volume.** Sort flows by the gap between how often data moves and how often it is used. The biggest gaps are your best savings.
- **Keep logic out of the integration layer where you can.** Simple flows are cheaper to run, easier to review and easier to retire.
- **Treat "on demand" as an option.** Continuous push is a default, not a requirement.
- **Assign an owner to every flow.** Without one, nobody closes a flow when the process behind it changes.
