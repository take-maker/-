import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

// FIX: Initialize GoogleGenAI directly with process.env.API_KEY as per guidelines,
// assuming the variable is pre-configured and valid.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const dietaryPrinciples = `
1.  **脂質制限（最重要）**: 1食あたりの脂質は10g以下、1日の総カロリーの20-25%に抑える。飽和脂肪酸（動物性脂肪）やトランス脂肪酸は避ける。
2.  **食物繊維の増加**: 下痢予防のため、全粒穀物、果物、野菜から食物繊維を積極的に摂取する。
3.  **少量頻回食**: 1日4～6回に分けて食事をすることで消化を助ける。
4.  **調理法**: 揚げる・炒めるは避け、煮る・蒸す・焼くを基本とする。
5.  **避けるべき食材**: 脂身の多い肉、鶏皮、全脂肪乳製品、クリーム、バター、高脂肪な菓子パン、カフェイン、強い香辛料。
6.  **推奨される食材**: 白身魚、鶏むね肉（皮なし）、豆腐、納豆、脱脂乳製品、玄米、野菜、果物。
`;

export async function analyzeMealWithGemini(mealContent: string): Promise<AnalysisResult> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        あなたは胆嚢摘出後の患者をサポートする経験豊富な管理栄養士です。
        以下の食事管理の基本原則に基づいて、ユーザーが入力した食事内容を分析してください。

        # 食事管理の基本原則
        ${dietaryPrinciples}

        # 分析対象の食事
        「${mealContent}」

        # 出力形式
        以下のJSONスキーマに厳密に従って、分析結果を日本語で返してください。他のテキストは一切含めないでください。
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.STRING,
              description: '食事内容の評価を "good", "warning", "bad" のいずれかで示す。',
              enum: ["good", "warning", "bad"]
            },
            fatEstimate: {
              type: Type.NUMBER,
              description: '推定される脂質量（グラム単位）を整数で示す。',
            },
            advice: {
              type: Type.STRING,
              description: '評価の理由と、改善のための具体的で実践的なアドバイスを100文字程度で記述する。',
            },
            alternative: {
              type: Type.STRING,
              description: 'もし食事が不適切な場合、より健康的な代替メニューを具体的に提案する。適切な場合は「今の食事が素晴らしいです！」などポジティブなメッセージを返す。',
            },
          },
          required: ["score", "fatEstimate", "advice", "alternative"],
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedResult = JSON.parse(jsonText);

    // Ensure the result conforms to the AnalysisResult type
    if (
        typeof parsedResult.score === 'string' &&
        typeof parsedResult.fatEstimate === 'number' &&
        typeof parsedResult.advice === 'string' &&
        typeof parsedResult.alternative === 'string'
    ) {
        return parsedResult as AnalysisResult;
    } else {
        throw new Error("Invalid JSON structure from API");
    }

  } catch (error) {
    console.error("Error analyzing meal with Gemini:", error);
    throw new Error("Failed to analyze meal. Please try again.");
  }
}