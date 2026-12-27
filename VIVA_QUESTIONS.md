# Viva questions

Short answers in simple English. Say them in your own words.

**1. What does your project do?**
It helps people in India find free legal aid contacts and understand common legal rights in simple English. It also has a request form and an admin dashboard. It is a student prototype for awareness.

**2. How is it different from the Government's Nyaya Setu?**
The Government's Nyaya Setu is an official AI chatbot on WhatsApp that gives legal information. Mine is a website with a searchable directory, written guides and a demo request form. It has no chatbot and no connection to the Government. Only the names are similar.

**3. Does your website give legal advice?**
No. It gives general information and shows where to get help. This disclaimer is on the website. For advice, a person should speak to a lawyer or call 15100.

**4. How did you verify the contacts?**
69 records were checked against official pages, mainly NALSA and State Legal Services Authority websites, on 27 December 2026. Each one shows its source link and the date. The other 8 are made up and labelled "Demo record, not real". Phone numbers can change, so they need checking again from time to time. I did not call the numbers.

**5. Why did you choose SQLite?**
It stores everything in one file and needs no separate database server, so the project is easy to set up and show. It suits a small project on one computer. For many users writing data at the same time, I would consider PostgreSQL.

**6. How are passwords protected?**
The admin password is never stored as plain text. It is stored as a salted scrypt hash, which cannot be turned back into the password in any practical way. Login attempts are also limited to 10 in 15 minutes.

**7. How does the admin stay logged in safely?**
After login, the server gives the browser a random token in a cookie. JavaScript cannot read this cookie, and other websites cannot use it. The database keeps only a hash of the token, and the session expires.

**8. Why did you not use AI?**
In law, a wrong answer can harm someone, and an AI can give wrong answers confidently. I wanted every guide to show its source. AI would also need extra cost, internet access and careful testing. The website itself has no AI feature.

**9. Did you use AI tools to build the project?**
Yes. I used Claude Code, an AI coding assistant, to help build it. I should be able to explain how each part works.

**10. What happens when someone submits a request?**
The server checks every field, saves the request in SQLite and gives a reference number. The admin can then see it, change its status and add notes. It is not sent to a lawyer or any authority, and the website says so.

**11. How does the search work?**
It looks for each word in the name, place, description, service type and legal category. Categories have hidden keywords, so an everyday word like "salary" finds services for work and wages. Results can also be filtered by state, district, category and type.

**12. How do you prevent SQL injection?**
User input is never joined into the SQL text. It is passed separately as a parameter, so the database treats it as data and not as a command. Zod also checks the input first.

**13. What did you test?**
There are 11 automated API tests, and all 11 passed. They cover search, form validation, admin login, adding, editing and deleting records, and data staying after a restart. There are no automated frontend tests in the project, and I have not done a user survey.

**14. What are the main limitations?**
It is only in English, it is not deployed online, and no lawyer has reviewed the content. District offices are listed for only 6 places. 20 of the 69 verified records have no phone number. Some laws were cited without reading the full Act, and these are listed in PROJECT_FACTS.md.

**15. What would you improve next?**
First, a review of the content by a lawyer. Then regional languages such as Kannada, request tracking by reference number, and more districts. Before putting it online, I would add HTTPS and stronger protection for personal data.
