export interface University {
  id: number;
  name: string;
  country: string;
  city: string;
  degree: string;
  subject: string;
  qs_ranking: number;
  tuition_usd: number;
  min_ielts: number;
  min_gpa: number;
  deadline: string;
}

export const universities: University[] = [
  { id:1,  name:"University of Manchester",          country:"UK",          city:"Manchester", degree:"Masters",   subject:"Computer Science",       qs_ranking:34,  tuition_usd:28000, min_ielts:6.5, min_gpa:3.0, deadline:"2025-01-31" },
  { id:2,  name:"University of Edinburgh",            country:"UK",          city:"Edinburgh",  degree:"Masters",   subject:"Data Science",           qs_ranking:27,  tuition_usd:32000, min_ielts:6.5, min_gpa:3.2, deadline:"2025-03-01" },
  { id:3,  name:"King's College London",              country:"UK",          city:"London",     degree:"Masters",   subject:"Cybersecurity",          qs_ranking:40,  tuition_usd:35000, min_ielts:7.0, min_gpa:3.3, deadline:"2025-02-15" },
  { id:4,  name:"University of Toronto",              country:"Canada",      city:"Toronto",    degree:"Masters",   subject:"Software Engineering",   qs_ranking:21,  tuition_usd:25000, min_ielts:6.5, min_gpa:3.0, deadline:"2025-01-15" },
  { id:5,  name:"University of British Columbia",     country:"Canada",      city:"Vancouver",  degree:"Masters",   subject:"Computer Science",       qs_ranking:38,  tuition_usd:22000, min_ielts:6.5, min_gpa:3.0, deadline:"2025-12-01" },
  { id:6,  name:"McGill University",                  country:"Canada",      city:"Montreal",   degree:"Bachelors", subject:"Information Technology", qs_ranking:46,  tuition_usd:20000, min_ielts:6.0, min_gpa:2.8, deadline:"2025-01-15" },
  { id:7,  name:"University of Melbourne",            country:"Australia",   city:"Melbourne",  degree:"Masters",   subject:"Artificial Intelligence",qs_ranking:33,  tuition_usd:30000, min_ielts:6.5, min_gpa:3.0, deadline:"2025-10-31" },
  { id:8,  name:"University of Sydney",               country:"Australia",   city:"Sydney",     degree:"Masters",   subject:"Data Science",           qs_ranking:41,  tuition_usd:28000, min_ielts:6.5, min_gpa:3.0, deadline:"2025-10-31" },
  { id:9,  name:"UNSW Sydney",                        country:"Australia",   city:"Sydney",     degree:"Bachelors", subject:"Computer Science",       qs_ranking:45,  tuition_usd:26000, min_ielts:6.5, min_gpa:2.8, deadline:"2025-09-30" },
  { id:10, name:"TU Munich",                          country:"Germany",     city:"Munich",     degree:"Masters",   subject:"Computer Science",       qs_ranking:37,  tuition_usd:1000,  min_ielts:6.5, min_gpa:3.0, deadline:"2025-05-31" },
  { id:11, name:"Heidelberg University",              country:"Germany",     city:"Heidelberg", degree:"Masters",   subject:"Data Science",           qs_ranking:67,  tuition_usd:1500,  min_ielts:6.0, min_gpa:2.8, deadline:"2025-05-15" },
  { id:12, name:"University of Amsterdam",            country:"Netherlands", city:"Amsterdam",  degree:"Masters",   subject:"Artificial Intelligence",qs_ranking:53,  tuition_usd:15000, min_ielts:6.5, min_gpa:3.0, deadline:"2025-02-01" },
  { id:13, name:"Trinity College Dublin",             country:"Ireland",     city:"Dublin",     degree:"Masters",   subject:"Computer Science",       qs_ranking:98,  tuition_usd:18000, min_ielts:6.5, min_gpa:2.8, deadline:"2025-06-30" },
  { id:14, name:"University of Auckland",             country:"New Zealand", city:"Auckland",   degree:"Masters",   subject:"Software Engineering",   qs_ranking:87,  tuition_usd:22000, min_ielts:6.5, min_gpa:3.0, deadline:"2025-11-01" },
  { id:15, name:"Politecnico di Milano",              country:"Italy",       city:"Milan",      degree:"Masters",   subject:"Computer Engineering",   qs_ranking:123, tuition_usd:4000,  min_ielts:6.0, min_gpa:2.7, deadline:"2025-04-30" },
  { id:16, name:"KU Leuven",                          country:"Belgium",     city:"Leuven",     degree:"Masters",   subject:"Cybersecurity",          qs_ranking:74,  tuition_usd:6000,  min_ielts:6.5, min_gpa:3.0, deadline:"2025-03-01" },
  { id:17, name:"University of Groningen",            country:"Netherlands", city:"Groningen",  degree:"Bachelors", subject:"Information Technology", qs_ranking:128, tuition_usd:12000, min_ielts:6.0, min_gpa:2.7, deadline:"2025-05-01" },
  { id:18, name:"Cardiff University",                 country:"UK",          city:"Cardiff",    degree:"Bachelors", subject:"Software Engineering",   qs_ranking:185, tuition_usd:20000, min_ielts:6.0, min_gpa:2.7, deadline:"2025-06-30" },
  { id:19, name:"Queensland University of Technology",country:"Australia",   city:"Brisbane",   degree:"Masters",   subject:"Information Technology", qs_ranking:220, tuition_usd:22000, min_ielts:6.0, min_gpa:2.7, deadline:"2025-11-30" },
  { id:20, name:"University of Ottawa",               country:"Canada",      city:"Ottawa",     degree:"Masters",   subject:"Cybersecurity",          qs_ranking:203, tuition_usd:18000, min_ielts:6.5, min_gpa:2.8, deadline:"2025-02-01" },
];

export const countries = [...new Set(universities.map(u => u.country))].sort();
export const degrees   = [...new Set(universities.map(u => u.degree))].sort();
export const subjects  = [...new Set(universities.map(u => u.subject))].sort();
