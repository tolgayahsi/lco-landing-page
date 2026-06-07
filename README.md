# Legendary Club Owner - Landing Page & QA Automation

This repository contains the deliverables for the Legendary Club Owner (LCO) case study.

## 1. Live Project
The fully responsive, mobile-first landing page is live at: 
👉 https://tolgayahsi.github.io/lco-landing-page/

## 2. QA Automation (Playwright)
To prove the interactive "Manager Profile Quiz" is fully functional and routes correctly, an automated End-to-End (E2E) test script is included (`managerQuiz.spec.js`).

**What it tests:** The script automates the user journey, clicking through the "José Mourinho" (The Special One) route and verifying the final DOM assertion to ensure the logic and UI transitions work perfectly.

**How to run it:**
1. `npm install -D @playwright/test`
2. `npx playwright test managerQuiz.spec.js`
