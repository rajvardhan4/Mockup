/* Sample data only. Every person here is invented. */
(function () {
  const H = (f, i) => f * 12 + i;
  // id, name, gender, birth year, age, height, city, state, country, education, eduCat, job, jobCat, income (lakh), gotra, manglik, diet, marital, createdBy, look
  const rows = [
    ['SB2087', 'Aarav Somani', 'M', 1996, 30, H(5, 10), 'Jaipur', 'Rajasthan', 'India', 'B.Tech, MBA (Finance)', 'MBA', 'Product Manager', 'Private Service', 28, 'Kashyap', 'No', 'Vegetarian', 'Unmarried', 'Self', { sk: 1, hs: 'side', beard: 1, wear: 'blazer', cl: '#25324a', c2: '#f3f1ea', bg: '#d98f2b' }],
    ['SB2114', 'Vivaan Lahoti', 'M', 1999, 27, H(5, 9), 'Pune', 'Maharashtra', 'India', 'B.Com, CA', 'CA', 'Chartered Accountant', 'Private Service', 18, 'Bhardwaj', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 0, hs: 'short', gl: 1, wear: 'bandi', cl: '#7c2748', c2: '#f5ead2', bg: '#5b9a8b' }],
    ['SB2156', 'Kunal Bajaj', 'M', 1997, 29, H(5, 11), 'Surat', 'Gujarat', 'India', 'BBA, MBA', 'MBA', 'Family textile business', 'Large Business', 45, 'Gautam', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 2, hs: 'short', beard: 1, wear: 'bandi', cl: '#1d5a52', c2: '#f7f2e6', bg: '#cf5a68' }],
    ['SB2203', 'Dev Daga', 'M', 1998, 28, H(5, 8), 'Bengaluru', 'Karnataka', 'India', 'B.E. Computer Science', 'B.E./B.Tech', 'Software Engineer', 'Private Service', 32, 'Vashishtha', 'Yes', 'Vegetarian', 'Unmarried', 'Self', { sk: 1, hs: 'curl', wear: 'kurta', cl: '#3f6fa3', c2: '#e8c15a', bg: '#e8b9a5' }],
    ['SB2241', 'Nikhil Toshniwal', 'M', 1995, 31, H(5, 10), 'Nagpur', 'Maharashtra', 'India', 'MBBS, MD (Medicine)', 'Doctor', 'Doctor, private hospital', 'Private Service', 30, 'Kaushik', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 0, hs: 'side', gl: 1, wear: 'blazer', cl: '#4a4f58', c2: '#dbe8ee', bg: '#7fa36b' }],
    ['SB2278', 'Harsh Malpani', 'M', 2000, 26, H(6, 0), 'Mumbai', 'Maharashtra', 'India', 'B.Des', 'Graduate', 'Startup founder', 'Self Employed', 24, 'Atri', 'No', 'Eggetarian', 'Unmarried', 'Self', { sk: 2, hs: 'curl', beard: 1, wear: 'kurta', cl: '#f1ece0', c2: '#c4124f', bg: '#3f7f86' }],
    ['SB2310', 'Siddharth Inani', 'M', 1993, 33, H(5, 9), 'Delhi', 'Delhi', 'India', 'B.Arch, M.Arch', 'Graduate', 'Architect, own practice', 'Self Employed', 26, 'Bhardwaj', 'Yes', 'Vegetarian', 'Divorcee', 'Self', { sk: 1, hs: 'short', beard: 1, gl: 1, wear: 'blazer', cl: '#5b4636', c2: '#f0e8da', bg: '#b9a3c9' }],
    ['SB2345', 'Yash Chandak', 'M', 1998, 28, H(5, 11), 'London', 'England', 'UK', 'M.S. Data Science', 'Post Graduate', 'Data Scientist', 'Private Service', 70, 'Kashyap', 'No', 'Vegetarian', 'Unmarried', 'Self', { sk: 0, hs: 'side', wear: 'blazer', cl: '#1f2b2e', c2: '#b7d3cf', bg: '#d8a0b4' }],
    ['SB2377', 'Pranav Jaju', 'M', 1996, 30, H(5, 7), 'Bhopal', 'Madhya Pradesh', 'India', 'M.A. Public Policy', 'Post Graduate', 'State civil services', 'Civil Service', 14, 'Gautam', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 2, hs: 'short', wear: 'bandi', cl: '#2c3e66', c2: '#fff7e6', bg: '#e0a23f' }],

    ['SB1042', 'Ananya Kabra', 'F', 2001, 25, H(5, 4), 'Indore', 'Madhya Pradesh', 'India', 'B.Des, Interaction Design', 'Graduate', 'Product Designer', 'Private Service', 16, 'Vatsa', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 0, hs: 'long', wear: 'kurta', cl: '#c4124f', c2: '#f4c04d', bg: '#8fbcb1' }],
    ['SB1105', 'Ishita Baheti', 'F', 2000, 26, H(5, 3), 'Jaipur', 'Rajasthan', 'India', 'B.Com, CA', 'CA', 'Chartered Accountant', 'Private Service', 15, 'Kaushik', 'No', 'Vegetarian', 'Unmarried', 'Self', { sk: 1, hs: 'bun', wear: 'saree', cl: '#0b6b62', c2: '#e2a526', bg: '#e39a8a' }],
    ['SB1138', 'Meera Laddha', 'F', 1998, 28, H(5, 5), 'Ahmedabad', 'Gujarat', 'India', 'MBBS', 'Doctor', 'Doctor, paediatrics', 'Private Service', 20, 'Atri', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 0, hs: 'bob', gl: 1, wear: 'kurta', cl: '#3e5fa8', c2: '#f7ead0', bg: '#d6b24a' }],
    ['SB1172', 'Riddhi Mantri', 'F', 1999, 27, H(5, 6), 'Delhi', 'Delhi', 'India', 'B.A. LL.B.', 'Graduate', 'Corporate lawyer', 'Private Service', 22, 'Bhardwaj', 'Yes', 'Vegetarian', 'Unmarried', 'Self', { sk: 2, hs: 'long', wear: 'blazer', cl: '#3a2340', c2: '#f4ece2', bg: '#7ba7c2' }],
    ['SB1209', 'Kavya Gaggar', 'F', 2002, 24, H(5, 2), 'Kolkata', 'West Bengal', 'India', 'MBA (Marketing)', 'MBA', 'Brand analyst', 'Private Service', 11, 'Gautam', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 1, hs: 'long', wear: 'kurta', cl: '#e2a526', c2: '#7c2748', bg: '#6f8f5b' }],
    ['SB1246', 'Tanvi Sarda', 'F', 1997, 29, H(5, 4), 'Toronto', 'Ontario', 'Canada', 'M.S. Computer Science', 'Post Graduate', 'Software Engineer', 'Private Service', 80, 'Vashishtha', 'No', 'Vegetarian', 'Unmarried', 'Self', { sk: 0, hs: 'bob', wear: 'blazer', cl: '#1d5a52', c2: '#f6d9c9', bg: '#cc7f9c' }],
    ['SB1283', 'Shruti Mundra', 'F', 1996, 30, H(5, 3), 'Kota', 'Rajasthan', 'India', 'M.Sc., B.Ed.', 'Post Graduate', 'School teacher', 'Academic', 7, 'Atri', 'No', 'Vegetarian', 'Divorcee', 'Siblings', { sk: 1, hs: 'bun', wear: 'saree', cl: '#6b4a91', c2: '#e9c46a', bg: '#9db77f' }],
    ['SB1317', 'Nandini Loya', 'F', 2000, 26, H(5, 5), 'Mumbai', 'Maharashtra', 'India', 'BBA, Gemology', 'Graduate', 'Family jewellery business', 'Medium Business', 35, 'Kaushik', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 0, hs: 'long', wear: 'saree', cl: '#b3123f', c2: '#2c2340', bg: '#e6b566' }],

    ['SB2402', 'Raghav Kalani', 'M', 1999, 27, H(5, 11), 'Ahmedabad', 'Gujarat', 'India', 'B.Tech Civil', 'B.E./B.Tech', 'Builds homes with his father', 'Medium Business', 26, 'Kaushik', 'No', 'Vegetarian', 'Unmarried', 'Parents', { sk: 1, hs: 'side', wear: 'kurta', cl: '#e0a23f', c2: '#7c2748', bg: '#6d93b8' }],
    ['SB2438', 'Arjun Mandhana', 'M', 1998, 28, H(5, 10), 'Hyderabad', 'Telangana', 'India', 'MBBS, MS (Ortho)', 'Doctor', 'Orthopaedic surgeon', 'Private Service', 34, 'Atri', 'No', 'Vegetarian', 'Unmarried', 'Self', { sk: 0, hs: 'short', beard: 1, wear: 'blazer', cl: '#2f4a44', c2: '#f2e6d6', bg: '#e39a8a' }],
    ['SB2466', 'Tanmay Bhutada', 'M', 2000, 26, H(5, 9), 'Pune', 'Maharashtra', 'India', 'B.Com, CA', 'CA', 'Chartered Accountant', 'Private Service', 17, 'Gautam', 'No', 'Vegetarian', 'Unmarried', 'Siblings', { sk: 2, hs: 'curl', gl: 1, wear: 'bandi', cl: '#5a55a8', c2: '#f3ecdc', bg: '#9db77f' }],
    ['SB1354', 'Aditi Kalantri', 'F', 1999, 27, H(5, 5), 'Udaipur', 'Rajasthan', 'India', 'B.Arch', 'Graduate', 'Architect', 'Self Employed', 13, 'Vashishtha', 'No', 'Vegetarian', 'Unmarried', 'Self', { sk: 1, hs: 'bob', wear: 'kurta', cl: '#a8641c', c2: '#f7ead0', bg: '#7fb0ad' }]
  ];
  const about = {
    SB1042: 'I design apps for a living and paint on Sundays. I want a home where both of us work, both of us cook, and nobody keeps score.',
    SB2087: 'I build payment products in Jaipur. Early riser, slow traveller, close to my grandparents. Looking for someone who speaks her mind.',
    SB2114: 'Quiet at first, talkative after chai. I run every morning and I am the family’s unofficial tax helpline.',
    SB2156: 'Third generation in our textile business. I travel to Varanasi and Bhagalpur every month to meet weavers.',
    SB2203: 'Backend engineer, tabla player, terrible at small talk but good at listening.',
    SB2241: 'I work long hospital shifts, so weekends are for family, badminton and old Hindi films.',
    SB2278: 'I left a design job to start a furniture studio. We are eleven people now. I like honest conversations.',
    SB2310: 'I restore old havelis. My first marriage ended in 2022 and I am open about it.',
    SB2345: 'In London for four years, home every Diwali. Happy to settle in either country.',
    SB2377: 'My work takes me to small towns and I enjoy it. I read more than I watch.',
    SB1105: 'Audit season has made me very patient. I sing, I drive, and I will always want dessert.',
    SB1138: 'Children’s doctor. I would like a partner who understands odd hours and long phone calls.',
    SB1172: 'I argue for a living, never at home. Trekker, cat person, first-row theatre person.',
    SB1209: 'First job, first salary, first solo trip, all this year. Close to my parents.',
    SB1246: 'In Toronto since my master’s. I cook gatte ki sabzi better than any restaurant here.',
    SB1283: 'I teach physics to teenagers and I love it. I was married briefly and am ready to begin again.',
    SB2402: 'I spend my days on building sites and my evenings on the terrace with a telescope.',
    SB2438: 'I fix bones and I cook on Sundays. Looking for a calm, curious partner.',
    SB2466: 'Numbers by day, stand-up open mics by night. My sister made this profile and she is watching.',
    SB1354: 'I design small homes with big courtyards. I would love to stay close to the lakes.',
    SB1317: 'I learned jewellery design from my dada. I want to take the family shop online.'
  };
  const fathers = { SB1042: 'Rajesh', SB2087: 'Mahesh', SB2114: 'Dinesh', SB2156: 'Ashok', SB2203: 'Suresh', SB2241: 'Prakash', SB2278: 'Anil', SB2310: 'Girish', SB2345: 'Manoj', SB2377: 'Ramesh', SB1105: 'Vinod', SB1138: 'Kamal', SB1172: 'Sanjay', SB1209: 'Pawan', SB1246: 'Deepak', SB1283: 'Gopal', SB1317: 'Kishore', SB2402: 'Naresh', SB2438: 'Satish', SB2466: 'Hemant', SB1354: 'Bharat' };
  const mothers = { SB1042: 'Sunita', SB2087: 'Kavita', SB2114: 'Rekha', SB2156: 'Manju', SB2203: 'Usha', SB2241: 'Sarita', SB2278: 'Neeta', SB2310: 'Asha', SB2345: 'Pooja', SB2377: 'Kiran', SB1105: 'Lata', SB1138: 'Hema', SB1172: 'Seema', SB1209: 'Anita', SB1246: 'Rashmi', SB1283: 'Pushpa', SB1317: 'Jyoti', SB2402: 'Madhu', SB2438: 'Vandana', SB2466: 'Shobha', SB1354: 'Nirmala' };
  const lastSeen = [2, 40, 180, 60 * 20, 15, 5, 60 * 50, 90, 60 * 30];
  const PR = {}, FAM = {}, MEM = {};
  rows.forEach((r, i) => {
    const [id, name, g, by, age, h, city, state, country, edu, eduCat, job, jobCat, inc, gotra, manglik, diet, marital, by2, look] = r;
    const sur = name.split(' ')[1], first = name.split(' ')[0];
    look.g = g;
    const p = PR[id] = {
      id, name, first, sur, g, by, age, h, city, state, country, edu, eduCat, job, jobCat, inc, gotra, manglik, diet, marital, look,
      createdBy: by2, about: about[id], father: fathers[id], mother: mothers[id],
      fJob: ['Business', 'Retired bank officer', 'Textile trader', 'Chartered accountant', 'Business'][i % 5], mJob: ['Homemaker', 'Teacher', 'Homemaker', 'Runs a boutique'][i % 4],
      sibs: ['1 younger brother', '1 elder sister, married', '1 brother, 1 sister', 'Only child'][i % 4],
      fType: i % 3 ? 'Nuclear Family' : 'Joint Family', fStatus: ['Middle Class', 'Above Middle Class', 'Higher Class'][i % 3], fValue: ['Moderate', 'Traditional', 'Liberal'][i % 3],
      drink: i % 6 === 5 ? 'Occasionally' : 'No', smoke: 'No', mt: i % 4 === 2 ? 'Rajasthani' : 'Hindi',
      native: ['Bikaner', 'Nagaur', 'Jodhpur', 'Bhilwara', 'Didwana'][i % 5], dob: `${10 + i} ${['Jan', 'Mar', 'Jun', 'Aug', 'Nov'][i % 5]} ${by}`, tob: `${String(5 + i % 12).padStart(2, '0')}:${i % 2 ? '45' : '10'}`, pob: city === 'London' || city === 'Toronto' ? 'Jaipur' : city,
      seen: lastSeen[i % 9], joined: [3, 40, 12, 90, 6, 1, 150, 20, 60][i % 9], photos: i % 7 === 6 ? 0 : 2 + i % 4, newPhoto: i % 3 === 0, ver: i % 4 !== 3,
      hobbies: [['Painting', 'Cycling', 'Podcasts'], ['Running', 'Filter coffee', 'Chess'], ['Travel', 'Cricket', 'Old films'], ['Tabla', 'Trekking', 'Cooking']][i % 4],
      crit: { a1: g === 'F' ? age : age - 7, a2: g === 'F' ? age + 7 : age + 1, h1: g === 'F' ? 66 : 60, h2: g === 'F' ? 76 : 68, marital: marital === 'Unmarried' ? ['Unmarried'] : ['Unmarried', 'Divorcee'], gotra: true, strict: false, ex: [], diet: 'Vegetarian', nri: true, inc: 0 }
    };
    const m = (k, rel, nm, lk) => { const o = { id: id + ':' + k, pid: id, rel, name: nm + ' ' + sur, first: nm, look: lk }; MEM[o.id] = o; return o; };
    FAM[id] = [
      m('self', 'Self', first, look),
      m('mother', 'Mother', mothers[id], { g: 'F', old: 1, sk: look.sk, hs: 'bun', wear: 'saree', cl: ['#0b6b62', '#7c2748', '#a8641c'][i % 3], c2: '#e2c27a', bg: '#b9cfc8', gl: i % 2 }),
      m('father', 'Father', fathers[id], { g: 'M', old: 1, sk: look.sk, hs: 'short', wear: 'bandi', cl: ['#4b3b34', '#26433f', '#3a3f5c'][i % 3], c2: '#f6f0e2', bg: '#c3cbb4', gl: (i + 1) % 2 })
    ];
  });
  const rohan = { id: 'SB1042:brother', pid: 'SB1042', rel: 'Brother', name: 'Rohan Kabra', first: 'Rohan', look: { g: 'M', sk: 0, hs: 'curl', wear: 'kurta', cl: '#4d5fa8', c2: '#f0ead8', bg: '#cfd3ea' } };
  MEM[rohan.id] = rohan; FAM.SB1042.push(rohan);

  MEM['team:admin'] = { id: 'team:admin', pid: 'team', rel: 'Team', name: 'Mahesh Milan team', first: 'Mahesh Milan team' };

  window.PR = PR; window.FAM = FAM; window.MEM = MEM;
  window.ACCOUNTS = ['SB1042', 'SB2087', 'SB1105'];
  PR.SB1105.father = PR.SB1105.mother = null; // did not share parents' names
  window.SURNAMES = [...new Set(Object.values(PR).map(p => p.sur))].sort();
  window.CATS = [
    ['Doctors', 'डॉक्टर', p => p.eduCat === 'Doctor'], ['Engineers', 'इंजीनियर', p => /Engineer|Data/.test(p.job)], ['MBA', 'एमबीए', p => p.eduCat === 'MBA'], ['CA, CS', 'सीए, सीएस', p => p.eduCat === 'CA'],
    ['In business', 'व्यापार', p => /Business|Self/.test(p.jobCat)], ['In service', 'नौकरी', p => /Service/.test(p.jobCat)], ['Manglik', 'मांगलिक', p => p.manglik === 'Yes'], ['Remarriage', 'पुनर्विवाह', p => p.marital !== 'Unmarried'], ['NRI', 'एनआरआई', p => p.country !== 'India']
  ];
  window.ADDONS = [
    ['rooms', 'Chat rooms', 'Person (both families), just the couple, or only the parents. Parents cannot read the couple’s room.'],
    ['vote', 'Family opinion', 'Each family member votes on a profile. When a parent accepts an interest, the candidate must also say yes.'],
    ['meet', 'Plan a meeting', 'Propose a call or a visit inside the chat. The other family confirms or suggests a new time.'],
    ['compare', 'Compare profiles', 'Put two or three profiles side by side.'],
    ['voice', 'Listen and speak', 'Hear any message read aloud, or send a voice note.'],
    ['blur', 'Photo privacy', 'Photos stay blurred until an interest is accepted.']
  ];
  window.FAQS = [
    ['How does the other family know who is writing?', 'Every family member has their own login on the same Profile ID. The name and relation come from that login, so nobody can write as someone else.'],
    ['Can my parents read my private chat?', 'No. Messages in “Just us two” are visible only to the two candidates. Parents can see their own room and the shared room.'],
    ['What is an interest?', 'It tells the other family you would like to take things forward. They can accept or decline. Sending one is free.'],
    ['What are reverse matches?', 'Profiles whose partner criteria you fit. They are already looking for someone like you, so they reply more often.'],
    ['How many contact details can I view?', 'Premium members can view 50 a month. The count resets on the first of every month.'],
    ['Will membership renew by itself?', 'No. Nothing is charged unless you choose to renew.']
  ];
  window.STORIES = [
    ['Prachi and Mohit', 'Bhilwara, married February 2026', 'His mother wrote first, then mine, and we joined the chat a week later. By then the mothers had already agreed on the menu.'],
    ['Sneha and Abhishek', 'Pune, married November 2025', 'We used the couple’s room for a month before anyone booked a train ticket. That made the first meeting easy.'],
    ['Garima and Rahul', 'Jodhpur and Dubai, married June 2025', 'Papa sent the interest. I said yes on my phone from the office. That was the whole beginning.']
  ];
})();
