
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartSuggestions = async (query: string, products: Product[]) => {
  if (!process.env.API_KEY) return [];
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Người dùng đang tìm kiếm: "${query}". Dựa trên danh sách sản phẩm sau (dưới dạng JSON), hãy đề xuất 3 sản phẩm phù hợp nhất và giải thích ngắn gọn lý do bằng tiếng Việt. 
      Sản phẩm: ${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, price: p.price, brand: p.brand })))}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              reason: { type: Type.STRING }
            }
          }
        }
      }
    });
    
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("AI Search Error:", error);
    return [];
  }
};

export const getProductAssistant = async (message: string, currentProduct?: Product) => {
  const context = currentProduct 
    ? `Bạn là trợ lý bán hàng chuyên nghiệp tại TechCam. Khách hàng đang xem: ${currentProduct.name}. Thông số: ${JSON.stringify(currentProduct.specs)}.`
    : `Bạn là trợ lý bán hàng chuyên nghiệp tại cửa hàng công nghệ TechCam. Bạn am hiểu về Laptop, Camera và Linh kiện PC.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: message,
    config: {
      systemInstruction: `${context} Trả lời ngắn gọn, thân thiện bằng tiếng Việt. Tư vấn cho khách hàng chọn mua sản phẩm phù hợp.`
    }
  });

  return response.text;
};
