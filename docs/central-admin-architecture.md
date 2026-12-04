# Pegasus Lenders Group — Central Administration Architecture

**Status:** Architecture proposal, on branch `codex/central-admin-architecture`  
**Purpose:** Establish Pegasus Lenders Group (PLG) as the corporate administration center for the Pegasus group while keeping each operating site and its data boundaries explicit.

## Direction

- **Pegasus Lenders Group LLC** is the corporate and administrative center.
- **Pegasus Capital Network (PCN)** is the group’s principal capital network and a major operating product within the group.
- Other websites and business lines remain distinct products. PLG administration provides governed access and oversight; it does not imply that PLG is the legal operator, lender, broker, issuer, or data controller for every product.
- The admin application should live at a dedicated PLG-controlled address, proposed: `admin.pegasuslendersgroup.com`. Keep it separate from the public marketing pages and deploy it as its own protected application.

## Admin information architecture

Initial navigation:

1. **Overview** — operational status and counts from connected systems, with source and last-updated time.
2. **Sites & Products** — product directory, URL, technical owner, legal operator, data location, and connection status.
3. **People & Access** — named users, group role, product scope, status, and last access.
4. **Capital Network** — PCN records and workflows, exposed only through an explicit PCN integration.
5. **Lending & Project Operations** — product-specific records shown only where access and operator responsibilities are documented.
6. **Content & Opportunities** — content workflow and opportunity status, without an investment checkout flow.
7. **Compliance & Records** — policies, approvals, disclosures, and evidence with version history.
8. **Audit Log** — actor, action, product, record reference, time, and result.
9. **Settings & Integrations** — product connections and service health; secrets remain server-side.

Disconnected products must be shown as **Not connected**. Do not populate cards with sample business records or present placeholder metrics as live information.

## Access model

Authorization is scoped by both **group role** and **product**. Being an administrator of one product does not automatically grant access to every other product.

| Role | Group-wide visibility | Product access | Administrative actions |
|---|---|---|---|
| Group Owner | All connected product status and access assignments | Granted per product | Manage group roles and integrations; review audit history |
| Group Administrator | Operational overview and assigned products | Explicitly granted | Manage users and routine settings within scope |
| Product Administrator | Only assigned product | One or more assigned products | Manage that product’s users and approved workflows |
| Operations | Assigned operational queues | Explicitly granted | Work assigned records; no role or integration changes |
| Compliance Reviewer | Assigned records and evidence | Read-only by default | Record review outcome where a product explicitly supports it |
| Read-only | Assigned product records | Explicitly granted | View only |

Every grant should identify the user, role, product scope, granting actor, timestamp, and review/expiration date. Require MFA for privileged users; log privileged actions and sensitive reads. Use server-side authorization for every protected operation. Never trust a hidden menu, client-side role flag, or browser-supplied product ID.

## Identity, data, and security boundaries

- Treat central identity and group roles as a control plane, not as a replacement for each product’s business database.
- Select the identity provider after confirming existing sign-in requirements, MFA support, recovery process, user lifecycle, and operating cost. Do not assume PCN’s existing Supabase Auth is already a safe group-wide identity service.
- Keep service-role keys and product credentials in server-side secrets. The browser receives only short-lived, scoped sessions.
- Each product integration must use a server-side adapter and pass authorization at both the admin API and the product’s own policy layer.
- Existing PCN Supabase RLS remains authoritative until a reviewed migration proves that group roles are mapped safely. A group role alone must not bypass current product-specific RLS.
- Preserve Private Note Capital’s separate server-guarded admin and identify its legal operator separately from PLG.
- Record the legal operator, data owner/controller, database/project, authentication method, and integration owner for every product before enabling its records in the central panel.

## Phased delivery

### Phase 0 — Confirm the inventory
Complete a product-by-product register of domains, repositories, hosting projects, databases, auth systems, legal operators, forms, and existing admin surfaces. Resolve known mismatches between Netlify project labels, served domains, and redirects before changing domains.

### Phase 1 — Protected shell
Create the separate admin application and navigation, sign-in boundary, product directory, and clear disconnected states. Do not connect business records or write operations in this phase. Verify that unauthenticated requests cannot read protected routes or APIs.

### Phase 2 — Identity and access control
Implement MFA, group roles, product-scoped grants, account lifecycle, audit events, and a privileged-access review. Threat-model account recovery and owner lockout before enabling production access.

### Phase 3 — PCN read-only integration
Connect the PCN admin in read-only mode through explicit server-side endpoints. Reconcile the current PCN authorization patterns first: some modules use `profiles.is_admin` directly while others use `is_admin_user()` or PCI-specific role helpers. Verify each module against its actual RLS policies.

### Phase 4 — Product integrations
Add products one at a time after identifying their legal operator, data boundary, authorization mechanism, and support owner. Test each adapter in a non-production environment before enabling it in the group panel.

### Phase 5 — Controlled write actions
Enable individual write actions only after their authorization, audit trail, recovery path, and product-owner responsibilities are documented. Destructive, financial, access-control, and external communications actions require explicit product-specific safeguards.

## Release and domain controls

- Develop on a feature branch and review via pull request and deploy preview.
- Do not publish, merge, alter production access settings, change DNS, create paid infrastructure, or modify production databases as part of this architecture proposal.
- Keep the existing public PLG website available while the admin application is built and validated separately.
- Resolve the existing PCN redirect that points `pegasuslendersgroup.com` toward PCN before any domain cutover.

## First implementation milestone

Deliver a protected, non-production admin shell with:

- PLG corporate header and product navigation;
- a product register with verified facts and explicit “Not connected” states;
- no business-record fixtures or fake counts;
- server-enforced sign-in and role checks;
- an audit event for privileged access;
- preview deployment only, with no production domain or database connection.

**Acceptance:** a signed-out visitor cannot retrieve admin content or API data; an authenticated user sees only products granted to them; no connected production product can be changed from this first milestone.
