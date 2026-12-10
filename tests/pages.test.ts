import { testUri } from "./utils.ts";

testUri("/", {
  match: ["Peter Lyons", "personal", "Bands", "Oberlin", "Creative Commons"],
  selectors: ["main", "body > header", "nav.menu", "button.open-nav", "footer nav", ".license"]
});
testUri("/bands/", { match: ["Gora Gora Orkestar"] });
testUri("/favorites/", { match: ["Imogen"] });
testUri("/oberlin/", { match: ["Denisov"] });
testUri("/persblog/2007/10/hometown-dracula", { match: ["Sighisoara"] });
testUri("/favicon.ico");
testUri("/favicon.png");
testUri("/humans.txt", { match: ["Netlify"] });
testUri("/rss.xml", { match: ["The Stretch of Vitality"] });
