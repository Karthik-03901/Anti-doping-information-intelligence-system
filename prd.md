# ADIIS — Product Requirements Document

**Anti-Doping Information & Intelligence System**

*Problem Statement: “Effective Use of Technology for Dissemination of Anti-Doping Information”*

Version 1.0 \| July 2026

Prepared by: Karthik \| Confidential — Internal Use

## 1. Document Control

|                  |                      |                                       |
|------------------|----------------------|---------------------------------------|
| **Field**        | **Detail**           | **Notes**                             |
| Document Title   | PRD — ADIIS Platform | Anti-Doping Information Dissemination |
| Version          | 1.0                  | Initial industrial-grade draft        |
| Author           | Karthik              | Project lead / developer              |
| Status           | Draft for review     | Pending stakeholder sign-off          |
| Tech Stack Owner | Karthik              | Full-stack + DevOps                   |

## 2. Problem Statement Analysis

The title “Effective Use of Technology for Dissemination of Anti-Doping Information” is a classic Smart-India-Hackathon-style statement issued on behalf of a national sports/anti-doping authority (in India’s context, NADA — National Anti-Doping Agency, operating under WADA’s global code). Breaking the title down word-by-word gives the true requirement:

|                               |                                                                                                                                                                                                                |
|-------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Phrase**                    | **Implied Requirement**                                                                                                                                                                                        |
| “Effective Use of Technology” | The solution must be digital-first: web platform, automation, notifications, search — not a static PDF repository.                                                                                             |
| “Dissemination”               | The core job is one-to-many communication: pushing accurate, timely, easy-to-understand information to a wide and varied audience.                                                                             |
| “Anti-Doping Information”     | Content scope = prohibited substances/methods, TUE (Therapeutic Use Exemption) rules, testing procedures, whereabouts obligations, athlete rights & responsibilities, and updates to the WADA Prohibited List. |
| (Implicit) Audience           | Athletes, coaches, support personnel, and the general public — many with limited English proficiency and variable digital literacy.                                                                            |

Read together, the statement asks for a centralized, authoritative, multi-language digital platform that keeps every stakeholder correctly and currently informed about anti-doping rules — reducing inadvertent violations caused by ignorance rather than intent. This PRD names the resulting system

**ADIIS — Anti-Doping Information & Intelligence System.**

## 3. Vision & Motto

**Motto**

***“Informed Athletes. Clean Sport.”***

**Vision Statement**

To be the single trusted source of anti-doping knowledge for every Indian athlete and support person — delivered in their language, updated the moment rules change, and easy enough to use without technical or legal expertise.

## 4. Objectives

- Centralize WADA/NADA anti-doping content (Prohibited List, TUE rules, testing procedures) into one structured, searchable platform.

- Reduce inadvertent Anti-Doping Rule Violations (ADRVs) caused by lack of awareness, especially around medicines and supplements.

- Provide a real-time substance/medicine checker so athletes can verify a product before use.

- Digitize and track the TUE application and approval workflow end-to-end.

- Give athletes, coaches, and support staff a direct query channel to certified anti-doping education officers.

- Deliver content and notifications in multiple Indian languages, not just English.

- Equip NADA administrators with a content-management and analytics console to publish updates and measure reach.

- Build an auditable, secure system that respects the sensitivity of medical and TUE data.

## 5. Scope

### 5.1 In Scope (Phase 1–3)

- Public information portal: Prohibited List browser, news/alerts, education library.

- Authenticated athlete/coach/support-staff portal: substance checker, TUE tracker, query system, quizzes.

- Admin/back-office panel: content publishing, TUE workflow review, query assignment, analytics, notifications.

- OAuth-based authentication and role-based access control.

- Multi-language UI and content (English + regional languages).

### 5.2 Out of Scope (Future Phases)

- Native mobile apps (a responsive web app covers Phase 1–3; app wrapper is a later phase).

- Automated whereabouts/ADAMS integration with WADA’s systems (assumed manual/CSV sync initially).

- In-app doping-control sample scheduling (remains with NADA’s existing testing systems).

## 6. Target Users & Stakeholders

|                               |                                                                                                           |
|-------------------------------|-----------------------------------------------------------------------------------------------------------|
| **Role**                      | **Needs**                                                                                                 |
| Athlete                       | Check medicines, understand rules, apply for TUE, ask questions, complete awareness training.             |
| Coach / Support Personnel     | Guide athletes correctly, stay updated on rule changes, view team-level compliance status.                |
| Anti-Doping Education Officer | Answer athlete queries, review TUE applications, publish FAQs.                                            |
| NADA Administrator            | Publish official updates, manage users and content, view engagement analytics, export compliance reports. |
| General Public / Students     | Learn about clean sport, access open educational content.                                                 |

## 7. Core Features (Athlete / Public-Facing)

### 7.1 Information & Awareness

- Home dashboard with latest anti-doping news, rule-change alerts, and deadlines.

