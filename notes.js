/** What to say on each slide, and roughly how many seconds to spend there. The total is 10 minutes. */
export const notes = [
  {
    seconds: 40,
    text: [
      'Good morning everyone. My name is Prakul, and this is my community project for the third semester. It is called NyayaSetu, a Legal Aid and Rights Awareness Portal. Nyaya means justice, and setu means bridge. So the name means a bridge to justice.',
      'My guide is Dr. Parvathi C, Professor and Head of our department. Today I will explain the problem, show you how I built the website, and give a short live demo.',
    ],
  },
  {
    seconds: 50,
    text: [
      'In India, many people are entitled to a free lawyer. This includes all women and children, and people with a low income. The help exists, but a person with a problem may not know where to go or which office to call.',
      'So I set three objectives. First, make legal aid contacts easy to find. Second, explain common rights in simple English. Third, show how a request for help can be recorded and followed up by an admin.',
    ],
  },
  {
    seconds: 55,
    text: [
      'Good services already exist. NALSA is the national authority for free legal aid. Tele-Law connects people to lawyers remotely. Nyaaya explains laws in simple language. The Government also has an AI chatbot on WhatsApp called Nyaya Setu.',
      'That name is very close to mine, so I want to be clear. My project is separate. It is a student project, and it is not official. I am not replacing these services. My focus is to bring contacts, rights and a request form into one simple website.',
    ],
  },
  {
    seconds: 55,
    text: [
      'This is how a citizen uses my website. There are three paths. In the directory, they search by their problem and their place, and get an office to call or visit. In the rights guides, they read the law in simple words and learn the next step.',
      'In the request form, they describe the problem and get a reference number. I want to be honest here: the request is saved only in my prototype. It does not go to a lawyer.',
    ],
  },
  {
    seconds: 55,
    text: [
      'The project has three layers. The user sees the React website. React asks the Express API for data. The API checks the request, reads the SQLite database, and sends the answer back as JSON.',
      'I chose React because I can reuse the same parts on many pages. Express is small and simple. SQLite is just one file, so I do not need a separate database server. TypeScript finds mistakes early, and Zod checks every input on the server.',
    ],
  },
  {
    seconds: 55,
    text: [
      'These are real screenshots from my project. On the left, I searched for salary in Karnataka and got six services. Notice the green label. It means I checked this contact against an official page, and the link to that page is shown.',
      'On the top right is a rights guide about police interaction. Below it is the admin dashboard, where an admin can manage contacts, guides and requests. The names in that picture are made up.',
    ],
  },
  {
    seconds: 150,
    text: [
      'Now I will show the website live. First I search for salary and choose Karnataka. The word salary finds offices that help with work and wages. Next I open the guide on labour rights and show the law and the steps to take.',
      'Then I send a request with made-up details, and I get a reference number. Finally I open the admin dashboard, and the same request is there.',
    ],
    tip: 'Before the talk: start the website, and log in to the admin page in another tab so the password is not typed in front of the class. If the site is not running, click the first screenshot and use the right arrow.',
  },
  {
    seconds: 50,
    text: [
      'I tested the backend with eleven automated tests, and all eleven passed. They check search, form validation, admin login, and that data is still there after a restart.',
      'The directory has seventy-seven records. Sixty-nine were checked against official pages. Eight are demo records that I made up, and each one is clearly labelled as not real. There are also ten rights guides and six national helplines. These tests cover the API, not real users. I have not done a user survey.',
    ],
  },
  {
    seconds: 45,
    text: [
      'My project has clear limits. It is only in English. It runs on my computer and is not deployed online. Also, no lawyer has reviewed the legal content, so it should be used for awareness and not as legal advice.',
      'Next, I would like to add regional languages, starting with Kannada. I would let people track a request using their reference number. I would also add more districts, because district offices are listed for only six places now.',
    ],
  },
  {
    seconds: 45,
    text: [
      'To conclude, free legal aid exists, but people need a simple way to reach it. NyayaSetu brings verified contacts, simple rights guides and a request form together in one place. If you remember only one thing today, remember the number 15100. It is the free national legal aid helpline.',
      'I thank my guide, Dr. Parvathi C, our department and our college for their support. Thank you for listening. I am happy to answer your questions.',
    ],
  },
];
