import type { CallLogItem } from "../types";

export async function requestAI(payload: Record<string, unknown>, timeout = 30000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch('/api/ai', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload), signal: controller.signal
    });
    if (!response.ok) throw new Error('AI unavailable');
    const data = await response.json();
    if (typeof data.text !== 'string' || !data.text.trim()) throw new Error('Invalid response');
    return data.text;
  } finally { clearTimeout(timer); }
}
export const sanitizeInput = (input: string): string => {
  return input.replace(/<[^>]*>/g, "");
};


export const fileToBase64 = (file: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            // Remove the Data-URI prefix (e.g. "data:image/png;base64,")
            const base64 = result.split(',')[1];
            resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};


export const analyzeConversationContext = (text: string, isKnownContact: boolean): { scoreIncrease: number, keywordsFound: string[] } => {
    const lowerText = text.toLowerCase();
    
    // Keywords Dictionary with Weights
    const riskMap: Record<string, number> = {
        "công an": 20,
        "điều tra": 20,
        "tài khoản": 15,
        "chuyển tiền": 25,
        "chuyển khoản": 25,
        "rửa tiền": 30,
        "bí mật": 15,
        "tạm giữ": 20,
        "nâng cấp sim": 25,
        "khóa": 10,
        "mã otp": 30,
        "mật khẩu": 30
    };

    const safeMap: Record<string, number> = {
        "shipper": -10,
        "giao hàng": -10,
        "đơn hàng": -5,
        "shopee": -5,
        "lazada": -5,
        "tiki": -5,
        "lấy hàng": -5
    };

    let score = 0;
    const found: string[] = [];

    // Check Risk Words
    for (const [word, weight] of Object.entries(riskMap)) {
        if (lowerText.includes(word)) {
            score += weight;
            found.push(word);
        }
    }

    // Check Safe Words (Reduce risk)
    for (const [word, weight] of Object.entries(safeMap)) {
        if (lowerText.includes(word)) {
            score += weight; // weight is negative
        }
    }

    // Heuristics
    if (isKnownContact) {
        score = Math.floor(score * 0.2); // Reduce risk impact by 80%
    }

    return {
        scoreIncrease: Math.max(-10, score), // Allow minimal reduction but mostly increase
        keywordsFound: found
    };
};


export async function analyzeMediaDeepfake(file: File, _type: 'image' | 'audio' | 'video'): Promise<{ explanation: string }> {
  if (file.size > 5 * 1024 * 1024) throw new Error('File exceeds 5 MB');
  const data = await fileToBase64(file);
  return { explanation: await requestAI({ kind: 'media', mimeType: file.type, data }, 60000) };
}

export async function analyzeMessageRisk(message: string): Promise<{result: 'safe' | 'suspicious' | 'scam'; explanation: string}> {
  const cleanInput = sanitizeInput(message);
  try {
    const text = await requestAI({ kind: 'message', text: cleanInput }, 12000);
    const match = text.trim().match(/^(SCAM|SUSPICIOUS|SAFE)\s*\|\s*([\s\S]+)$/i);
    if (!match) throw new Error('Unexpected classification');
    return { result: match[1].toLowerCase() as 'safe' | 'suspicious' | 'scam', explanation: match[2].trim() + ' (Nhận định AI, chưa xác minh.)' };
  } catch {
    const flagged = /(chuyển tiền|cấp cứu|trúng thưởng|mật khẩu|otp|tài khoản ngân hàng|nâng cấp sim|khóa tài khoản|gấp|ngay lập tức)/i.test(cleanInput);
    return { result: 'suspicious', explanation: flagged
      ? 'Ngoại tuyến: có từ khóa đáng lưu ý. Hãy xác minh qua kênh độc lập.'
      : 'Ngoại tuyến: không đủ bằng chứng để xác minh an toàn. Hãy kiểm tra người gửi.' };
  }
}
export const analyzeCallRisk = async (call: CallLogItem): Promise<{
    riskScore: number;
    explanation: string;
}> => {
    let fallbackScore = 10;
    let fallbackExp = "Điểm quy tắc minh họa, chưa xác minh.";
    
    if (!call.contactName) {
        if (call.duration < 10) { 
            fallbackScore = 75;
            fallbackExp = "Số lạ, gọi quá ngắn (Nháy máy).";
        } else if (call.duration >= 300) { 
            fallbackScore = 65;
            fallbackExp = "Số lạ, gọi rất lâu. Cần cảnh giác lừa đảo dàn dựng.";
        } else { 
            fallbackScore = 40;
            fallbackExp = "Số lạ, cần xác minh.";
        }
    } else {
        fallbackScore = 5;
        fallbackExp = "Người quen trong danh bạ.";
    }

    return {
        riskScore: fallbackScore,
        explanation: fallbackExp
    };
};
