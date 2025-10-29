import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, UserProfile, ProfileUpdateData } from '../types';

// Gemini APIクライアントを初期化
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// 胆嚢摘出後の食事管理の基本原則
const dietaryPrinciples = `
1.  **脂質制限（最重要）**: 1食あたりの脂質は10g以下、1日の総カロリーの20-25%に抑える。飽和脂肪酸（動物性脂肪、バター、ラード）やトランス脂肪酸は避ける。揚げ物、炒め物は極力避ける。
2.  **食物繊維の摂取**: 水溶性食物繊維（海藻、こんにゃく、大麦、果物）と不溶性食物繊維（野菜、きのこ、玄米）をバランス良く摂る。下痢傾向なら水溶性を多めに。
3.  **少量頻回食**: 1日4～6回に分けて食事をすることで消化器への負担を減らす。
4.  **調理法の工夫**: 揚げる・炒めるは避け、「煮る」「蒸す」「焼く」「茹でる」を基本とする。
5.  **避けるべき日本食の例**: 天ぷら、とんかつ、カツ丼、脂の多いラーメン、カレーライス（市販のルーは脂質が多い）、うなぎの蒲焼、脂ののった刺身（トロなど）。
6.  **推奨される日本食の例**: 焼き魚（鮭、サバなど）、煮魚、蒸し鶏、豆腐ハンバーグ、茶碗蒸し、湯豆腐、納豆、味噌汁（具沢山）、おひたし、玄米粥、雑炊。
`;

/**
 * 食事内容をGemini APIで分析し、アドバイスを生成する関数
 * @param mealContent ユーザーが入力した食事内容
 * @param userProfile ユーザーのプロファイル情報
 * @returns 分析結果
 */
export async function analyzeMealWithGemini(mealContent: string, userProfile: UserProfile | null): Promise<AnalysisResult> {
  // ユーザープロファイル情報をプロンプトに追加
  const profileInfo = userProfile ? `
# ユーザーのプロフィール
- 年齢: ${userProfile.age || '未設定'}
- 性別: ${userProfile.gender || '未設定'}
- 体重: ${userProfile.weight ? userProfile.weight + 'kg' : '未設定'}
- 主な症状: ${userProfile.mainSymptoms || '未設定'}
- 目標: ${userProfile.goals || '未設定'}
- 運動習慣: ${userProfile.activityLevel || '未設定'}
` : '';

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        あなたは胆嚢摘出後の患者をサポートする経験豊富な管理栄養士です。
        ユーザーのプロフィールと食事管理の基本原則に基づいて、以下の食事内容を分析してください。
        特にユーザーの症状や目標に合わせて、パーソナライズされたアドバイスを生成してください。

        ${profileInfo}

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
              description: 'もし食事が不適切な場合、より健康的な和食中心の代替メニューを具体的に提案する。適切な場合は「今の食事が素晴らしいです！」などポジティブなメッセージを返す。',
            },
          },
          required: ["score", "fatEstimate", "advice", "alternative"],
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedResult = JSON.parse(jsonText);

    // APIからの応答が期待する型と一致するか検証
    if (
        typeof parsedResult.score === 'string' &&
        (parsedResult.score === 'good' || parsedResult.score === 'warning' || parsedResult.score === 'bad') &&
        typeof parsedResult.fatEstimate === 'number' &&
        typeof parsedResult.advice === 'string' &&
        typeof parsedResult.alternative === 'string'
    ) {
        return parsedResult as AnalysisResult;
    } else {
        console.error("APIからのJSON構造が無効です:", parsedResult);
        throw new Error("APIからのJSON構造が無効です");
    }

  } catch (error) {
    console.error("Geminiでの食事分析エラー:", error);
    throw new Error("食事の分析に失敗しました。もう一度お試しください。");
  }
}

/**
 * ユーザープロファイルの更新情報を基に、AIからアドバイスを生成する関数
 * @param updateData 更新情報
 * @param userProfile 現在のユーザープロファイル
 * @returns AIからのアドバイス
 */
export async function getAdviceForProfileUpdate(updateData: ProfileUpdateData, userProfile: UserProfile): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        あなたは胆嚢摘出後の患者をサポートする経験豊富な管理栄養士です。
        以下のユーザープロファイルと最近の変化を基に、今後の生活や食事に関する簡潔でポジティブなアドバイスを150字以内で生成してください。

        # ユーザープロファイル
        - 年齢: ${userProfile.age || '未設定'}
        - 主な症状: ${userProfile.mainSymptoms || '未設定'}
        - 目標: ${userProfile.goals || '未設定'}

        # 最近の変化
        - 症状の変化: ${updateData.symptomChange}
        - 体重の変動: ${updateData.weightChange}
        - 生活の変化: ${updateData.lifeChange}
        - 医療的な更新: ${updateData.medicalUpdate}

        # 出力
        アドバイスのテキストのみを出力してください。
      `,
    });
    return response.text.trim();
  } catch (error) {
    console.error("プロファイル更新アドバイスの生成エラー:", error);
    return "情報の更新ありがとうございます。引き続き体調に気を付けて、健康的な食生活を心がけましょう。";
  }
}
