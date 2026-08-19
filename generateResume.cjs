const fs = require("fs");
const path = require("path");

const content = `%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /Resources <<
    /Font <<
      /F1 4 0 R
      /F2 5 0 R
    >>
  >>
  /MediaBox [0 0 595.28 841.89]
  /Contents 6 0 R
>>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
6 0 obj
<< /Length 1350 >>
stream
BT
/F1 22 Tf
50 790 Td
(Het Bhut) Tj
/F2 10 Tf
0 -18 Td
(+91-7861900411  |  hetpatel3044@gmail.com  |  Rajkot, Gujarat) Tj

/F1 13 Tf
0 -30 Td
(Career Objective) Tj
/F2 9.5 Tf
0 -15 Td
(Motivated BCA student with hands-on experience as a Flutter Developer Intern and a strong foundation) Tj
0 -13 Td
(in web and mobile application development. Seeking an opportunity to contribute to innovative projects.) Tj

/F1 13 Tf
0 -26 Td
(Education) Tj
/F1 10 Tf
0 -16 Td
(Bachelor of Computer Application (BCA) - 2023 to 2026) Tj
/F2 9.5 Tf
0 -13 Td
(Darshan University, Rajkot - CGPA: 7.78) Tj
/F1 10 Tf
0 -15 Td
(Higher Secondary Certificate (HSC-2023) - 70% | SSC (2021) - 76%) Tj
/F2 9.5 Tf
0 -13 Td
(Uma Vidhya Sankul) Tj

/F1 13 Tf
0 -26 Td
(Internship & Work Experience) Tj
/F1 10 Tf
0 -16 Td
(Flutter Developer Intern  -  King Technology, Rajkot) Tj
/F2 9 Tf
0 -13 Td
(December 2025 - June 2026) Tj
0 -13 Td
(- Completed a 6-month internship as a Flutter Developer Intern.) Tj
0 -13 Td
(- Worked on real-world mobile application development and project implementation in Flutter & Dart.) Tj
0 -13 Td
(- Gained hands-on experience in Flutter, Dart, UI development, and application workflows.) Tj
0 -13 Td
(- Collaborated with team members and enhanced problem-solving and software development skills.) Tj

/F1 10 Tf
0 -18 Td
(Freelance Flutter & Mobile Developer) Tj
/F2 9 Tf
0 -13 Td
(- Building custom mobile UI, Firebase integration, and REST API connected applications.) Tj

/F1 13 Tf
0 -26 Td
(Key Projects) Tj
/F1 10 Tf
0 -15 Td
(1. Matrimony Mobile App (Flutter, Dart, SQLite)) Tj
/F2 9 Tf
0 -12 Td
(User registration, matchmaking profile filters, favorites, and local SQLite data management.) Tj
/F1 10 Tf
0 -15 Td
(2. Text Sharing Application (Flutter, Firebase, Dart)) Tj
/F2 9 Tf
0 -12 Td
(Real-time cross-device text sharing with Firebase instant sync and secure communication.) Tj
/F1 10 Tf
0 -15 Td
(3. Movie Watchlist & Discovery App (Flutter, REST APIs, Hive)) Tj
/F2 9 Tf
0 -12 Td
(Movie catalog, ratings, trailers, and personal offline watchlist tracking.) Tj
/F1 10 Tf
0 -15 Td
(4. Restaurant Management Website (React, Node.js, Express, MySQL)) Tj
/F2 9 Tf
0 -12 Td
(Full-stack web application for menu, orders, customer records, and role-based auth.) Tj

/F1 13 Tf
0 -24 Td
(Technical Skills) Tj
/F2 9.5 Tf
0 -14 Td
(Languages: Dart, C, Python, Java, JavaScript  |  Frameworks: Flutter, React.js) Tj
0 -13 Td
(Databases: MySQL, SQLite, Cloud Firestore, MSSQL  |  Tools: Git, GitHub, VS Code, Postman) Tj
ET
endstream
endobj
xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000262 00000 n 
0000000346 00000 n 
0000000425 00000 n 
trailer
<< /Size 7 /Root 1 0 R >>
startxref
1750
%%EOF
`;

const pubDir = path.join(__dirname, "public");
fs.writeFileSync(path.join(pubDir, "resume.pdf"), content);
fs.writeFileSync(path.join(pubDir, "Het_Bhut_Resume.pdf"), content);
console.log("Generated resume.pdf successfully in public folder!");
