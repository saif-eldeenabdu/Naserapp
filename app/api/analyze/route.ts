import { NextRequest, NextResponse } from "next/server";
import { BiasAnalysis } from "@/lib/types";

function generateMockAnalysis(sourceMaterial: string, authorName: string): BiasAnalysis {
  const seed = (authorName + sourceMaterial).length % 100;
  const biasScore = Math.min(95, Math.max(5, (seed * 7 + 23) % 100));

  let biasLevel: BiasAnalysis["biasLevel"];
  if (biasScore < 25) biasLevel = "Low";
  else if (biasScore < 50) biasLevel = "Moderate";
  else if (biasScore < 75) biasLevel = "High";
  else biasLevel = "Very High";

  const affiliationSets: string[][] = [
    ["Progressive Policy Institute", "Democratic National Committee", "MSNBC Contributor"],
    ["Heritage Foundation", "American Enterprise Institute", "Fox News Analyst"],
    ["Reuters Institute", "Poynter Institute", "AP Stylebook Board"],
    ["Brookings Institution", "Council on Foreign Relations", "The Atlantic"],
    ["Cato Institute", "Reason Foundation", "Libertarian National Committee"],
  ];

  const affiliations = affiliationSets[seed % affiliationSets.length];

  const historicalContexts = [
    `${authorName} has a documented history of writing that aligns with center-left perspectives. Their previous work includes coverage of climate policy, social justice, and economic inequality. Past articles show a consistent framing that emphasizes systemic issues over individual responsibility.`,
    `${authorName} is affiliated with several right-leaning think tanks and has historically promoted free-market solutions. Their writing background includes economic commentary, deregulation advocacy, and skepticism of government intervention programs.`,
    `${authorName} has an established career as a neutral investigative journalist with bylines in major international publications. Their historical work demonstrates adherence to fact-checking standards, though occasional editorial framing choices have drawn criticism from both political sides.`,
    `${authorName}'s background includes academic research in political science and a transition to opinion journalism. Their historical writings show evolution from moderate positions to more pronounced ideological stances over the past five years.`,
  ];

  const historicalContext = historicalContexts[seed % historicalContexts.length];

  const politicalBiasOptions = [
    "The language choices in this piece strongly suggest a left-leaning political perspective. Loaded terms such as 'marginalized communities' and 'systemic barriers' appear frequently without qualification.",
    "Analysis reveals right-leaning political framing. The text emphasizes individual freedom, critiques of regulatory overreach, and positive treatment of market-based solutions.",
    "Political bias appears minimal. The article presents multiple perspectives and cites sources from across the political spectrum, though subtle framing choices lean slightly progressive.",
    "Moderate political bias detected. The source material favors establishment narratives and avoids challenging prevailing mainstream consensus on several key claims.",
  ];

  const credibilityOptions = [
    "Source credibility is questionable. Several key claims lack citations, and the article relies heavily on anecdotal evidence and opinion-based assertions.",
    "Source credibility is moderate. Primary claims are supported by data, though some statistics are drawn from partisan research organizations without disclosure.",
    "Source credibility is high. The article cites peer-reviewed research, government data, and on-record expert interviews. Methodology is transparent.",
    "Source credibility is low to moderate. The author conflates correlation with causation in two key arguments and omits contradictory data points.",
  ];

  const languageOptions = [
    "Emotionally charged language detected throughout. Words like 'devastating,' 'crisis,' and 'urgent threat' appear disproportionately and may manipulate reader sentiment.",
    "Language is largely neutral and factual, with occasional use of persuasive rhetoric in concluding paragraphs. Passive voice is used strategically to obscure agency.",
    "Sensationalist headline framing contrasts with more measured body text. Clickbait elements detected in opening and closing hooks.",
    "Language analysis indicates measured, professional tone overall. Minor use of loaded terminology in two sections, consistent with opinion journalism standards.",
  ];

  const accuracyOptions = [
    "Two factual claims could not be independently verified. One statistic cited appears to originate from a retracted study. Recommend cross-referencing with primary sources.",
    "Factual accuracy appears high based on verifiable claims. Events and quotes are accurately attributed, though context is selectively presented.",
    "Mixed factual accuracy. Core facts are correct, but selective omission of countervailing evidence creates a misleading overall picture.",
    "Factual claims are accurate but presented in a sequence designed to lead the reader to a predetermined conclusion. No outright falsehoods detected.",
  ];

  const summaries = [
    `This ${biasLevel.toLowerCase()} bias analysis of content attributed to ${authorName} reveals a pattern consistent with their established editorial perspective. Readers should seek corroborating sources from opposing viewpoints before forming conclusions.`,
    `The analysis indicates a ${biasLevel.toLowerCase()} level of potential bias (${biasScore}%). While the source material contains verifiable facts, the framing, language choices, and selective evidence presentation suggest readers exercise critical evaluation.`,
    `${authorName}'s piece demonstrates ${biasLevel.toLowerCase()} bias characteristics. The bias score of ${biasScore}% reflects identified patterns in source selection, language tone, and historical alignment with specific institutional perspectives.`,
  ];

  return {
    biasScore,
    biasLevel,
    affiliations,
    historicalContext,
    detailedAnalysis: {
      politicalBias: politicalBiasOptions[seed % politicalBiasOptions.length],
      sourceCredibility: credibilityOptions[seed % credibilityOptions.length],
      languageAnalysis: languageOptions[seed % languageOptions.length],
      factualAccuracy: accuracyOptions[seed % accuracyOptions.length],
    },
    summary: summaries[seed % summaries.length],
    analyzedAt: new Date().toISOString(),
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sourceMaterial, authorName } = body as {
      sourceMaterial: string;
      authorName: string;
    };

    if (!sourceMaterial || !authorName) {
      return NextResponse.json(
        { error: "Both sourceMaterial and authorName are required." },
        { status: 400 }
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const analysis = generateMockAnalysis(sourceMaterial, authorName);

    return NextResponse.json({ analysis }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error during analysis." },
      { status: 500 }
    );
  }
}