- Searchable, filterable WADA Prohibited List browser (categories S0–S9, M1–M3, P1–P2) with plain-language explanations.

- Substance / medicine checker — search a brand or generic name to see prohibited status, category, and route of administration caveats.

- Educational resource library: articles, infographics, and videos, tagged by topic and language.

### 7.2 Athlete Self-Service

- TUE application submission and status tracker (Draft → Submitted → Under Review → Approved/Rejected).

- Query / “Ask an Expert” ticketing system with response-time visibility.

- Awareness quiz & certification module, tied to a completion record.

- Personal notification center (in-app, email) for list updates and TUE deadlines.

### 7.3 Platform-Wide

- OAuth login (Google and other providers) via Supabase Auth, with role selection at signup.

- Multi-language toggle (English, Tamil, Hindi, extensible to more).

- Fully responsive, accessible UI built with Tailwind CSS (WCAG 2.1 AA target).

## 8. Admin Panel Features

|                          |                                                                                                           |
|--------------------------|-----------------------------------------------------------------------------------------------------------|
| **Module**               | **Capabilities**                                                                                          |
| Analytics Dashboard      | Active users, most-searched substances, query volume & SLA, quiz completion rate, TUE turnaround time.    |
| Content Management (CMS) | Publish/update Prohibited List versions, upload educational resources, manage FAQs and translations.      |
| User Management          | Verify athlete/coach/staff accounts, assign roles, deactivate/suspend users.                              |
| Query Management         | Route queries to education officers, track SLA, log resolutions, escalate unresolved tickets.             |
| TUE Workflow             | Review submitted applications, request additional documents, approve/reject with audit trail.             |
| Notification Broadcast   | Compose and send push/email alerts for list changes, deadlines, or campaigns, segmented by role/language. |
| Audit & Compliance Log   | Immutable log of every content change, TUE decision, and admin action for regulatory traceability.        |
| Reporting                | Export PDF/Excel summaries for NADA leadership and compliance reviews.                                    |

## 9. Technology Stack & Architecture Mapping

The stack you specified maps cleanly onto a layered architecture, with each technology doing the job it is strongest at:

|                     |                                                                                                                                                                                                              |
|---------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Layer**           | **Technology & Role**                                                                                                                                                                                        |
| Frontend            | HTML5 + Tailwind CSS. Server-rendered / templated views with vanilla JS for interactivity (substance search, filters, TUE form wizard, quiz UI).                                                             |
| Core Language / BFF | JavaScript (Node.js + Express) acting as a Backend-for-Frontend: aggregates API calls, handles session glue with Supabase, runs scheduled jobs (Prohibited List sync, notification dispatch, reminder cron). |
| Business Logic API  | Spring Boot (Java) hosts the core REST services: TUE workflow engine, query/ticketing engine, RBAC enforcement, validation rules, reporting endpoints.                                                       |
| Database & Auth     | Supabase (PostgreSQL) as system of record, with Supabase Auth providing OAuth login and issuing JWTs; Row-Level Security (RLS) restricts data by role. Supabase Storage holds educational media files.       |
| Integration         | A Node.js sync service ingests the WADA/NADA Prohibited List source and writes structured records into Supabase; Spring Boot consumes these for search, validation, and the checker tool.                    |
| Deployment          | Docker containers behind Nginx, with GitHub Actions CI/CD — consistent with the AWS-based staging/production setup already used on the Asirvo project.                                                       |

### 9.1 Request Flow (Typical)

- Browser (HTML/Tailwind/JS) → Node.js BFF → Spring Boot API → Supabase (Postgres/Auth/Storage) → response bubbles back up.

- Login: Browser → Supabase Auth (OAuth provider) → JWT issued → JWT forwarded on every subsequent API call → Spring Boot validates JWT & role before executing business logic.

- Scheduled sync: Node.js cron → fetches/parses official Prohibited List → writes to Supabase → triggers notification broadcast for any subscribed users.

## 10. Core Data Model (Supabase / PostgreSQL)

|                                  |                                                                                                |
|----------------------------------|------------------------------------------------------------------------------------------------|
| **Table**                        | **Purpose**                                                                                    |
| users / profiles                 | Account identity (from Supabase Auth) plus role, language preference, and verification status. |
| roles                            | ATHLETE, COACH, SUPPORT_STAFF, EDU_OFFICER, ADMIN, SUPER_ADMIN.                                |
| prohibited_substances            | Substance/medicine name, category (S0–S9/M/P), status, notes, source version reference.        |
| prohibited_list_versions         | Versioned snapshots of the official list for auditability and rollback.                        |
| tue_applications / tue_documents | TUE submissions, supporting documents, and their review status/history.                        |
| queries / query_responses        | Athlete-raised tickets and officer responses, with SLA timestamps.                             |
| educational_resources            | Articles, videos, infographics tagged by topic and language.                                   |
| quizzes / quiz_attempts          | Awareness assessments and per-user completion records.                                         |
| notifications                    | Broadcast and personal notification log (channel, status, target audience).                    |
| audit_logs                       | Immutable record of admin/content/TUE actions for compliance.                                  |

