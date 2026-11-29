import type { CareersSettings } from "@/lib/careers";

// The careers page copy, the same on every job. Edit here (it used to be HR ▸ Hiring ▸ Careers page).
// Anything specific to one job (title, location, summary, description, what we offer, questions) comes from the job.
export const CAREERS: CareersSettings = {
  "hero": {
    "title": "Build Your Career",
    "accent": "Across East Africa.",
    "intro": "We move gypsum, coal and clinker across five countries. Join the people who keep the region moving.",
    "countriesLine": "Rwanda · Uganda · Kenya · Tanzania"
  },
  "why": [
    {
      "icon": "truck",
      "title": "Cross-border work",
      "text": "Routes through five countries, every day."
    },
    {
      "icon": "users",
      "title": "Field and office roles",
      "text": "From border posts to our Kigali HQ."
    },
    {
      "icon": "graduation",
      "title": "Learn on real operations",
      "text": "Training on the job from week one."
    },
    {
      "icon": "shield",
      "title": "Safety first",
      "text": "Clear rules, proper gear, no shortcuts."
    },
    {
      "icon": "trending",
      "title": "Room to grow",
      "text": "Clear paths from officer to manager."
    },
    {
      "icon": "globe",
      "title": "One team, four countries",
      "text": "Rwanda, Uganda, Kenya and Tanzania."
    }
  ],
  "steps": [
    {
      "title": "Apply",
      "text": "Send your details and CV in about 5 minutes."
    },
    {
      "title": "Review",
      "text": "We read every application within 10 working days."
    },
    {
      "title": "Interview",
      "text": "Shortlisted candidates meet the team, in person or online."
    },
    {
      "title": "Offer",
      "text": "We confirm the role, start date and next steps."
    }
  ],
  "nextSteps": [
    {
      "title": "We Review Every Application",
      "text": "A real person reads your CV and answers.",
      "timing": "Within 10 working days"
    },
    {
      "title": "We Contact Shortlisted Candidates",
      "text": "By phone or email, to arrange an interview.",
      "timing": "If shortlisted"
    },
    {
      "title": "Interview and Offer",
      "text": "Meet the team, then we confirm role and start date.",
      "timing": "1 to 3 weeks"
    }
  ],
  "benefits": [
    {
      "icon": "heart",
      "title": "Medical cover",
      "text": "For you and your family."
    },
    {
      "icon": "graduation",
      "title": "Training",
      "text": "Learn on real operations."
    },
    {
      "icon": "bus",
      "title": "Transport",
      "text": "Night-shift transport home."
    },
    {
      "icon": "trending",
      "title": "Growth",
      "text": "Clear paths to lead roles."
    }
  ],
  "faq": [
    {
      "q": "Can I apply for more than one role?",
      "a": "Yes. Apply to each role separately; we review every application on its own."
    },
    {
      "q": "What file types can I upload?",
      "a": "Your CV as a PDF or Word (.docx) file, up to 5 MB. Photos of a CV are not accepted."
    },
    {
      "q": "Will I hear back if I am not selected?",
      "a": "Yes. We tell every candidate by email once a decision is made, and your CV may be considered for future roles."
    },
    {
      "q": "Do you hire outside Rwanda?",
      "a": "Yes. We hire in Rwanda, Uganda, Kenya and Tanzania. Each role shows where it is based."
    },
    {
      "q": "Can I apply from my phone?",
      "a": "Yes. The whole application works on a phone; keep your CV saved on it as a PDF or Word file."
    }
  ],
  "notSelectedText": "Not selected this time? We will tell you by email, and your CV may be considered for future roles.",
  "closing": {
    "title": "Don't See Your Role?",
    "accent": "We're Always Growing.",
    "text": "Follow TekAccess on LinkedIn to hear first when new roles open."
  },
  "contacts": {
    "email": "careers@tekaccess.rw",
    "linkedin": "https://www.linkedin.com/company/tekaccess-ltd",
    "perSite": [
      {
        "site": "rw",
        "phone": "+250 788 320 200",
        "whatsapp": "+250 788 320 200"
      },
      {
        "site": "ug",
        "phone": "",
        "whatsapp": ""
      },
      {
        "site": "ke",
        "phone": "",
        "whatsapp": ""
      },
      {
        "site": "tz",
        "phone": "",
        "whatsapp": ""
      }
    ]
  },
  "privacy": {
    "retentionMonths": 12,
    "noticeUrl": "/legal/privacy"
  }
};
