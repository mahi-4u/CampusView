# 🏫 CampusView

### **One Campus. One Clear View.**

> **Find the right place. Find the right person. Know what to do next.**

CampusView is a centralized **campus information and navigation layer** designed to help students move from a question to the right campus destination, responsible person, information, and next action.

---

## 🧭 The Problem

```text
                 STUDENT HAS A NEED
                         │
                         ▼
                ❓ Where should I go?
                         │
                         ▼
                 ❓ Whom should I ask?
                         │
                         ▼
                 ❓ What do I need?
                         │
                         ▼
              🔄 Ask → Redirect → Ask
                         │
                         ▼
                ⏳ Time + Confusion
```

### The real problem isn't lack of information.

## **It's finding the right information.**

---

# 💡 The CampusView Idea

```text
                  ┌───────────────────┐
                  │   STUDENT NEED    │
                  └─────────┬─────────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │    CAMPUSVIEW     │
                  └─────────┬─────────┘
                            │
             ┌──────────────┼──────────────┐
             ▼              ▼              ▼
          👤 WHO?         📰 WHAT?       📍 WHERE?
             │              │              │
             ▼              ▼              ▼
      Responsible       Campus          Right Campus
         Person         Updates          Destination
             │              │              │
             └──────────────┼──────────────┘
                            ▼
                       ✅ ACTION
```

CampusView is built around three simple questions:

| Question | Student need | CampusView |
|---|---|---|
| 👤 **WHO?** | Who is responsible? | **Administrative Contacts** |
| 📰 **WHAT?** | What are the new updates? | **Campus Updates** |
| 📍 **WHERE?** | Where should I go? | **Explore Campus** |

---

# 🖥️ The Experience

```text
             CAMPUSVIEW HOME
                    │
                    ▼
        ┌───────────────────────┐
        │      WHY CAMPUSVIEW?  │
        └───────────┬───────────┘
                    │
                 ONE VIEW
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
      👤 WHO?     📰 WHAT?     📍 WHERE?
        │           │           │
        ▼           ▼           ▼
      ADMIN       UPDATES      EXPLORE
```

### Top-level navigation

**Home → Admin → Updates → Explore**

A student can move directly to the information layer they need.

---

# 🗺️ Explore the Campus

CampusView organizes the campus into four major destinations:

```text
                         👨‍🎓
                    STUDENT NEED
                         │
          ┌──────────────┼──────────────┐
          │              │              │
          ▼              ▼              ▼
    🏛️ ENGINEERING    🏠 HOSTELS    🎓 ACADEMIC
     DEPARTMENTS                      BLOCKS
                         │
                         ▼
                  🏢 CAMPUS SERVICES
```

### Engineering Departments

```text
CSE • ECE • EEE • Civil
Mechanical • Chemical • MME
```

Students can access department information, HOD details, notices, reporting and department administration.

### Hostels

```text
Boys → BH1 • BH2
Girls → GH1 • GH2
```

Access warden/caretaker information, notices and issue reporting.

### Academic Blocks

```text
AB1 • AB2
```

Find responsible information, notices and administration.

### Campus Services

A single place to discover important campus services such as:

```text
📚 Library
📝 Examination Cell
🎓 Scholarship
🏆 Higher Education & Competitive Examinations Cell
💼 Career Development & Placement Cell
🏛️ Dean of Academics
🏥 Hospital
⚖️ SC/ST Cell
💻 Laptop Repair Service
```

---

# 🤖 Topic-Based Campus Assistance

Some services include focused assistance where students commonly have repeated questions.

### Library

```text
Books
  ↓
Availability
  ↓
How to get
  ↓
Return information
  ↓
Active hours
```

### Examination Cell

```text
Exam Information
       │
       ├── Papers / Results
       ├── Remedial Exam
       ├── Payments
       └── Exam-related information
```

### Scholarship

```text
Scholarship
     │
     ├── Required Documents
     ├── What to Bring
     └── Fee / Scholarship Information
```

The assistance is **topic/keyword based**, designed around the information available in each service.

---

# 👥 Administrative Layer

CampusView does not treat the entire campus as one generic administration page.

```text
                  CAMPUSVIEW
                      │
       ┌──────────────┼──────────────┐
       ▼              ▼              ▼
   DEPARTMENT       HOSTEL        SERVICE
     ADMIN           ADMIN          ADMIN
       │              │              │
       ▼              ▼              ▼
   Department       Warden /      Responsible
   Information      Caretaker       Person
```

Each relevant area has its own responsible/admin layer for maintaining its information.

---

# 📢 Campus Updates

Instead of searching through different places for announcements:

```text
             CAMPUS UPDATES
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
     📢 ANNOUNCEMENTS       🎉 EVENTS
          │                   │
          └─────────┬─────────┘
                    ▼
              STUDENT SEES
             WHAT'S NEW
```

Updates are kept within the campus information flow rather than separated from navigation.

---

# 📝 Issue Reporting

