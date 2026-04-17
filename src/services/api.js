// domains
const domains = [
  { _id: "1", name: "Explore All", tag: "Recommended", isActive: true },
  { _id: "2", name: "Computer Science", tag: "Popular", isActive: true },
  { _id: "3", name: "Management", tag: "Student", isActive: true },
  { _id: "4", name: "Commerce", tag: "Student", isActive: true },
  { _id: "5", name: "Art & Science", tag: "Student", isActive: true },
  { _id: "6", name: "//change text", tag: "Student", isActive: true },
]

// internships
const internships = [
  {
    _id: "i1",
    title: "Frontend Developer Internship",
    description: "Work on React projects",
    durationInDays: 30,
    pricing: 1999,
    category: "2",
  },
]

// functions 
export const getDomains = async () => {
  return domains
}

export const getInternships = async (domainId) => {
  if (domainId === "1") return internships
  return internships.filter((i) => i.category === domainId)
}

