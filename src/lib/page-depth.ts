// Read docs/human-content-writing-instructions.md before editing.
export type ContentSection = {
  title: string;
  paragraphs: string[];
  image: string;
  points?: string[];
};
export type PageDepth = { sections: ContentSection[]; questions: [string, string][] };

export const overviewDepth: Record<string, PageDepth> = {
  about: {
    sections: [
      {
        title: "A better conversation starts with the details.",
        image: "team",
        paragraphs: [
          "A candidate wants to know what the job involves. An employer wants to understand what a person can bring to the work. Recruitment becomes more useful when both sides have clear information to work with.",
          "AMAFH Employment Services L.L.C is based in Dubai. This website brings job applications and company hiring enquiries into one place. Our public pages explain the services you can discuss. The portal gives each user a workspace for the part of recruitment they are involved in.",
        ],
      },
      {
        title: "One portal. Different responsibilities.",
        image: "technology",
        paragraphs: [
          "Candidates build their own profiles and decide which published roles to apply for. Approved companies send hiring requests with the details of the people they need. The AMAFH recruitment team prepares vacancies and manages applications.",
          "An administrator checks a vacancy before it becomes public. The same team controls when a role is closed. Employers do not have access to a public CV directory. Private recruitment notes are kept within the team workspace.",
        ],
        points: [
          "Candidate accounts for profiles, applications and job alerts",
          "Approved employer accounts for company hiring requests",
          "Recruitment workspaces for the AMAFH team",
        ],
      },
      {
        title: "Clear about what comes next.",
        image: "interview",
        paragraphs: [
          "A published vacancy is an invitation to apply. An application does not promise an interview, a job offer or a particular outcome. Read the requirements and use the process to ask relevant questions about the work.",
          "For businesses, a hiring request starts a discussion. The service scope and commercial terms are agreed separately. Tell us about your requirement and the team can discuss the next step with you.",
        ],
      },
    ],
    questions: [
      [
        "Where is AMAFH based?",
        "The office contact address is Office 218, Block B, Business Village, Dubai, United Arab Emirates. Contact the team before arranging a visit.",
      ],
      [
        "Can I browse jobs without an account?",
        "Yes. Public vacancies can be searched without signing in. You need a verified candidate account to submit an application.",
      ],
      [
        "Where can I read AMAFH policies?",
        "Use the Policy Library for published policy pages. Drafts remain private until they have been reviewed and approved.",
      ],
    ],
  },
  employers: {
    sections: [
      {
        title: "Give your next hire a proper brief.",
        image: "employer",
        paragraphs: [
          "The most useful hiring request explains the work a person will actually do. Set out the duties, the location and the experience needed. Identify which requirements are essential and which are preferences. That distinction helps the team discuss a practical search.",
          "Include the number of people required, the working pattern and the intended start date. Add pay information when it is available. If a project or budget is still being confirmed, say so rather than presenting a provisional detail as final.",
        ],
        points: [
          "Role title and day to day responsibilities",
          "Location, shifts and reporting line",
          "Required skills, experience and role specific approvals",
          "Headcount, pay information and intended start date",
        ],
      },
      {
        title: "A company account keeps requests together.",
        image: "onboarding",
        paragraphs: [
          "Register an account using an email you can access and verify it. Add the company details and the person authorised to discuss hiring. An AMAFH administrator reviews the registration before the account can send requests.",
          "Employer registration is free at launch. It does not include a recruitment contract or a promise of staff availability. Once approved, use the employer workspace to send the requirement. The AMAFH team manages vacancy preparation and publication.",
        ],
      },
      {
        title: "Agree the service before the work starts.",
        image: "documents",
        paragraphs: [
          "Your business and AMAFH need a shared understanding of the work. Confirm the scope, the information each side will provide and who can approve changes. Discuss the commercial terms and any operating responsibilities relevant to the arrangement.",
          "Let the team know when the role changes or is no longer needed. Updated information helps keep the recruitment process relevant for candidates. Never include passwords or unrelated employee files in a hiring request.",
        ],
      },
    ],
    questions: [
      [
        "Who can open a company account?",
        "A person authorised to represent the business can register its details. The account needs AMAFH approval before sending hiring requests.",
      ],
      [
        "Can we post jobs ourselves after approval?",
        "No. Approval allows company hiring requests. Only the AMAFH team prepares vacancies, and an administrator controls publication.",
      ],
      [
        "Can we browse candidate CVs?",
        "No. Employers cannot search the private candidate pool. AMAFH manages application review within its recruitment workspace.",
      ],
      [
        "What if our requirement changes?",
        "Contact the AMAFH team and identify the request. Explain the revised role, dates, headcount or location so the next step can be discussed.",
      ],
    ],
  },
  services: {
    sections: [
      {
        title: "Start with the part your business needs help with.",
        image: "hr",
        paragraphs: [
          "Recruitment is one part of running a team. A new project may need staffing support. A growing business may need help organising HR records or payroll information. Another task may involve document coordination.",
          "Use the service pages to explore the work you can discuss with AMAFH. Each page explains what information makes a useful first enquiry. You do not need to have every detail finalised, but it helps to be clear about the task and what is still being decided.",
        ],
      },
      {
        title: "A practical scope, agreed with your business.",
        image: "documents",
        paragraphs: [
          "A service title is not a complete statement of work. Explain the responsibilities, records, dates and people involved. Agree what AMAFH will handle and what your business will provide. This helps both sides understand the next step.",
          "Service availability, charges and operating arrangements depend on the requirement. Confirm these with the team before proceeding. A general website enquiry or free employer registration does not by itself confirm a service contract.",
        ],
      },
    ],
    questions: [
      [
        "Which service should we enquire about first?",
        "Choose the page closest to the work you need. If the requirement overlaps several areas, describe the actual task when you contact the team.",
      ],
      [
        "Can the scope cover more than one service?",
        "Discuss each requirement clearly. The team will confirm whether the proposed work can be agreed together and who is responsible for each part.",
      ],
      [
        "Are prices published on this website?",
        "No. Service terms and charges depend on the actual requirement and are discussed separately with your business.",
      ],
    ],
  },
  industries: {
    sections: [
      {
        title: "The workplace matters as much as the job title.",
        image: "staffing",
        paragraphs: [
          "A role makes more sense when the working environment is clear. Tell the recruitment team about the site, the shift pattern and the work a person will be responsible for. Include the experience and role specific requirements that matter to your operation.",
          "The industry pages cover construction, security, cleaning and facilities, and transport and logistics enquiries. Use them to prepare a more useful brief. The AMAFH team will discuss the requirement, availability and service scope with your business.",
        ],
      },
      {
        title: "Make the requirements specific to the role.",
        image: "safety",
        paragraphs: [
          "One operating site can need several kinds of people. A supervisory position may need different experience from a support role. List each position separately and explain how the team will work together.",
          "Identify any required licences, training or approvals. These need to be checked for the actual work. The presence of an industry page does not confirm a particular certification, approval or staffing outcome.",
        ],
      },
    ],
    questions: [
      [
        "Can we enquire about an industry that is not listed?",
        "Contact AMAFH and describe the work. The team can discuss whether the requirement fits the available service scope.",
      ],
      [
        "Do these pages list live jobs?",
        "No. They explain staffing enquiries. Use the jobs page to see vacancies that are currently accepting candidate applications.",
      ],
      [
        "How do we send a staffing request?",
        "Register the company, verify your email and wait for account approval. You can then send a request from the employer workspace.",
      ],
    ],
  },
  contact: {
    sections: [
      {
        title: "Help us find the right starting point.",
        image: "contact",
        paragraphs: [
          "For an account question, use the email address linked to your portal account. Explain what you were trying to do and what happened. If the enquiry concerns a vacancy or an application, include its title so the team can understand the context.",
          "For a hiring enquiry, name the business and the work location. A short description of the role, required skills and intended dates gives the team a useful place to start. Keep private employee records out of the first message.",
        ],
        points: [
          "The account email or company name relevant to the enquiry",
          "The vacancy or request you are asking about",
          "A clear description of the question",
          "A suitable way for the team to contact you",
        ],
      },
      {
        title: "Keep your application in your candidate account.",
        image: "candidate",
        paragraphs: [
          "A formal job application is sent from the relevant vacancy page. That connects your profile and CV to the role and allows application updates to appear in your dashboard. A general email enquiry does not create an application record.",
          "If you cannot access the account, try the password reset page using your registered email. Do not share a password, verification code or banking information with a general support request. The team can discuss the account issue without asking for those details.",
        ],
      },
    ],
    questions: [
      [
        "Can I apply by sending an email?",
        "Use the vacancy page for a formal portal application. This creates an application record you can follow in your candidate account.",
      ],
      [
        "Can I visit the Dubai office?",
        "Contact the team first to discuss the purpose of the visit and confirm arrangements. No walk in appointment or opening schedule is promised on this page.",
      ],
      [
        "What should I do about a suspicious message?",
        "Contact AMAFH through the phone number or email published here. Do not use a link or payment instruction in a message you are unsure about.",
      ],
    ],
  },
  faq: {
    sections: [
      {
        title: "Before you send an application.",
        image: "candidate",
        paragraphs: [
          "Read the complete vacancy. Check the duties, location, work pattern and closing date. Compare the required experience with your own. If the role fits, make sure your profile and CV are current before applying.",
          "The application keeps the profile and CV information you send at that time. Later edits to your profile are used for future applications. Keep a clear record of the roles you have applied for and use the dashboard to follow updates.",
        ],
      },
      {
        title: "If you are hiring for a business.",
        image: "employer",
        paragraphs: [
          "A company account needs approval before it can send hiring requests. The account lets your business explain the requirement; it does not publish a job automatically. AMAFH prepares the vacancy and controls publication.",
          "Your first request should describe the work, skills, location and intended dates. Service terms are agreed separately. If you are unsure which service fits, contact the team with a brief description rather than submitting several incomplete requests.",
        ],
      },
    ],
    questions: [],
  },
  privacy: {
    sections: [
      {
        title: "Practical steps you can take.",
        image: "privacy",
        paragraphs: [
          "Use an email account you can access and choose a unique password. Keep your profile accurate. Upload a CV that is relevant to your job search rather than unrelated personal records. Sign out when using a shared device.",
          "Your profile is used by the recruitment team, and an application keeps the details you sent with it. If you need help correcting information that is already part of an application, contact AMAFH and identify the record. Do not send your password with the request.",
        ],
      },
      {
        title: "Questions about a record or a request.",
        image: "documents",
        paragraphs: [
          "A useful privacy enquiry explains the account involved, the information you are asking about and the action you want the team to review. AMAFH may need to establish that the request concerns your own records before discussing personal information.",
          "The website does not publish a fixed retention period or a list of production service providers until those arrangements are confirmed. Ask the team for current details if these affect your decision to use the portal. This notice should be updated when the actual operating arrangements change.",
        ],
      },
    ],
    questions: [],
  },
  terms: {
    sections: [
      {
        title: "Check the vacancy before making a decision.",
        image: "documents",
        paragraphs: [
          "Vacancies describe the role offered for application. Read the listed requirements and check any point that matters to you during recruitment. Pay, responsibilities, working arrangements and employment terms need to be confirmed with the relevant parties before you make a decision.",
          "A vacancy may close when the requirement ends. Once closed, it stops accepting new applications. An existing application remains a record of your interest and does not create a promise of selection or employment.",
        ],
      },
      {
        title: "Raise a concern through a known contact.",
        image: "contact",
        paragraphs: [
          "Tell AMAFH if a listing appears inaccurate or you have a concern about how the portal is being used. Identify the vacancy, account or message involved. Describe the issue clearly and share only the information needed to explain it.",
          "Use the contact details published on this website if you are unsure about an instruction that claims to come from AMAFH. Keep passwords and verification codes private. A portal account does not authorise another person to use your identity or accept terms on your behalf.",
        ],
      },
    ],
    questions: [],
  },
};

