// One line, full refund.
//
// A renewal notice usually asks for patience. This one asks for
// the money back instead, in a single sentence with nothing spare:
// the tenure, the empty login count, the amount, and the terms
// under which the relationship can continue into another year.

type RenewalCase = {
  tenure: string;
  usage: string;
  addressee: string;
  remedy: string;
  condition: string;
};

const renewal: RenewalCase = {
  tenure: "Four years paid",
  usage: "0 logins on this renewal",
  addressee: "Director",
  remedy: "refund the $588 in full and keep me for year five",
  condition: "I pay for software, not souvenirs",
};

function composeRequest(c: RenewalCase): string {
  // Evidence, then the ask, then the principle — one sentence total.
  const evidence = [c.tenure, c.usage, c.addressee].join(", ");
  const sentence = `${evidence} — ${c.remedy}; ${c.condition}.`;

  // The bounty gate is exact: one line, 139 characters, no padding.
  if (sentence.length !== 139 || sentence.includes("\n")) {
    throw new Error(`entry gate failed: ${sentence.length} characters`);
  }
  return sentence;
}

const entry: string = composeRequest(renewal);
console.log(entry);
