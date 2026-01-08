
import { GoogleGenAI, Type } from "@google/genai";
import { Student, Payment, Attendance, Group } from '../types';

export const analyzeDataWithAI = async (
  students: Student[],
  payments: Payment[],
  groups: Group[],
  attendance: Attendance[]
): Promise<string> => {
  // Always use the named parameter apiKey from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Quyidagi o'quv markazi ma'lumotlarini tahlil qiling va o'zbek tilida qisqacha hisobot bering:
    1. O'quvchilar soni: ${students.length}
    2. Guruhlar soni: ${groups.length}
    3. Umumiy to'lovlar summasi: ${payments.reduce((sum, p) => sum + p.amount, 0)} so'm
    4. Oxirgi 10 ta davomat holati: ${attendance.slice(-10).map(a => a.status).join(', ')}

    Iltimos, o'sish dinamikasi, muammoli jihatlar (masalan, qarzdorlik yoki davomat pastligi) va takliflar bering.
  `;

  try {
    // Calling generateContent with the model name 'gemini-3-flash-preview' directly
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ text: prompt }] }],
    });
    // Accessing the .text property directly as per the latest SDK spec
    return response.text || "AI tahlilini yuklashda xatolik yuz berdi.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI xizmati hozirda mavjud emas.";
  }
};
