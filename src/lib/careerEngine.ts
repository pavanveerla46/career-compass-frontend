// Career suggestion engine based on answer patterns

interface CareerMatch {
  career: string;
  score: number;
  reason: string;
}

const careerProfiles: Record<string, { keywords: string[]; description: string }> = {
  "Software Engineer": {
    keywords: ["Solving puzzles and problems", "Computer Science", "Alone with deep focus", "Innovation and discovery", "Logical thinking", "Technical/Engineering problems", "In a tech company", "I stay calm and analytical", "Tinker with gadgets or code", "Continuous learning", "Very comfortable - I love tech", "I lead by example", "Not very important", "Mostly data", "Trial and error"],
    description: "Your analytical mindset, love for problem-solving, and comfort with technology make you a natural fit for software engineering. You thrive in focused environments and enjoy continuous learning — key traits for a successful tech career."
  },
  "Doctor / Medical Professional": {
    keywords: ["Helping and teaching others", "Science", "In a team collaborating", "Making a difference in society", "Empathy and listening", "Human/Social problems", "In a hospital or clinic", "I talk it out with others", "Read books or articles", "Work-life balance", "Somewhat comfortable", "I inspire and motivate", "Somewhat important", "More people than data", "Reading and researching"],
    description: "Your empathy, passion for science, and desire to make a real difference in people's lives align perfectly with medicine. You have the patience and dedication needed to help others heal."
  },
  "Graphic Designer / Creative Director": {
    keywords: ["Creating art or designs", "Literature & Languages", "In a creative studio", "Creative expression", "Artistic creativity", "Design/Aesthetic problems", "In a creative agency", "I get creative to find solutions", "Draw, paint, or make music", "Recognition and fame", "Neutral", "I collaborate as equals", "Extremely important", "Mostly people", "Watching demonstrations"],
    description: "Your strong artistic instincts, creative problem-solving, and passion for visual expression make you ideal for a design career. You see the world through a creative lens and can transform ideas into compelling visuals."
  },
  "Teacher / Education Professional": {
    keywords: ["Helping and teaching others", "Literature & Languages", "In a team collaborating", "Making a difference in society", "Communication and writing", "Human/Social problems", "In a school or university", "I talk it out with others", "Volunteer or help others", "Making an impact", "Somewhat comfortable", "I inspire and motivate", "Somewhat important", "Mostly people", "Group discussions"],
    description: "Your natural ability to communicate, inspire, and connect with people makes teaching your calling. You find fulfillment in shaping minds and making a lasting impact on society through education."
  },
  "Entrepreneur / Business Owner": {
    keywords: ["Solving puzzles and problems", "Social Studies", "Leading and managing others", "Financial success", "Communication and writing", "Business/Financial problems", "Running my own business", "I plan and organize my way out", "Read books or articles", "High salary", "Somewhat comfortable", "I plan and strategize", "Very important", "Equal balance", "Trial and error"],
    description: "Your leadership drive, strategic thinking, and ambition for financial success combined with your problem-solving skills make entrepreneurship your ideal path. You're a natural leader who creates opportunities."
  },
  "Data Scientist / Analyst": {
    keywords: ["Analyzing data and numbers", "Mathematics", "Alone with deep focus", "Innovation and discovery", "Logical thinking", "Scientific/Research problems", "In a tech company", "I stay calm and analytical", "Read books or articles", "Continuous learning", "Very comfortable - I love tech", "I lead by example", "Not important at all", "Mostly data", "Reading and researching"],
    description: "Your love for numbers, analytical thinking, and passion for discovering patterns in data make data science a perfect career. You have the rare ability to turn complex information into actionable insights."
  },
  "Civil / Mechanical Engineer": {
    keywords: ["Building or fixing things", "Mathematics", "Outdoors or in the field", "Innovation and discovery", "Physical coordination", "Technical/Engineering problems", "Running my own business", "I take physical action", "Tinker with gadgets or code", "Job stability and security", "Somewhat comfortable", "I lead by example", "Not very important", "More data than people", "Hands-on practice"],
    description: "Your hands-on nature, strong mathematical foundation, and love for building things make engineering your ideal career. You have the practical skills and innovative mindset to design solutions that shape the physical world."
  },
  "Psychologist / Counselor": {
    keywords: ["Helping and teaching others", "Social Studies", "In a team collaborating", "Making a difference in society", "Empathy and listening", "Human/Social problems", "In a hospital or clinic", "I talk it out with others", "Volunteer or help others", "Making an impact", "I only use tech when necessary", "I inspire and motivate", "Somewhat important", "Mostly people", "Group discussions"],
    description: "Your deep empathy, excellent listening skills, and genuine desire to understand and help others make psychology a natural career choice. You have the emotional intelligence to guide people through their challenges."
  },
  "Sports Coach / Physical Trainer": {
    keywords: ["Building or fixing things", "Science", "Outdoors or in the field", "Making a difference in society", "Physical coordination", "Human/Social problems", "Running my own business", "I take physical action", "Play sports or outdoor activities", "Work-life balance", "I only use tech when necessary", "I inspire and motivate", "Not very important", "Mostly people", "Hands-on practice"],
    description: "Your physical energy, love for outdoor activities, and natural ability to motivate others make sports coaching an ideal career. You combine physical expertise with people skills to help others achieve their best."
  },
  "Journalist / Content Writer": {
    keywords: ["Creating art or designs", "Literature & Languages", "Alone with deep focus", "Creative expression", "Communication and writing", "Human/Social problems", "In a creative agency", "I get creative to find solutions", "Read books or articles", "Recognition and fame", "Somewhat comfortable", "I collaborate as equals", "Very important", "More people than data", "Reading and researching"],
    description: "Your strong communication skills, creative expression, and curiosity about the world make journalism or content writing perfect for you. You have the storytelling ability to inform, inspire, and influence through words."
  }
};

export function suggestCareer(answers: Record<string, string>): { career: string; reason: string } {
  const answerValues = Object.values(answers);
  
  const matches: CareerMatch[] = Object.entries(careerProfiles).map(([career, profile]) => {
    const score = answerValues.reduce((count, answer) => {
      return count + (profile.keywords.includes(answer) ? 1 : 0);
    }, 0);
    return { career, score, reason: profile.description };
  });

  matches.sort((a, b) => b.score - a.score);
  
  const best = matches[0];
  
  if (best.score === 0) {
    return {
      career: "Multidisciplinary Professional",
      reason: "Your diverse interests and unique combination of skills suggest you'd thrive in a multidisciplinary role. Consider fields like project management, consulting, or UX research where you can combine multiple skills and interests."
    };
  }

  return { career: best.career, reason: best.reason };
}
