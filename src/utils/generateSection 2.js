function generateSection() {
  const alphabet = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const randomIndex = Math.floor(Math.random() * alphabet.length);

  return alphabet[randomIndex];
}

export default generateSection;
