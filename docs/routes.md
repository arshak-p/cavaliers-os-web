# Routes

Every file in `reference/` maps to one route. Old `.html` URLs redirect permanently (see `next.config.ts`). `project-*` pages are one dynamic route, `/projects/[slug]`.

The dashboards used `app-employer.html#jobs` style hash tabs. These are nested routes (`/app/employer/jobs`); a hash cannot be redirected on the server, so a small client redirect will handle old hash links.

| Reference file                                | Route                                        | Template                 | Status                                                                          |
| --------------------------------------------- | -------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------- |
| about.html                                    | `/about`                                     | company                  | Built                                                                           |
| ai-agents.html                                | `/ai-agents`                                 | ai-agent                 | Built                                                                           |
| ai-career-planning.html                       | `/ai-career-planning`                        | ai-agent                 | Built                                                                           |
| ai-complete.html                              | `/ai-complete`                               | ai-agent                 | Built                                                                           |
| ai-freelancer.html                            | `/ai-freelancer`                             | ai-agent                 | Built                                                                           |
| ai-interview.html                             | `/ai-interview`                              | ai-agent                 | Built                                                                           |
| ai-linkedin.html                              | `/ai-linkedin`                               | ai-agent                 | Built                                                                           |
| ai-portfolio.html                             | `/ai-portfolio`                              | ai-agent                 | Built                                                                           |
| ai-pricing.html                               | `/ai-pricing`                                | ai-agent                 | Built                                                                           |
| ai-resume.html                                | `/ai-resume`                                 | ai-agent                 | Built                                                                           |
| ai-work.html                                  | `/ai-work`                                   | ai-agent                 | Built                                                                           |
| app-employer.html                             | `/app/employer` (+ 8 nested views)           | dashboard                | Built                                                                           |
| app-freelancer.html                           | `/app/freelancer` (+ 9 nested views)         | dashboard                | Built                                                                           |
| attract.html                                  | `/attract`                                   | employer-solution        | Built                                                                           |
| attract-jobs.html                             | `/attract-jobs`                              | employer-solution        | Built                                                                           |
| bpo.html                                      | `/bpo`                                       | employer-solution        | Built                                                                           |
| browse-talent.html                            | `/browse-talent`                             | directory                | Built                                                                           |
| career-coaching.html                          | `/career-coaching`                           | career-service           | Built                                                                           |
| career-consultation.html                      | `/career-consultation`                       | career-service           | Built                                                                           |
| career-review.html                            | `/career-review`                             | career-service           | Built                                                                           |
| career-writing.html                           | `/career-writing`                            | career-service           | Built                                                                           |
| careers.html                                  | `/careers`                                   | company                  | Built                                                                           |
| case-studies.html                             | `/case-studies`                              | company                  | Built                                                                           |
| cavaliers-ai.html                             | `/cavaliers-ai`                              | employer-solution        | Built                                                                           |
| companies.html                                | `/companies`                                 | job and freelance boards | Built (own route, `CompanyExplorer`)                                            |
| contact.html                                  | `/contact`                                   | company                  | Built                                                                           |
| cv-writing.html                               | `/cv-writing`                                | career-service           | Built                                                                           |
| embedded-teams.html                           | `/embedded-teams`                            | employer-solution        | Built                                                                           |
| eor.html                                      | `/eor`                                       | employer-solution        | Built                                                                           |
| faq.html                                      | `/faq`                                       | employer-solution        | Built                                                                           |
| find-talent.html                              | `/find-talent`                               | job and freelance boards | Built (own route, `TalentFinder`)                                               |
| for-agencies.html                             | `/for-agencies`                              | employer-solution        | Built                                                                           |
| for-companies.html                            | `/for-companies`                             | job and freelance boards | Built (marketing-landing template)                                              |
| for-freelancers.html                          | `/for-freelancers`                           | job and freelance boards | Built (marketing-landing template)                                              |
| for-startups.html                             | `/for-startups`                              | employer-solution        | Built                                                                           |
| freelance-jobs.html                           | `/freelance-jobs`                            | job and freelance boards | Built (marketing-landing template)                                              |
| freelancer.html                               | `/freelancers/[id]`                          | public profile           | Built (30 static profiles)                                                      |
| get-started.html                              | `/get-started`                               | registration             | Built                                                                           |
| hire.html                                     | `/hire`                                      | employer-solution        | Built                                                                           |
| hire-marketplace.html                         | `/hire-marketplace`                          | employer-solution        | Built                                                                           |
| how-it-works.html                             | `/how-it-works`                              | employer-solution        | Built                                                                           |
| hr.html                                       | `/hr`                                        | hr-feature               | Built                                                                           |
| hr-about.html                                 | `/hr-about`                                  | hr-feature               | Built                                                                           |
| hr-compliance.html                            | `/hr-compliance`                             | hr-feature               | Built                                                                           |
| hr-employee.html                              | `/hr-employee`                               | hr-feature               | Built                                                                           |
| hr-engagement.html                            | `/hr-engagement`                             | hr-feature               | Built                                                                           |
| hr-onboarding.html                            | `/hr-onboarding`                             | hr-feature               | Built                                                                           |
| hr-payroll.html                               | `/hr-payroll`                                | hr-feature               | Built                                                                           |
| hr-performance.html                           | `/hr-performance`                            | hr-feature               | Built                                                                           |
| hr-pricing.html                               | `/hr-pricing`                                | hr-feature               | Built                                                                           |
| hr-projects.html                              | `/hr-projects`                               | hr-feature               | Built                                                                           |
| hr-recruitment.html                           | `/hr-recruitment`                            | hr-feature               | Built                                                                           |
| hr-self-service.html                          | `/hr-self-service`                           | hr-feature               | Built                                                                           |
| hr-time.html                                  | `/hr-time`                                   | hr-feature               | Built                                                                           |
| index.html                                    | `/`                                          | Home                     | Built (Phase 3)                                                                 |
| internships.html                              | `/internships`                               | directory                | Built                                                                           |
| interview-services.html                       | `/interview-services`                        | career-service           | Built                                                                           |
| job-promotion.html                            | `/job-promotion`                             | employer-solution        | Built                                                                           |
| job-search-os.html                            | `/job-search-os`                             | employer-solution        | Built                                                                           |
| jobs.html                                     | `/jobs`                                      | job and freelance boards | Built (own route, `JobBoard`)                                                   |
| jobs-for-companies.html                       | `/jobs-for-companies`                        | job and freelance boards | Built (marketing-landing template)                                              |
| join-as-talent.html                           | `/join-as-talent`                            | company                  | Built                                                                           |
| linkedin-ghostwriting.html                    | `/linkedin-ghostwriting`                     | career-service           | Built                                                                           |
| login.html                                    | `/login`                                     | auth                     | Built                                                                           |
| marketplace.html                              | `/marketplace`                               | job and freelance boards | Built (marketing-landing template)                                              |
| mission.html                                  | `/mission`                                   | company                  | Built                                                                           |
| outsourcing.html                              | `/outsourcing`                               | employer-solution        | Built                                                                           |
| post-job.html                                 | `/post-job`                                  | employer-solution        | Built                                                                           |
| pricing.html                                  | `/pricing`                                   | employer-solution        | Built                                                                           |
| privacy.html                                  | `/privacy`                                   | legal                    | Built                                                                           |
| pro-ai.html                                   | `/pro-ai`                                    | professional-pool        | Built                                                                           |
| pro-data.html                                 | `/pro-data`                                  | professional-pool        | Built                                                                           |
| pro-engineering.html                          | `/pro-engineering`                           | professional-pool        | Built                                                                           |
| pro-other.html                                | `/pro-other`                                 | professional-pool        | Built                                                                           |
| pro-product.html                              | `/pro-product`                               | professional-pool        | Built                                                                           |
| pro-top.html                                  | `/pro-top`                                   | directory                | Built                                                                           |
| project-ai-customer-support-agent.html        | `/projects/ai-customer-support-agent`        | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-cicd-cloud-deployment.html            | `/projects/cicd-cloud-deployment`            | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-cloud-recommendation-system.html      | `/projects/cloud-recommendation-system`      | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-computer-vision-inspection.html       | `/projects/computer-vision-inspection`       | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-customer-churn-analytics.html         | `/projects/customer-churn-analytics`         | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-enterprise-document-intelligence.html | `/projects/enterprise-document-intelligence` | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-fintech-data-pipeline.html            | `/projects/fintech-data-pipeline`            | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-job-board-platform.html               | `/projects/job-board-platform`               | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-multi-agent-business-automation.html  | `/projects/multi-agent-business-automation`  | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-predictive-analytics-platform.html    | `/projects/predictive-analytics-platform`    | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-retail-sales-bi-dashboard.html        | `/projects/retail-sales-bi-dashboard`        | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| project-security-log-monitoring.html          | `/projects/security-log-monitoring`          | project-detail           | Built (dynamic route, redirect from old slug)                                   |
| projects.html                                 | `/projects`                                  | project-catalogue        | Partly built (catalogue grid only; filters, plans and the other sections later) |
| qualified-applicants.html                     | `/qualified-applicants`                      | employer-solution        | Built                                                                           |
| roles.html                                    | `/roles`                                     | employer-solution        | Built                                                                           |
| roles-ai.html                                 | `/roles-ai`                                  | role-family              | Built                                                                           |
| roles-data.html                               | `/roles-data`                                | role-family              | Built                                                                           |
| roles-engineering.html                        | `/roles-engineering`                         | role-family              | Built                                                                           |
| roles-product.html                            | `/roles-product`                             | role-family              | Built                                                                           |
| roles-sales.html                              | `/roles-sales`                               | role-family              | Built                                                                           |
| specialist-ai.html                            | `/specialist-ai`                             | talent-category          | Built                                                                           |
| specialist-data.html                          | `/specialist-data`                           | talent-category          | Built                                                                           |
| specialist-engineering.html                   | `/specialist-engineering`                    | talent-category          | Built                                                                           |
| specialist-product.html                       | `/specialist-product`                        | talent-category          | Built                                                                           |
| talent-pipeline.html                          | `/talent-pipeline`                           | employer-solution        | Built                                                                           |
| talent-search.html                            | `/talent-search`                             | employer-solution        | Built                                                                           |
| terms.html                                    | `/terms`                                     | legal                    | Built                                                                           |
| training.html                                 | `/training`                                  | company                  | Built                                                                           |
| verification.html                             | `/verification`                              | company                  | Built                                                                           |
| what-is-cavaliers-os.html                     | `/what-is-cavaliers-os`                      | company                  | Built                                                                           |
| why-join.html                                 | `/why-join`                                  | company                  | Built                                                                           |
