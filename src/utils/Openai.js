// import OpenAI from 'openai';
import { GoogleGenAI } from "@google/genai";
import { OPENAI_KEY } from './constant';

const GoogleGenAIS = new GoogleGenAI({
  apiKey: OPENAI_KEY,
  dangerouslyAllowBrowser: true 
});

export default GoogleGenAIS;
