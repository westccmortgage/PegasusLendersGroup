# Pegasus Lenders Group — Group Administration Structure

**Status:** Working direction confirmed by the owner on 2026-12-04.  
**Purpose:** Keep the existing Pegasus Capital Network admin in place, make it reachable from the Pegasus Lenders Group corporate website, and map the administration needs of the other group websites without moving or duplicating the current PCN console.

## Confirmed structure

- **Pegasus Lenders Group LLC** is the corporate entity and corporate-facing website for the group.
- **Pegasus Capital Network (PCN)** remains the principal capital network and retains its existing admin application and its current network functions.
- The PLG corporate website can provide an **Admin / Team sign-in** link that takes an authorized user to the existing PCN admin location. The destination must be verified against the live admin route before adding the link.
- Each other website may have its own administrative tools. First map those tools and their current sign-in paths; then add clear links or purpose-built modules where they belong.
- The goal is convenient access from the corporate site, not a second copy of the PCN admin or an immediate migration of existing systems.

## What this means in practice

The corporate website can serve as the group’s front door and navigation point. It does not need to contain copies of every admin feature. Selecting a link opens the existing product’s admin location, where that product’s existing sign-in and permissions continue to apply.

Do not present a link as a unified access system until authentication and permissions are deliberately designed. Do not put private records, credentials, or privileged controls on the public PLG pages.

## Work sequence

1. **Preserve PCN admin.** Confirm its live route, login flow, and currently available functions. Leave its existing data, permissions, and application in place.
2. **Finish the PLG corporate front.** Complete the corporate identity, page structure, and design in the separate active website workstream.
3. **Add the doorway.** Add a discreet admin/team link on PLG that points to the verified PCN admin route. Keep the destination on PCN unless the owner later chooses a new route.
4. **Map the other sites.** For each lending or group website, record its admin URL, hosting, authentication, functions, and responsible entity. Add links or build only the missing site-specific tools.
5. **Plan home-server hosting.** Inventory the current hosting, DNS, TLS, backups, secrets, monitoring, and recovery needs for PCN, PLG, and the other sites. Design a staged migration plan with a rollback path. The owner’s goal is to host the group’s sites and admin systems on the home server; no move or DNS change has been made.
6. **Unify only where useful.** After the inventory, consider whether shared navigation, identity, or cross-site controls would save work. Keep the existing PCN admin functions intact and introduce shared capabilities incrementally.

## Guardrails

- Do not port or copy PCN’s existing admin into the PLG website.
- Do not replace PCN’s admin, its database, or its authentication as part of the corporate website work.
- Do not change production domains, DNS, hosting, access controls, or databases without a separate reviewed migration plan.
- Keep each product’s data and legal/operator responsibilities identifiable, even if the sites later share one physical server.
- The PLG website remains a clean corporate presentation. Its job is to explain the company and give authorized team members a clear route to the relevant administration area.

## Current code work

The prior PR draft contained an unneeded standalone admin preview. That prototype has been removed in line with the owner’s clarified direction. This PR now documents the confirmed structure only; it does not change site code or production systems.
