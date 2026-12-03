function greet(site: string): string {
  return "Auditing " + site;
}

const sites = ["tsartlip.com", "stzuminus.com"];
const first = sites[0];

if (first === undefined) {
  console.log("No sites in the list");
} else {
  console.log(greet(first));
}
