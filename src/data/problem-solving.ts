export interface ProblemSolvingProfile {
  platform: string;
  url: string;
  solved?: number;
  rank?: string;
  rating?: number;
  icon: string;
}

// TODO: Replace with actual competitive programming profile data
export const problemSolvingProfiles: ProblemSolvingProfile[] = [
  {
    platform: "LeetCode",
    url: "https://leetcode.com/u/mdsiamkazi/",
    solved: 106,
    rank: "Top 20%",
    icon: "leetcode",
  },
  {
    platform: "Codeforces",
    url: "https://codeforces.com/profile/mdsiamkazi",
    rating: 780,
    rank: "Newbie",
    icon: "codeforces",
  },
//   {
//     platform: "HackerRank",
//     url: "https://hackerrank.com/TODO",
//     solved: 80,
//     rank: "Gold Badge",
//     icon: "hackerrank",
//   },
];