Reporting is integrated where it makes sense.

```text
       Student identifies an issue
                    │
                    ▼
             Report an Issue
                    │
                    ▼
              Enter details
                    │
                    ▼
                  Submit
                    │
                    ▼
        ┌──────────────────────┐
        │ Issue appears inside │
        │ the Report section   │
        └──────────────────────┘
```

No external email application is required for the current prototype.

---

# 🎯 Designed Around Student Questions

| Student asks... | CampusView takes them to... |
|---|---|
| **Who handles this?** | 👤 Administrative Contacts |
| **What's happening?** | 📰 Campus Updates |
| **Where should I go?** | 📍 Explore Campus |
| **What does this service provide?** | 🤖 Relevant service assistance |
| **I have an issue.** | 📝 Appropriate reporting section |

---

# 🌱 Why CampusView?

```text
                    BEFORE
                      │
          Search → Ask → Redirect
                      │
                 More searching
                      │
                      ▼
                    AFTER
                      │
                      ▼
                 CAMPUSVIEW
                      │
          ┌───────────┼───────────┐
          ▼           ▼           ▼
         WHO?        WHAT?       WHERE?
          │           │           │
          ▼           ▼           ▼
      PERSON       UPDATES     DESTINATION
                      │
                      ▼
                    ACTION
```

## **Not another portal.**
## **A navigation layer for the campus.**

---

# 🧪 Built From a Real Student Problem

The idea evolved from actual student experiences of navigating campus processes.

> **“i dont know where to go whom to ask about how to go library!”**

> **“i had to ask a lot of people where to go what docs i required whom to ask.”**

> **“fetching fee details how much to pay and how to check became difficult.”**

These experiences led to one central question:

### **What if the campus could be navigated through one clear view?**

---

# ⚙️ Technology

```text
┌──────────────────────────────────────┐
│              CAMPUSVIEW              │
├──────────────────────────────────────┤
│                                      │
│        HTML                           │
│          │                           │
│          ├──── CSS ────► Interface   │
│          │                           │
│          └──── JavaScript ─► Logic  │
│                                      │
│          Responsive Web Design       │
│                                      │
└──────────────────────────────────────┘
                 │
                 ▼
              Vercel
                 │
                 ▼
           Live Web App
```

### Core technologies

- **HTML** — structure
- **CSS** — visual design, responsive layout and interactions
- **JavaScript** — navigation, interactions, bots and application logic
- **Vercel** — production deployment
- **GitHub** — source control and project repository

---

# 🚀 Live Demo

### 🌐 **Try CampusView**

**[Live CampusView Website](https://campusview-4c6jl8cza-mahi-4u.vercel.app/)**

### 💻 **Source Code**

**[GitHub Repository](https://github.com/mahi-4u/CampusView)**

> Replace the two placeholders above with the actual Vercel and GitHub links before committing.

---

# 📱 Product Flow

```text
                         CAMPUSVIEW
                              │
                              ▼
                         🏠 HOME
                              │
                 ┌────────────┼────────────┐
                 ▼            ▼            ▼
              👤 ADMIN      📰 UPDATES    📍 EXPLORE
                 │            │            │
                 │            │       ┌────┼────┐
                 │            │       ▼    ▼    ▼
                 │            │      DEPT HOSTEL BLOCK
                 │            │              │
                 │            │              ▼
                 │            │          SERVICES
                 │            │
                 └────────────┴────────────┘
                              │
                              ▼
                           ACTION
```

---

# 🛣️ Roadmap

```text
     TODAY                    NEXT                    FUTURE

  🟢 WORKING              🔵 VERIFIED              🟣 DEPLOYED
    PROTOTYPE                DATA                    CAMPUS
       │                      │                        │
       ▼                      ▼                        ▼
   Core UX              Verified information      Real deployment
   Navigation           Student feedback          Campus integration
   Service discovery    Continuous updates       Broader adoption
```

---

# 🏆 Hackathon Vision

CampusView starts with a simple student problem:

> **“Where do I go?”**

and turns it into a structured campus experience:

```text
              QUESTION
                  ↓
              CAMPUSVIEW
                  ↓
        RIGHT INFORMATION
                  ↓
           RIGHT PERSON
                  ↓
          RIGHT LOCATION
                  ↓
               ACTION
```

### **One Campus. One Clear View.**

---

## 📌 Project Status

| Area | Status |
|---|:---:|
| Core concept | ✅ |
| Working web prototype | ✅ |
| Campus navigation | ✅ |
| Administrative information | ✅ |
| Campus updates | ✅ |
| Service discovery | ✅ |
| Topic-based assistance | ✅ |
| Issue reporting | ✅ |
| Responsive interface | ✅ |
| GitHub repository | ✅ |
| Vercel deployment | ✅ |

---

## 👨‍💻 Creator

**CH. MAHESH BABU**  
B.Tech — Electronics & Communication Engineering

### CampusView
**One Campus. One Clear View.**
