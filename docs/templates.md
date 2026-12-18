# Templates

A template is a fixed set of blocks that a page must contain, checked in `src/lib/templates.ts`. Pages are typed data in `src/content/pages/<slug>.ts` rendered by `PageRenderer`. Project pages use their own data (`src/content/projects.ts`). Directory records come from `src/content/data` through `src/services`.

## ai-agent

AI career agent, hub and pricing pages (tools grid, plans, billing switch, category picker)

Used by (10): `ai-agents`, `ai-career-planning`, `ai-complete`, `ai-freelancer`, `ai-interview`, `ai-linkedin`, `ai-portfolio`, `ai-pricing`, `ai-resume`, `ai-work`

## career-service

Single career service with booking form

Used by (7): `career-coaching`, `career-consultation`, `career-review`, `career-writing`, `cv-writing`, `interview-services`, `linkedin-ghostwriting`

## company

Company, FAQ and case-study pages

Used by (10): `about`, `careers`, `case-studies`, `contact`, `join-as-talent`, `mission`, `training`, `verification`, `what-is-cavaliers-os`, `why-join`

## directory

Searchable, filterable list with a detail dialog

Used by (3): `browse-talent`, `internships`, `pro-top`

## employer-solution

Employer product, pricing or service page

Used by (21): `attract`, `attract-jobs`, `bpo`, `cavaliers-ai`, `embedded-teams`, `eor`, `faq`, `for-agencies`, `for-startups`, `hire`, `hire-marketplace`, `how-it-works`, `job-promotion`, `job-search-os`, `outsourcing`, `post-job`, `pricing`, `qualified-applicants`, `roles`, `talent-pipeline`, `talent-search`

## hr-feature

HR product feature page (only the two lighter pages so far)

Used by (2): `hr-engagement`, `hr-recruitment`

## legal

Legal text with a sticky contents list

Used by (2): `privacy`, `terms`

## professional-pool

Professionals available in one area

Used by (5): `pro-ai`, `pro-data`, `pro-engineering`, `pro-other`, `pro-product`

## project-detail

One industry project (tabs, plan, instructor, membership panel)

Used by (12): `ai-customer-support-agent`, `cicd-cloud-deployment`, `cloud-recommendation-system`, `computer-vision-inspection`, `customer-churn-analytics`, `enterprise-document-intelligence`, `fintech-data-pipeline`, `job-board-platform`, `multi-agent-business-automation`, `predictive-analytics-platform`, `retail-sales-bi-dashboard`, `security-log-monitoring`

## role-family

Roles we source for in one area

Used by (5): `roles-ai`, `roles-data`, `roles-engineering`, `roles-product`, `roles-sales`

## talent-category

Recruitment landing page for one talent area

Used by (4): `specialist-ai`, `specialist-data`, `specialist-engineering`, `specialist-product`

## marketing-landing

Hiring or freelancing landing page with its own layout, stored as element trees (`layout` blocks), and sometimes a live board

Used by (5): `for-companies`, `for-freelancers`, `freelance-jobs`, `jobs-for-companies`, `marketplace`

## Own pages

`/jobs` (job board with filters and a preview pane), `/companies` (company explorer), `/find-talent` (browse and match freelancers), each with its own route under `src/app/(marketing)`.

`/login` (log in and sign up card, own layout in `src/app/(auth)`), `/get-started` (three-step registration).