## 11. Authentication & Authorization

- Login/signup via Supabase Auth using OAuth providers (Google, and optionally institutional SSO).

- On first login, the user selects/gets assigned a role; ADMIN-created accounts are used for NADA staff.

- Supabase issues a JWT; the Node.js BFF forwards it to Spring Boot, which validates the token and enforces role-based access on every endpoint.

- Row-Level Security in Supabase ensures a user can only read/write rows scoped to their own account or role (e.g., an athlete cannot see another athlete’s TUE documents).

## 12. Non-Functional Requirements

|                      |                                                                                                                        |
|----------------------|------------------------------------------------------------------------------------------------------------------------|
| **Category**         | **Requirement**                                                                                                        |
| Security             | TLS everywhere; encryption at rest for TUE/medical documents; RLS + RBAC; audit logging of all sensitive actions.      |
| Privacy / Compliance | Align with India’s DPDP Act for handling personal and medical data; explicit consent capture for TUE document uploads. |
| Performance          | Substance search results in under 1 second; page loads under 2 seconds on 3G-equivalent connections.                   |
| Accessibility        | WCAG 2.1 AA target; full multi-language support, not just translated labels but translated content.                    |
| Availability         | Target 99.5% uptime; automated health checks (building on the existing /api/health pattern).                           |
| Scalability          | Stateless Node.js/Spring Boot services behind Nginx, horizontally scalable on the existing AWS EC2/Docker setup.       |
| Auditability         | Every TUE decision and content publish action is immutably logged with actor, timestamp, and reason.                   |

## 13. Delivery Roadmap

|                  |                    |                                                                                                 |
|------------------|--------------------|-------------------------------------------------------------------------------------------------|
| **Phase**        | **Focus**          | **Key Deliverables**                                                                            |
| Phase 1 — MVP    | Information + Auth | Prohibited List browser, substance checker, OAuth login, responsive UI, basic admin CMS.        |
| Phase 2          | Workflows          | TUE application & review workflow, query/ticketing system, role-based dashboards.               |
| Phase 3          | Engagement         | Multi-language rollout, quiz/certification module, notification broadcast, analytics dashboard. |
| Phase 4 — Future | Scale & Extend     | Native mobile wrapper, automated whereabouts integration, AI-assisted query triage.             |

## 14. Success Metrics (KPIs)

- Monthly Active Users (athletes, coaches, staff) and repeat usage rate.

- Average TUE review turnaround time (target: under official SLA).

- Query resolution time and backlog size.

- Quiz/certification completion rate among registered athletes.

- Time-to-propagation of Prohibited List updates to end users.

- Substance-checker search volume, as a proxy for real awareness engagement.

## 15. Risks & Mitigation

|                                                  |                                                                                                                                                                 |
|--------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Risk**                                         | **Mitigation**                                                                                                                                                  |
| Inaccurate or stale Prohibited List data         | Versioned sync pipeline with mandatory admin review before a new version goes live; visible “last updated” timestamp.                                           |
| Low adoption among grassroots athletes           | Tie quiz/certification completion to eligibility documentation; regional-language content; coach-driven onboarding.                                             |
| Translation lag for new content                  | Admin workflow flags untranslated content and blocks publish until reviewed, or publishes with a clear “pending translation” banner.                            |
| Sensitive medical data exposure                  | Field-level encryption for TUE documents, strict RLS policies, and full audit trail on every access.                                                            |
| Mixed backend complexity (Node.js + Spring Boot) | Clear separation of concerns: Node.js strictly as BFF/orchestration, Spring Boot as the single source of business logic, documented API contracts between them. |

## 16. Appendix — Glossary

|          |                                                                                                                    |
|----------|--------------------------------------------------------------------------------------------------------------------|
| **Term** | **Meaning**                                                                                                        |
| WADA     | World Anti-Doping Agency — sets the global anti-doping code and Prohibited List.                                   |
| NADA     | National Anti-Doping Agency (India) — implements WADA’s code nationally.                                           |
| TUE      | Therapeutic Use Exemption — permission to use an otherwise-prohibited substance for a documented medical reason.   |
| ADRV     | Anti-Doping Rule Violation.                                                                                        |
| RTP      | Registered Testing Pool — athletes subject to whereabouts and testing requirements.                                |
| ADAMS    | WADA’s Anti-Doping Administration & Management System (external system, integration out of scope for Phase 1–3).   |
| RLS      | Row-Level Security — Postgres/Supabase feature restricting row access by policy.                                   |
| BFF      | Backend-for-Frontend — a thin service layer tailored to a specific client (here, Node.js in front of Spring Boot). |