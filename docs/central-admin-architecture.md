# Pegasus Lenders Group — Group Administration Structure

**Status:** Working direction confirmed by the owner on 2026-12-04.  
**Purpose:** Keep the existing Pegasus Capital Network admin in place, make it reachable from the Pegasus Lenders Group corporate website, and map the administration needs of the other group websites without moving or duplicating the current PCN console.

## Confirmed structure

- **Pegasus Lenders Group LLC** is the corporate entity and corporate-facing website for the group.
- **Pegasus Capital Network (PCN)** is the principal capital network. Its website and existing admin already run on the owner's home server, and its current admin functions stay in place.
- The PLG corporate website can provide an **Admin / Team sign-in** link that takes an authorized user to the existing PCN admin location. The destination must be verified against the live admin route before adding the link.
- Other group websites may have their own administrative tools. First map their current sign-in paths and functions; then add clear links or build only the missing site-specific tools.
- The goal is convenient access from the corporate site, not a second copy of the PCN admin.

## What this means in practice

The corporate website can serve as the group’s front door and navigation point. Selecting an admin link opens the existing product’s admin location, where that product’s sign-in and permissions continue to apply. The public PLG pages should not expose private records or privileged controls.

The owner’s infrastructure direction is to use the existing home-server environment for the group’s websites and administrative systems. PCN is already there. The next infrastructure task is to inspect how the server currently hosts PCN and determine how PLG and other sites can join that setup. Do not treat PCN as awaiting migration.

## Work sequence

1. **Preserve PCN admin.** Confirm its live route, login flow, functions, and current home-server deployment. Leave its application, data, and permissions in place.
2. **Finish the PLG corporate front.** Complete the corporate identity, page structure, and design in the separate active website workstream.
3. **Add the doorway.** Add a discreet admin/team link on PLG that points to the verified PCN admin route.
4. **Map the other sites.** For each lending or group website, record its admin URL, hosting, authentication, functions, and responsible entity. Add links or build only missing site-specific tools.
5. **Extend the home-server setup.** Inspect its current routing, deployment process, TLS, backups, secrets, monitoring, and recovery. Then prepare a site-by-site plan for adding the corporate website and other sites to the existing setup. Keep rollback available and avoid disrupting PCN.
6. **Unify only where useful.** After the inventory, consider whether shared navigation, identity, or cross-site controls would save work. Keep the existing PCN admin functions intact and introduce shared capabilities incrementally.

## Guardrails

- Do not port or copy PCN’s existing admin into the PLG website.
- Do not replace PCN’s admin, its database, or its authentication as part of the corporate website work.
- Do not change production domains, DNS, hosting, access controls, or databases without a reviewed implementation plan.
- Keep each product’s data and legal/operator responsibilities identifiable, even if the sites share one physical server.
- Keep the PLG website a clean corporate presentation. Its job is to explain the company and give authorized team members a clear route to the relevant administration area.

## Current code work

The initial standalone PLG admin preview was removed after the owner clarified the direction. This PR documents the confirmed structure only; it does not change site code or production systems.
