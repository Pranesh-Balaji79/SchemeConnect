# 🌿 SchemeConnect

### AI-Powered Student Scheme Discovery Platform for Tamil Nadu

**SchemeConnect** is a modern web application designed to help students discover, understand, and access **Tamil Nadu government scholarships and student welfare schemes** from one convenient platform.

Instead of searching across multiple websites and portals, students can use SchemeConnect to explore relevant schemes based on their **education level, eligibility, category, and requirements**.

> 🎓 **Discover. Understand. Apply.**

---

## ✨ Why SchemeConnect?

Government schemes can be difficult to discover because information is often distributed across different websites, departments, notifications, and portals.

SchemeConnect aims to make this process:

✅ **Simple** — Find schemes from one place
✅ **Personalized** — Discover schemes relevant to your profile
✅ **Accessible** — Understand eligibility and requirements clearly
✅ **Modern** — Clean, responsive and easy-to-use interface
✅ **AI-Powered** — Get intelligent assistance through **ConnectAI**

---

## 🚀 Key Features

### 🔎 Smart Scheme Discovery

Browse and search student-focused Tamil Nadu government schemes using an intuitive interface.

### 🎯 Personalized Recommendations

Find schemes based on student information such as:

* Education level
* Course / program
* Institution type
* Category
* Eligibility criteria
* Other relevant requirements

### 🤖 ConnectAI

Your intelligent assistant for scheme-related questions.

ConnectAI can help students understand:

* Which schemes may be relevant
* Eligibility requirements
* Required documents
* Application information
* Scheme-related questions

### 📋 Scheme Details

Each scheme can provide structured information including:

* 📌 Scheme name
* 🏛️ Government department
* 🎓 Eligibility
* 💰 Benefits
* 📄 Required documents
* 📅 Application information
* 🔗 Official application link

### 🕒 Scheme Status

Keep track of scheme availability and avoid wasting time on expired opportunities.

### 🔐 Secure Authentication

Students can securely sign in and access personalized features.

### 🌗 Light & Dark Mode

A professional interface designed for comfortable usage in different environments.

### 📱 Responsive Design

Designed to work smoothly across:

* 💻 Desktop
* 💻 Laptop
* 📱 Mobile
* 📟 Tablet

---

## 🎨 Design Philosophy

SchemeConnect follows a **clean, professional and student-friendly design system**.

### Color Direction

**Primary:** Dark Green 🌿
**Background:** White / Neutral
**Accent:** Subtle green tones

The design focuses on:

> **Clarity + Trust + Accessibility + Simplicity**

### Typography

The application uses **Inter** as its primary typeface for a clean and highly readable digital experience.

---

## 🧠 How SchemeConnect Works

```text
                    ┌─────────────────────┐
                    │       Student       │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Create Profile    │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │  Explore Schemes    │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Eligibility Filter  │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Recommended Schemes │
                    └──────────┬──────────┘
                               │
                ┌──────────────┴──────────────┐
                ▼                             ▼
       ┌─────────────────┐           ┌─────────────────┐
       │ Scheme Details  │           │    ConnectAI    │
       └────────┬────────┘           └────────┬────────┘
                │                             │
                └──────────────┬──────────────┘
                               ▼
                    ┌─────────────────────┐
                    │ Official Application│
                    └─────────────────────┘
```

---

## 🛠️ Technology Stack

| Layer           | Technology      |
| --------------- | --------------- |
| Frontend        | Next.js / React |
| Styling         | Tailwind CSS    |
| Language        | TypeScript      |
| Authentication  | Supabase Auth   |
| Database        | Supabase        |
| AI Assistant    | ConnectAI       |
| Typography      | Inter           |
| Icons           | Lucide Icons    |
| Version Control | Git & GitHub    |

> The stack may evolve as the project develops.

---

## 📁 Project Structure

```text
schemeconnect/
│
├── public/
│   ├── images/
│   └── assets/
│
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   │   └── supabase/
│   ├── types/
│   └── ...
│
├── .env.local
├── package.json
├── tailwind.config.*
├── tsconfig.json
└── README.md
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/schemeconnect.git
```

### 2. Navigate into the project

```bash
cd schemeconnect
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Add any additional environment variables required by the AI or other services used by your deployment.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🔐 Environment Variables

Never commit sensitive credentials or secret API keys to GitHub.

Example:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Keep your `.env.local` file in `.gitignore`.

---

## 🧩 Core Modules

### 👤 Student Profile

Stores relevant information that can be used to improve scheme discovery and recommendations.

### 🏛️ Scheme Directory

A centralized catalog of student-oriented government schemes.

### 🔍 Search & Filters

Helps students quickly narrow down relevant opportunities.

### 🤖 ConnectAI

Provides an AI-powered conversational interface for scheme discovery and explanation.

### 📊 Recommendation Engine

Matches student information with available scheme requirements.

### 🔗 Application Redirects

Directs students to official government sources whenever an application is available online.

---

## 🎯 Target Users

SchemeConnect is primarily designed for:

🎓 School students
🎓 College students
🎓 Higher-education students
🎓 Students searching for scholarships
🎓 Students looking for Tamil Nadu government educational benefits

---

## 🌱 Project Vision

### Our vision is simple:

> **Make every eligible student aware of the opportunities available to them.**

SchemeConnect aims to reduce the gap between **government welfare programs and the students who need them**.

Instead of students asking:

> *“What schemes are available for me?”*

SchemeConnect should help answer:

> **“Here are the schemes you may be eligible for.”**

---

## 🔮 Future Roadmap

* [ ] Advanced eligibility matching
* [ ] AI-powered scheme recommendations
* [ ] Scheme deadline notifications
* [ ] Saved / bookmarked schemes
* [ ] Application tracking
* [ ] Improved multilingual support
* [ ] Tamil language support
* [ ] More government departments
* [ ] Personalized student dashboard
* [ ] Official-source verification workflow
* [ ] Analytics for scheme discovery

---

## 🛡️ Accuracy & Trust

Scheme information can change over time.

SchemeConnect should prioritize **official government sources** when presenting eligibility, benefits, deadlines, and application information.

Students should always verify important details on the relevant official government portal before submitting an application.

---

## 🤝 Contributing

Contributions are welcome!

### Contribution workflow

```bash
git checkout -b feature/your-feature
```

Make your changes, test them, and then:

```bash
git add .
git commit -m "Add: your feature"
git push origin feature/your-feature
```

Create a Pull Request on GitHub.

---

## 📄 License

This project is currently intended as an educational / development project.

Add your preferred license here, such as:

```text
MIT License
```

---

## 👨‍💻 Project

**SchemeConnect**
AI-powered student scheme discovery platform

Built with ❤️ to make government opportunities easier to discover.

### 🌿 SchemeConnect

**Discover • Understand • Apply**

---

<p align="center">
  <b>Made for students. Built for accessibility. Powered by technology.</b>
</p>
