const languages = [
  { id: "tagalog", label: "Tagalog" },
  { id: "ilocano", label: "Ilocano" },
  { id: "kapampangan", label: "Kapampangan" },
];

const dictionary = [
  {
    key: "hello",
    tagalog: "kumusta",
    ilocano: "kumusta",
    kapampangan: "kumusta",
  },
  {
    key: "thank you",
    tagalog: "salamat",
    ilocano: "agyamanak",
    kapampangan: "dakal a salamat",
  },
  {
    key: "good morning",
    tagalog: "magandang umaga",
    ilocano: "naimbag a bigat",
    kapampangan: "mayap a abak",
  },
  {
    key: "good evening",
    tagalog: "magandang gabi",
    ilocano: "naimbag a rabii",
    kapampangan: "mayap a bengi",
  },
  {
    key: "how are you",
    tagalog: "kumusta ka",
    ilocano: "kumusta ka",
    kapampangan: "komusta ka",
  },
  {
    key: "yes",
    tagalog: "oo",
    ilocano: "wen",
    kapampangan: "wa",
  },
  {
    key: "no",
    tagalog: "hindi",
    ilocano: "haan",
    kapampangan: "aliwa",
  },
  {
    key: "please",
    tagalog: "pakiusap",
    ilocano: "pangngaasi",
    kapampangan: "pakisabi",
  },
  {
    key: "water",
    tagalog: "tubig",
    ilocano: "danum",
    kapampangan: "danum",
  },
  {
    key: "food",
    tagalog: "pagkain",
    ilocano: "mangan",
    kapampangan: "kakanan",
  },
  {
    key: "friend",
    tagalog: "kaibigan",
    ilocano: "gayyem",
    kapampangan: "gugui",
  },
];

const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const sourceText = document.getElementById("sourceText");
const targetText = document.getElementById("targetText");
const translateBtn = document.getElementById("translateBtn");
const clearBtn = document.getElementById("clearBtn");
const swapBtn = document.getElementById("swapBtn");
const status = document.getElementById("status");
const dictionaryList = document.getElementById("dictionaryList");

const normalize = (value) => value.trim().toLowerCase();

const populateLanguages = () => {
  languages.forEach((language) => {
    const option = document.createElement("option");
    option.value = language.id;
    option.textContent = language.label;
    sourceLang.appendChild(option.cloneNode(true));
    targetLang.appendChild(option);
  });

  sourceLang.value = "tagalog";
  targetLang.value = "ilocano";
};

const buildReverseLookup = () => {
  const lookup = {};

  dictionary.forEach((entry) => {
    languages.forEach((language) => {
      const term = normalize(entry[language.id]);
      if (!lookup[language.id]) {
        lookup[language.id] = {};
      }
      lookup[language.id][term] = entry;
    });
  });

  return lookup;
};

const reverseLookup = buildReverseLookup();

const translate = () => {
  const from = sourceLang.value;
  const to = targetLang.value;
  const input = normalize(sourceText.value);

  if (!input) {
    status.textContent = "Enter a word or phrase to translate.";
    targetText.value = "";
    return;
  }

  const entry = reverseLookup[from]?.[input];
  if (!entry) {
    status.textContent =
      "No matching entry. Try a different phrase from the prototype list.";
    targetText.value = "";
    return;
  }

  targetText.value = entry[to];
  status.textContent = `Translated "${entry[from]}" to ${
    languages.find((language) => language.id === to)?.label
  }.`;
};

const renderDictionary = () => {
  dictionaryList.innerHTML = "";
  dictionary.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "dictionary-card";

    const title = document.createElement("h3");
    title.textContent = entry.key;

    const detail = document.createElement("p");
    detail.innerHTML = languages
      .map(
        (language) =>
          `<strong>${language.label}:</strong> ${entry[language.id]}`
      )
      .join("<br />");

    card.appendChild(title);
    card.appendChild(detail);
    dictionaryList.appendChild(card);
  });
};

translateBtn.addEventListener("click", translate);
clearBtn.addEventListener("click", () => {
  sourceText.value = "";
  targetText.value = "";
  status.textContent = "Cleared.";
});

swapBtn.addEventListener("click", () => {
  const from = sourceLang.value;
  sourceLang.value = targetLang.value;
  targetLang.value = from;
  translate();
});

populateLanguages();
renderDictionary();
