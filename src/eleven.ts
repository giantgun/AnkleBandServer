import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import dotenv from "dotenv";

dotenv.config();

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || "";
const client = new ElevenLabsClient({ apiKey: ELEVENLABS_API_KEY });

client.textToSpeech
  .convert("JBFqnCBsd6RMkjVDRZzb", {
    outputFormat: "pcm_16000",
    text: "textResponse",
    modelId: "eleven_multilingual_v2",
  })
  .then((audioFile) => {
    console.log(audioFile);
  });
