export const subjects = [
  [
    "23CI71",
    "Multicore Architecture and Programming",
    "01-Multicore",
    "cpu",
    "blue",
  ],
  [
    "23CI72",
    "Prompt Engineering for Generative AI",
    "02-Prompt-Engineering",
    "terminal",
    "purple",
  ],
  [
    "23CIE734",
    "AI Ethics and Sustainability",
    "03-AI-Ethics",
    "scale",
    "green",
  ],
  [
    "23ADOE05",
    "Essentials of Quantum Computing",
    "04-Quantum-Computing",
    "atom",
    "orange",
  ],
  [
    "23BTOE02",
    "Food Science and Technology",
    "05-Food-Science",
    "flask",
    "rose",
  ],
].map(([code, name, folder, icon, color]) => {
  const slug = folder.slice(3).toLowerCase(),
    url = "#/subject/" + slug;
  return {
    code,
    name,
    folder,
    icon,
    color,
    slug,
    url,
    units: ["I", "II", "III", "IV", "V"].map((roman, i) => ({
      roman,
      n: i + 1,
      path: `content/${folder}/unit-${i + 1}.md`,
      url: url + "/unit/" + (i + 1),
    })),
  };
});
