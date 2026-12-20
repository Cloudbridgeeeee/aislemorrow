# AWS Activate answers: Tenderwise

- **Company name and website:** Tenderwise, https://www.tenderwise.site
- **One-sentence description:** Tenderwise reads tender documents and turns every mandatory requirement, deadline and compliance document into a page-referenced checklist for SMEs and contractors.
- **Customers:** Businesses: SMEs and contractors bidding for government and corporate contracts (electrical and mechanical installation, construction, IT, consulting, supplies, logistics), starting in Nigeria.
- **Product stage:** Launched initial product and iterating: the tender scanner is live on tenderwise.site; the AI bid workspace on AWS is being built.
- **Launch date:** Scanner: the day tenderwise.site goes live with this build (assumed 22 December 2026). Workspace: assumed Q1 2027.
- **How customers use it:** Web browser
- **AI/ML:** Used to improve the product: Claude on Amazon Bedrock and Amazon Textract in the workspace.
- **Funding:** None (bootstrapped)
- **Valuation:** None
- **Tech stack and AWS:** React, Vite, Tailwind CSS. AWS: Amazon S3, Amazon Textract, AWS Step Functions, AWS Lambda, Amazon Bedrock, Amazon DynamoDB, Amazon Cognito, Amazon API Gateway, Amazon Simple Email Service, Amazon CloudWatch.
- **Share of infrastructure on AWS:** 75 - 99% (website hosting may sit elsewhere)
- **Annual marketing spend:** < $250,000
- **Team:** 2 founders (Ojo Emmanuel, Ojo Bidemi), Nigeria
- **Goals, next 6-12 months:** Ship the AWS bid workspace (Textract + Bedrock), run it with contractors on live tenders, add scanned-PDF support and exports, convert first paying companies.

## Q1. Top 3 ways AWS can help you
**Answer:** Launching products faster | Building scalable architecture | Reducing burn rate

The workspace is being built; these are technical and cost items AWS can credibly help with.

## Q2. AWS services to learn more about (max 20)
**Answer:** Amazon Textract | Amazon Bedrock | Amazon S3 | AWS Lambda | AWS Step Functions | Amazon DynamoDB | Amazon Cognito | Amazon API Gateway | Amazon Simple Email Service | Amazon SQS | Amazon Cloudwatch | AWS Identity & Access | AWS Route 53 | AWS Certificate Manager | AWS CloudFormation | AWS Amplify | AWS CloudTrail | AWS Budgets | AWS Cost Explorer | Amazon VPC

Matches the planned document pipeline, auth, serverless processing and cost control. 20 selected.

## Q3. AWS tech topics to follow
**Answer:** AI & machine learning | Serverless | Security | AWS cost management

AI document reading, serverless architecture, customer tender data, and a bootstrapped budget.

## Q4. Type of customers you primarily serve
**Answer:** Public Sector / Government | Construction | Compliance | SaaS | Artificial Intelligence (AI) | Natural Language Processing

Customers bid on public and construction tenders; product is compliance SaaS that uses AI to read documents.

## Q5. Primary target customers
**Answer:** Businesses

The paying users are SMEs and contractors, not the government agencies issuing tenders.

## Q6. Current product stage
**Answer:** Launched initial product and iterating

True once this build is live on tenderwise.site (the scanner is a working product). If the site is not live when you submit, choose "Ideating/building initial product". **(check)**

## Q7. How customers interact with the product
**Answer:** Web browser

Web only. No mobile app or public API yet.

## Q8. Does your product use AI/ML?
**Answer:** Yes, we’re using AI/ML to improve our products

The product is bid-management software; AI powers its reading and classification rather than being sold as a model.

## Q9. What are you building? (30-250 characters)
**Answer:** Tenderwise is web software that helps Nigerian SMEs and contractors win tenders by turning tender PDFs into page-referenced checklists of requirements, deadlines and documents. Built with React on AWS Textract, Bedrock, Lambda and DynamoDB.

240 characters.

## Q10. Planned product launch date
**Answer:** December 22, 2026

Assumed: the day this build goes live. Change it to the real go-live date. **(check)**

## Q11. Most recent funding round
**Answer:** No Funding

Bootstrapped. Leave month and year blank. **(check)**

## Q12. Latest valuation
**Answer:** No Valuation

No priced round.

## Q13. Percentage of spend on AWS
**Answer:** 75 - 99%

All product infrastructure is planned on AWS; website hosting may sit elsewhere.

## Q14. Annual marketing spend
**Answer:** < $250,000

Bootstrapped startup.

## Assumed: check before submitting
- Q6 stage: "Launched initial product and iterating" only once tenderwise.site serves this build with the working scanner.
- Q10 launch date: set it to the real day the site goes live.
- Q11 funding: confirm there has been no grant, angel or family investment.
- Headquarters city: not supplied. Add it to LinkedIn and the site only once confirmed.
- Founder titles: shown as Founder and Co-founder. Confirm or change (for example CEO and COO).
- Bidemi’s background: the site says Bidemi knows how electrical and mechanical installation contractors prepare tenders. Confirm that is accurate.
- The 11:40 pm story is worded as a scenario. If you have a real won contract to tell, send the details and it can replace the composite.
- Contact form: set VITE_FORM_ENDPOINT (for example Formspree) so messages arrive without the visitor’s email app.
- Email mailboxes ojoo@ and Bidemi@tenderwise.site must exist and receive mail before you submit.

## AWS services as described on the site
- Amazon S3: Stores uploaded tender PDFs, addenda and generated exports, encrypted, one prefix per workspace.
- Amazon Textract: Reads scanned and typed tender pages, including tables and forms, and returns text with page and position.
- AWS Step Functions: Runs each tender through extract, split, analyse and assemble as one traceable workflow with retries.
- AWS Lambda: Splits pages into clauses, finds requirement language and dates, and builds the checklist and exports.
- Amazon Bedrock: Runs Claude to classify each clause as pass/fail, scored or optional and draft the response outline, citing the source page.
- Amazon DynamoDB: Holds workspaces, requirements, owners, statuses and the audit trail of every approval.
- Amazon Cognito: Signs in bid team members and keeps each company’s tenders in its own workspace.
- Amazon API Gateway: Serves the workspace API that the web app calls for uploads, checklists and assignments.
- Amazon Simple Email Service: Sends deadline reminders and assignment emails to document owners.
- Amazon CloudWatch: Tracks processing time per tender, failed pages and model cost so nothing stalls before a deadline.