export const detailDepth: Record<string, PageDepth> = {
  recruitment: {
    sections: [
      {
        title: "The right search starts with a clear brief.",
        image: "recruitment",
        paragraphs: [
          "A job title rarely tells the whole story. Two businesses can advertise the same title and need very different people. Explain the work, the team and the decisions the person will make. Tell us which skills are essential and which can be learned on the job.",
          "Include the work location, working pattern, reporting line and expected start date. A clear salary range and an honest description of the role help candidates decide whether to apply. If a requirement changes, tell the team before the next stage.",
        ],
        points: [
          "What the person will do each day",
          "Essential experience and practical skills",
          "Location, hours and reporting responsibilities",
          "Pay information and your intended start date",
        ],
      },
      {
        title: "Give candidates something useful to respond to.",
        image: "interview",
        paragraphs: [
          "AMAFH prepares the vacancy from your hiring request. An administrator reviews the details before publication. Candidates can then read the listing and apply through their own accounts. Their profile and CV give the recruitment team a starting point for review.",
          "A shortlist should be based on the role. Clear criteria make it easier to compare relevant experience and ask useful questions. Tell the team who will take part in interviews and what you need to understand before making a hiring decision.",
        ],
      },
      {
        title: "Keep the conversation moving.",
        image: "employer",
        paragraphs: [
          "Hiring needs input from both sides. AMAFH manages the vacancy and application process. Your business confirms the role, reviews the information shared with it and makes its own employment decisions. Agree responsibilities at the start so everyone knows what happens next.",
          "Interview details and application updates can be recorded in the portal. The team should know when a role is filled, paused or no longer required. A closed vacancy stops taking new applications, which helps candidates avoid spending time on a role that has ended.",
        ],
      },
    ],
    questions: [
      [
        "Can my business publish a job directly?",
        "No. An approved employer account can send hiring requests. The AMAFH team prepares the vacancy, and an administrator controls publication.",
      ],
      [
        "What should a first hiring request include?",
        "Start with the title, duties, location and number of people needed. Add the essential skills, working hours and expected start date. Explain anything still under discussion.",
      ],
      [
        "Can candidates see our internal recruitment notes?",
        "No. Internal team notes stay in the recruitment workspace. Candidates see the application updates intended for them.",
      ],
      [
        "Does registration create a recruitment contract?",
        "No. Company registration gives you access to the portal after approval. Recruitment scope and service terms are agreed separately.",
      ],
    ],
  },
  "manpower-supply": {
    sections: [
      {
        title: "Plan for the work, not just the headcount.",
        image: "construction",
        paragraphs: [
          "A request for ten people is a starting point. It does not explain what those people need to do. Break the requirement down by role, skill and shift. Include any experience, training or site approvals that are relevant to the work.",
          "Tell us whether the requirement relates to a new project, an existing operation or a change in workload. Share the planned start date and expected duration. If the schedule is provisional, say so. Those details help the team discuss a realistic staffing arrangement.",
        ],
        points: [
          "Role and number of people for each shift",
          "Work location and access requirements",
          "Required skills, equipment knowledge and training",
          "Start date, duration and expected changes",
        ],
      },
      {
        title: "Agree how the site will work.",
        image: "safety",
        paragraphs: [
          "People need to know where to report and who will supervise them. Explain the site induction, daily duties, working hours and escalation contact. Identify the equipment and protective clothing the work requires, and agree who is responsible for providing them.",
          "Accommodation, transport, attendance records and other operating details should be discussed where they apply. Do not leave these matters to an assumption. The service scope should state which responsibilities sit with each party before an arrangement begins.",
        ],
      },
      {
        title: "Leave room for a changing schedule.",
        image: "employer",
        paragraphs: [
          "Project staffing can change as work progresses. Tell the team about extensions, new shifts or reduced requirements as soon as the plan changes. A clear update is more useful than a request that continues to show an old headcount.",
          "AMAFH will discuss the proposed arrangement with your business. Availability, responsibilities, charges and service terms need to be confirmed for the actual requirement. A portal request starts that conversation; it does not confirm a placement or a start date.",
        ],
      },
    ],
    questions: [
      [
        "Can I send a request before the project date is final?",
        "Yes. Mark the date as provisional and explain what is still being confirmed. Update the team when the project plan becomes clearer.",
      ],
      [
        "Do you need a separate brief for each role?",
        "List each role and its headcount clearly. A supervisor, a skilled trade and a general support role may need different experience and working arrangements.",
      ],
      [
        "Are transport and accommodation included?",
        "Do not assume they are included. Discuss these requirements with AMAFH and record the agreed responsibilities in the service scope.",
      ],
      [
        "Is staff availability guaranteed when I submit a request?",
        "No. The team needs to review the requirement and discuss availability and terms with your business.",
      ],
    ],
  },
  "hr-support": {
    sections: [
      {
        title: "Start with the work that needs attention.",
        image: "hr",
        paragraphs: [
          "Some businesses need help organising employee records. Others need a clearer onboarding process or support with recurring administration. Describe the tasks your team handles now, the work that is waiting and the people who need to be involved.",
          "Bring the forms, checklists or records you already use. Explain where information is collected, who checks it and who can approve a change. This gives the discussion a practical starting point and helps avoid overlapping responsibilities.",
        ],
        points: [
          "Employee records and document organisation",
          "Onboarding tasks and joining information",
          "Routine HR administration",
          "Clear ownership of recurring processes",
        ],
      },
      {
        title: "Give records a clear owner.",
        image: "privacy",
        paragraphs: [
          "Employee information needs careful handling. Decide who can provide records, who may use them and where approved documents should be held. Share only the information required for the agreed task. Do not send account passwords or unrelated personal records through a general enquiry.",
          "Your business remains responsible for its decisions and the accuracy of the information it provides. Agree the review and approval steps before administrative support begins. A documented handover makes it easier to spot missing information and follow up with the right person.",
        ],
      },
      {
        title: "Make onboarding easier to follow.",
        image: "onboarding",
        paragraphs: [
          "A new starter needs more than a joining date. Identify the documents to collect, the person to meet, access to arrange and any induction that must happen. Put these tasks in a sequence that reflects your workplace.",
          "AMAFH can discuss support around the administration you identify. Confirm the tasks, access permissions, reporting arrangements and service terms first. This page does not replace advice on a specific employment or legal matter.",
        ],
      },
    ],
    questions: [
      [
        "Can we discuss one HR task rather than a full service?",
        "Yes. Explain the specific task and the information involved. AMAFH will discuss whether the proposed work fits an agreed scope.",
      ],
      [
        "Should we send employee files with the first enquiry?",
        "No. Start by describing the work. Agree a suitable way to share any required records before sending personal information.",
      ],
      [
        "Who approves changes to employee records?",
        "Agree this with your business before work begins. Administrative support should have a clear instruction and approval route.",
      ],
      [
        "Does HR support include legal advice?",
        "The service described here concerns administration and coordination. Ask the team to confirm the scope and seek appropriate advice for a specific legal question.",
      ],
    ],
  },
  "payroll-support": {
    sections: [
      {
        title: "Accurate inputs come before a payroll report.",
        image: "payroll",
        paragraphs: [
          "Payroll administration depends on information from several people. Attendance, approved changes and employee details need to reach the right person at the right time. Explain how your business collects that information and where the process needs support.",
          "A useful brief identifies the payroll cycle, the records involved and the review dates. State which figures are already approved and which are still being checked. Clear input responsibilities help the people reviewing payroll understand what they are looking at.",
        ],
        points: [
          "The payroll period and intended review dates",
          "Sources of attendance and approved changes",
          "People responsible for checking information",
          "Required reports and document handover",
        ],
      },
      {
        title: "Keep review and approval separate.",
        image: "documents",
        paragraphs: [
          "Preparing information is different from approving a payment. Agree who can provide instructions, who reviews a report and who gives final approval within your business. Any correction should be checked through that agreed route.",
          "Discuss the required format and how queries will be recorded. Your business should have a clear view of the information used for each reporting period. A service brief should also explain how an urgent change will be handled before the review is closed.",
        ],
      },
      {
        title: "Treat payroll records as private information.",
        image: "privacy",
        paragraphs: [
          "Payroll records can contain sensitive personal and financial details. Begin with a description of the work rather than attaching employee data to an open enquiry. Agree access and a suitable transfer method before sharing the records needed for the task.",
          "AMAFH will discuss administrative support and reporting requirements with your business. Payment execution, banking access and any specialist reporting obligations must be confirmed separately. The website does not promise a particular banking connection or payroll system integration.",
        ],
      },
    ],
    questions: [
      [
        "Does this page describe a payroll software product?",
        "No. It describes an enquiry for administrative and reporting support. The systems, records and responsibilities depend on the agreed work.",
      ],
      [
        "Who remains responsible for payroll approval?",
        "Your business needs to identify its authorised approver. Record the review and approval responsibilities in the service scope.",
      ],
      [
        "Can we ask for help with a reporting problem?",
        "Explain the report, the issue and the period involved. The team will discuss the information needed before any work is agreed.",
      ],
      [
        "Should we share banking credentials?",
        "No. Do not put banking passwords, access codes or portal passwords in a hiring request or general enquiry.",
      ],
    ],
  },
  "pro-services": {
    sections: [
      {
        title: "Name the task before gathering the documents.",
        image: "pro",
        paragraphs: [
          "A document request becomes easier to discuss when the purpose is clear. Tell the team which business or employee administration task you need help with. Include the current stage, any known deadline and the documents already available.",
          "Different tasks can need different supporting information. Do not collect or send extra personal records on the assumption that they may be useful. First confirm what is needed, the accepted format and the next step with the AMAFH team.",
        ],
        points: [
          "The application or business task involved",
          "The current stage and relevant dates",
          "Documents already available",
          "The person authorised to give instructions",
        ],
      },
      {
        title: "Check names, dates and document versions.",
        image: "documents",
        paragraphs: [
          "Small differences in names or dates can cause confusion during administration. Check that the information you provide is current and consistent. Tell the team if a document has been replaced or a detail has changed since an earlier enquiry.",
          "Where original documents or copies are needed, agree how they will be handled and returned. Keep a record of what has been shared. The service scope should identify who checks the documents and who can authorise the next administrative step.",
        ],
      },
      {
        title: "Understand what can be confirmed.",
        image: "contact",
        paragraphs: [
          "Required documents, external charges and processing times depend on the task. AMAFH can discuss the coordination you need. Any official approval remains a decision for the relevant authority, and a service enquiry does not guarantee an outcome.",
          "Ask for the agreed scope, the responsibilities on each side and the way progress will be communicated. If your circumstances change while a task is being discussed, update the team before they continue using the earlier information.",
        ],
      },
    ],
    questions: [
      [
        "Can I ask about a task without knowing its full document list?",
        "Yes. Describe the task and the current stage. The team can discuss what needs to be confirmed before documents are shared.",
      ],
      [
        "Are official fees included in the service?",
        "Confirm fees and charges for the actual task. Do not assume they are included in a general enquiry or a portal registration.",
      ],
      [
        "Can a processing or approval date be guaranteed?",
        "No fixed approval date is promised here. Timing and decisions can depend on the relevant authority and the information required.",
      ],
      [
        "How should private documents be shared?",
        "Agree a suitable transfer method with the team. Do not include unnecessary identity documents or passwords in a general message.",
      ],
    ],
  },
  construction: {
    sections: [
      {
        title: "Build the brief around the site.",
        image: "construction",
        paragraphs: [
          "Construction roles need a clear description of the environment and the work. Explain the project stage, the site location and the duties for each position. A site supervisor, an equipment operator and a project administrator bring different experience to a team.",
          "Include the intended start date, shift pattern and expected duration. If the programme is likely to change, explain that too. AMAFH needs the working details to discuss the requirement and prepare a vacancy that candidates can understand.",
        ],
        points: [
          "Trades, site support and supervision requirements",
          "Project location, stage and planned duration",
          "Experience and practical skills for each role",
          "Working hours and site access arrangements",
        ],
      },
      {
        title: "Bring safety requirements into the conversation early.",
        image: "safety",
        paragraphs: [
          "State the induction, protective equipment and site access requirements that apply to the work. Explain who supervises the role and how a worker should raise a concern. Required training or approvals need to be identified for the actual position.",
          "Do not rely on a job title as evidence that a person has the right qualification. Agree what needs to be checked before a proposed appointment. Your business should confirm the working conditions and the responsibilities set out in the staffing arrangement.",
        ],
      },
      {
        title: "Keep the workforce plan current.",
        image: "staffing",
        paragraphs: [
          "A project may need a different mix of people as work progresses. Send a clear update when the scope, location or headcount changes. Separate a new requirement from an extension to an existing one so the team can discuss the right next step.",
          "Register your company to send a request through the portal after approval. AMAFH will review the brief with your business. Availability and terms must be confirmed for the requirement; no placement or start date is guaranteed by sending a request.",
        ],
      },
    ],
    questions: [
      [
        "Can one request cover several construction roles?",
        "Yes. List each role, its headcount and its requirements separately. Include any different shifts, locations or start dates.",
      ],
      [
        "Should site approvals be included in the brief?",
        "Yes. Explain any required access, qualifications, training or approvals so the recruitment team can discuss the position properly.",
      ],
      [
        "Can we update a project staffing requirement?",
        "Contact the team with the changes and identify the original request. Confirm the revised dates, location and headcount.",
      ],
      [
        "How do candidates apply for construction jobs?",
        "They apply through a published job page. If no suitable vacancy is open, they can prepare their candidate profile for a future application.",
      ],
    ],
  },
  security: {
    sections: [
      {
        title: "Different settings need different people.",
        image: "security",
        paragraphs: [
          "A reception area, an operating site and a residential property can have different security duties. Describe the work setting, the people using it and what the position is expected to cover. Explain any visitor, access or reporting tasks in clear terms.",
          "Share the location, shift pattern, supervision arrangements and the number of positions. If the role includes particular communication or record keeping duties, put those in the brief. This helps the team discuss relevant experience rather than relying on a broad title.",
        ],
        points: [
          "Work setting and day to day responsibilities",
          "Shift hours and reporting arrangements",
          "Required communication and practical skills",
          "Qualifications or approvals relevant to the role",
        ],
      },
      {
        title: "Be precise about required checks.",
        image: "safety",
        paragraphs: [
          "Your business should identify the qualifications, training and approvals required for the specific position and location. These requirements need to be discussed before recruitment proceeds. A website enquiry is not evidence that a worker or service holds a particular approval.",
          "Explain how a person will be inducted and who will supervise the work. Include the route for reporting incidents or uncertainty. Clear duties and reporting lines help the recruitment discussion stay focused on the actual operating requirement.",
        ],
      },
      {
        title: "Keep the request connected to your operation.",
        image: "employer",
        paragraphs: [
          "Tell AMAFH whether the requirement is for a new location, a replacement role or a change in the operating schedule. Let the team know which dates are confirmed and which are provisional. Share updates when the work setting changes.",
          "An approved employer account can send the hiring request. AMAFH reviews the information and discusses the next steps. Service terms, availability and the responsibilities on each side need to be agreed for the actual requirement.",
        ],
      },
    ],
    questions: [
      [
        "Which security roles can we discuss?",
        "Share the actual duties and location. AMAFH can review the enquiry and discuss whether the requirement fits the service scope.",
      ],
      [
        "Does this page confirm a particular accreditation?",
        "No. Do not treat this page as a certificate or approval. Required evidence needs to be checked for the actual work and arrangement.",
      ],
      [
        "What shift information should we include?",
        "Give the expected start and finish times, working days, handover arrangements and supervision contact.",
      ],
      [
        "Can candidates send a CV without a vacancy?",
        "Candidates can create a profile and store a CV. A formal application is made from an open job page.",
      ],
    ],
  },
  "cleaning-facilities": {
    sections: [
      {
        title: "Start with the place people will work.",
        image: "facilities",
        paragraphs: [
          "An office, a shared residential building and a larger operating site have different routines. Describe the premises, the areas covered and the work that needs to happen each day. Include any public facing or occupied areas that affect the schedule.",
          "State the number of people needed, the shift hours and the supervision arrangements. Tell the team about relevant equipment, products or training. A clear description helps candidates understand the setting and helps your business explain the standard it expects.",
        ],
        points: [
          "Premises, work areas and routine tasks",
          "Shift coverage and staffing numbers",
          "Equipment knowledge and relevant training",
          "Site contact and reporting expectations",
        ],
      },
      {
        title: "Make daily responsibilities clear.",
        image: "onboarding",
        paragraphs: [
          "Explain which duties belong to each role and how completed work will be checked. Identify the person who sets priorities during a shift. Include any arrangements for reporting a maintenance concern, an access problem or a change in the daily schedule.",
          "Discuss the induction and equipment needed before work begins. Any specialist tasks or safety requirements need to be identified explicitly. A general facilities role should not be assumed to cover every technical or maintenance task at a site.",
        ],
      },
      {
        title: "Plan for the pattern of your business.",
        image: "staffing",
        paragraphs: [
          "Some premises need support before opening. Others need coverage while an operation continues. Explain the quieter and busier periods, access restrictions and any expected changes in workload. These details matter as much as the total headcount.",
          "Share your requirement through an approved employer account. AMAFH will discuss the proposed scope and next steps. Responsibilities, staffing availability and service terms must be confirmed for the arrangement you actually need.",
        ],
      },
    ],
    questions: [
      [
        "Can we discuss cleaning and supervisory roles together?",
        "Yes. List the duties and number of people for each role. Explain how the team would be supervised at the premises.",
      ],
      [
        "Is equipment provided automatically?",
        "No such assumption should be made. Agree who provides equipment, products, protective clothing and training before work begins.",
      ],
      [
        "What if the site operates outside normal office hours?",
        "Include the actual shift times and access arrangements in the request. Explain any handovers or supervision requirements.",
      ],
      [
        "Does facilities staffing include specialist technical work?",
        "Describe that work separately. Required skills, qualifications and the service scope need to be discussed for the actual task.",
      ],
    ],
  },
  "transport-logistics": {
    sections: [
      {
        title: "Tell us what keeps your operation moving.",
        image: "logistics",
        paragraphs: [
          "Transport and logistics cover several kinds of work. A warehouse role, a coordination position and a driving requirement need different experience. Explain what the person will handle, the systems they will use and how the role connects to the rest of the operation.",
          "Share the location, working hours and expected start date. Include relevant licence, equipment or training requirements. Where the work changes across shifts, describe the difference so the team can discuss the right brief.",
        ],
        points: [
          "Warehouse and operational support duties",
          "Transport coordination and communication needs",
          "Required licences or equipment experience",
          "Location, hours and reporting responsibilities",
        ],
      },
      {
        title: "Put the operating details in the brief.",
        image: "warehouse",
        paragraphs: [
          "Explain receiving, dispatch, stock handling or record keeping tasks where they apply. Identify the information a person needs to report and who reviews it. Be clear about physical duties, equipment use and the working environment.",
          "Your business should confirm the training and approvals required for each position. Do not assume that experience in one kind of operation covers another. Share the induction, supervision and safety arrangements relevant to the actual role.",
        ],
      },
      {
        title: "Prepare for changes in demand.",
        image: "staffing",
        paragraphs: [
          "If the requirement relates to a busier period or a new contract, explain the expected duration and any uncertainty. State whether the business needs one role or several people across a shift. A practical schedule helps the discussion stay grounded.",
          "AMAFH reviews requests from approved employer accounts and discusses the next steps with the business. Staffing availability, service scope and terms must be confirmed. Submitting the request does not guarantee a particular person, start date or outcome.",
        ],
      },
    ],
    questions: [
      [
        "Can one request include warehouse and coordination roles?",
        "Yes. Separate the duties, skills and headcount for each role so the requirements can be reviewed clearly.",
      ],
      [
        "Should licence requirements be specified?",
        "Yes. State the licence, training or approval relevant to the work. The actual requirement needs to be checked before an appointment.",
      ],
      [
        "Can we discuss a temporary increase in staffing?",
        "Explain the dates, expected workload and roles involved. The team will discuss whether an arrangement can be agreed.",
      ],
      [
        "Where can job seekers find logistics vacancies?",
        "Use the jobs page and search for a relevant role. Candidates can apply only when an actual vacancy is published and accepting applications.",
      ],
    ],
  },
};
