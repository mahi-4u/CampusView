# CampusView — RGUKT RK Valley Prototype v16

## Open in VS Code
1. Extract this folder.
2. Open the **CampusView_RKV_Prototype_v16** folder in VS Code.
3. Keep this structure:
   - index.html
   - css/style.css
   - js/app.js
4. Install the **Live Server** extension.
5. Right-click `index.html` → **Open with Live Server**.

## Main changes in v3
- Main page no longer highlights reporting.
- Explore Campus is the main visual focus.
- Administrative Contacts moved near the top and "Major" wording removed.
- No single main report section; only a normal administration contact route.
- Separate administrator login for every department, hostel, academic block and service.
- Department/hostel/academic sections have profiles, notices and no-login reporting where applicable.
- Hostels and academic blocks have NO bots.
- Library, Examination Cell and Scholarship Section have dedicated floating bots.
- Higher Education, Career/Placement, Dean of Academics, Hospital, SC/ST and Laptop Repair have no bots.
- Examination and Scholarship have no report box; their bots answer common questions.
- Main CampusView Assistant uses keyword/topic rules rather than exact question matching.
- Bots appear as small floating objects and expand into chat windows.
- Back navigation returns to the previous directory level instead of always returning Home.
- Buttons have active/pressed visual feedback.
- Maroon + royal cream visual theme with serif headings.
- Service addresses are shown directly under each service identity.

## Changes in v4
- Scholarship Section now covers scholarship and fee-related information.
- Administrative Contacts: Director, Administrative Officer (I/c), Dean of Academics, Controller of Examinations, with official names and contacts.
- Compact contact card at the bottom of the homepage.

## Changes in v5
- Official CampusView logo (assets/campusview-logo.png) in the header, hero, footer and browser tab.

## Changes in v6
- Consistent cream Explore Campus cards with hover effect.
- Polished bot windows: topic list, suggestion chips, typing animation, open/close animation.

## Changes in v7
- A submitted report now appears at once in that section's issue list (kept only until the page is refreshed).

## Changes in v10
- One consistent set of line icons (drawn for this project) on Explore Campus and section cards, and a robot face for the assistant.

## Changes in v15
- Top bar order: Home, Admin, Updates, Explore, with one item highlighted at a time.
- Three question cards (WHO, WHAT, WHERE) with shorter labels; section answer tags removed.

## Changes in v16
- All email sending removed. Reports are shown only on the website, and are kept until the page is refreshed.

## Demo credentials
Main:
- director / director123
- ao / ao123

Department:
- eceadmin / ece123
- cseadmin / cse123
- eeeadmin / eee123
- meadmin / me123
- ceadmin / ce123
- cheadmin / che123
- mmeadmin / mme123

Hostels:
- bh1admin / bh1123
- bh2admin / bh2123
- gh1admin / gh1123
- gh2admin / gh2123

Academic:
- ab1admin / ab1123
- ab2admin / ab2123

Services:
- libraryadmin / lib123
- examadmin / exam123
- scholaradmin / sch123
- highereduadmin / he123
- careeradmin / career123
- deanadmin / dean123
- hospitaladmin / hosp123
- scstadmin / scst123
- laptopadmin / lap123

Note: credentials and on-page reporting are demonstration-only. A real deployment needs a backend, database, secure authentication, authorization and server-side notification delivery.
