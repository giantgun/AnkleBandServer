import { NextFunction, Request, Response } from "express";
import dotenv from "dotenv";
import { ElevenLabsClient, play } from "@elevenlabs/elevenlabs-js";
import fs from "fs";
import { v4 as uuid } from "uuid";
import ffmpeg from "fluent-ffmpeg";
import path from "path";

dotenv.config();

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || "";
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || "";
const client = new ElevenLabsClient({ apiKey: ELEVENLABS_API_KEY });

const saveWebStreamToFileManual = async (
  webStream: ReadableStream<Uint8Array>,
  filePath: string,
) => {
  const writer = fs.createWriteStream(filePath);
  const reader = webStream.getReader();

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      writer.write(value);
    }
  } finally {
    writer.end();
    reader.releaseLock();
  }
};

const createAudioFileFromText = async (text: string): Promise<string> => {
  return new Promise<string>(async (resolve, reject) => {
    try {
      const audio = await client.textToSpeech.convert("JBFqnCBsd6RMkjVDRZzb", {
        modelId: "eleven_multilingual_v2",
        text,
        outputFormat: "mp3_44100_128",
        // Optional voice settings that allow you to customize the output
        voiceSettings: {
          stability: 0,
          similarityBoost: 0,
          useSpeakerBoost: true,
          speed: 1.0,
        },
      });
      const fileName = `current.mp3`;
      await saveWebStreamToFileManual(audio, fileName);
      console.log("Audio file created:", fileName);
      return resolve(fileName);
    } catch (error) {
      reject(error);
    }
  });
};

const convertMp3ToPcm = (inputPath: string, outputPath: string) => {
  ffmpeg(inputPath)
    .toFormat("s16le") // PCM signed 16-bit little-endian
    .audioCodec("pcm_s16le") // Specify PCM codec
    .audioFrequency(44100) 
    .audioChannels(1)
    .save(outputPath)
    .on("end", () => {
      console.log("Conversion finished successfully!");
    })
    .on("error", (err) => {
      console.error("Error during conversion:", err);
    });
};

export async function get_text_description(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<any> {
  try {
    const base64Image = req.base64Image;
    const mimetype = req.mimetype;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-4o",
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: "briefly mention what is in this image for a blind person, state if outdoor or indoor?",
                },
                {
                  type: "image_url",
                  image_url: {
                    url: `data:image/${mimetype};base64,${base64Image}`,
                  },
                },
              ],
            },
          ],
        }),
      },
    );

    const textResponse = await response.json();
    console.log("textResponse", textResponse.choices[0].message.content);

    await createAudioFileFromText(textResponse.choices[0].message.content);
    convertMp3ToPcm("current.mp3", "current.pcm");
    console.log("Audio file created successfully.");
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
  }
}
