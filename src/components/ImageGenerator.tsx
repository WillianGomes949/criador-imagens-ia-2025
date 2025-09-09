"use client";

import { useState } from "react";
import Image from "next/image";

// NOTE: Please replace this with your actual API key
//const API_KEY = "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";
const MAX_IMAGES = 4;

interface Image {
  url: string;
  alt: string;
}

const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState<string>("");
  const [images, setImages] = useState<Image[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const generateImages = async () => {
    setLoading(true);
    setImages([]);
    setError(null);

    if (!prompt.trim()) {
      setError("Por favor, digite uma descrição para gerar as imagens.");
      setLoading(false);
      return;
    }

    const newImages: Image[] = [];

    for (let i = 0; i < MAX_IMAGES; i++) {
      const randomNumber = getRandomNumber(1, 10000);
      const fullPrompt = `${prompt} ${randomNumber}`;

      try {
        const response = await fetch(
          "https://api-inference.huggingface.co/models/prompthero/openjourney-v4",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            //   Authorization: `Bearer ${API_KEY}`,
            },
            body: JSON.stringify({ inputs: fullPrompt }),
          }
        );

        if (!response.ok) {
          throw new Error(`Erro HTTP! status: ${response.status}`);
        }

        const result = await response.blob();
        const imgUrl = URL.createObjectURL(result);

        newImages.push({
          url: imgUrl,
          alt: `art-${i + 1}`,
        });
      } catch (err) {
        console.error("Erro ao gerar imagem:", err);
        setError(`Erro ao gerar imagem ${i + 1}: ${(err as Error).message}`);
        break;
      }
    }

    setImages(newImages);
    setLoading(false);
  };

  const downloadImage = (imgUrl: string, imageNumber: number) => {
    const link = document.createElement("a");
    link.href = imgUrl;
    link.download = `imagem-${imageNumber + 1}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 p-4">
      <div className="bg-slate-800/40 p-8 rounded-lg shadow-lg max-w-2xl w-full">
        <h1 className="text-3xl font-bold text-center text-gray-200 mb-4">
          Gerador de Imagens com IA
        </h1>
        <p className="text-center text-gray-200">
          Escreva seu Prompt para gerar imagens com o poder da Inteligência
          Artificial.
        </p>
        <p className="text-gray-200 leading-relaxed text-justify">
          {" "}
          <br />
          Exemplo:
          <br />A imagem apresenta um homem mais velho, com longa barba e bigode
          brancos. Ele tem uma expressão severa, dando a impressão de um
          indivíduo sábio e experiente. A barba e o bigode do homem são
          proeminentes, aumentando sua aparência distinta. O close-up do rosto
          do homem enfatiza seus traços faciais e a intensidade de seu olhar.{" "}
        </p>
        <div className="space-y-4 flex flex-row mx-0 my-4 gap-4 ">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Digite aqui seu prompt..."
            onKeyDown={(e) => e.key === "Enter" && generateImages()}
            className="justify-center w-full rounded-md outline-none p-2 bg-transparent text-gray-600 border border-gray-700 transition-all duration-300 hover:border-purple-700 focus:border-purple-700 m-0"
          />
          <button
            onClick={generateImages}
            disabled={loading}
            className={`w-auto px-4 py-2 rounded-md font-semibold text-white transition-colors duration-200 border border-gray-700
                        ${
                          loading
                            ? "bg-slate-800 cursor-not-allowed"
                            : " bg-slate-900 hover:bg-purple-900"
                        }`}
          >
            {loading ? "Gerando..." : "Gerar"}
          </button>
        </div>

        {error && (
          <div
            className="mt-4 p-4 text-sm text-red-700 bg-red-100 rounded-lg"
            role="alert"
          >
            {error}
          </div>
        )}

        <div className="mt-8">
          {loading && <p className="text-center text-gray-500">Gerando...</p>}
          <div className="grid grid-cols-2 gap-4">
            {images.map((img, index) => (
              <Image
                key={index}
                src={img.url}
                alt={img.alt}
                onClick={() => downloadImage(img.url, index)}
                className="w-full h-auto rounded-lg shadow-md cursor-pointer hover:scale-105 transition-transform duration-200"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
