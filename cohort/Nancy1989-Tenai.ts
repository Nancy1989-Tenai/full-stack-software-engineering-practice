interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Nancy Tenai",
  location: "Turkana, Kenya",
  goals: ["Learn TypeScript", "Build full-stack apps"],
  githubUrl: "https://github.com/Nancy1989-Tenai",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(" and ")}.`;
}

console.log(introduce(me));