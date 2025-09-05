import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const form = document.getElementById('image-generator-form') as HTMLFormElement;
const promptInput = document.getElementById('prompt-input') as HTMLInputElement;
const generateBtn = document.getElementById('generate-btn') as HTMLButtonElement;
const imageContainer = document.getElementById('image-container');
const loadingSpinner = document.getElementById('loading-spinner');
const errorMessage = document.getElementById('error-message');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!promptInput.value || !imageContainer || !loadingSpinner || !errorMessage || !generateBtn) {
        return;
    }

    const prompt = promptInput.value;
    
    // UI updates for loading state
    generateBtn.disabled = true;
    imageContainer.innerHTML = '';
    errorMessage.style.display = 'none';
    loadingSpinner.style.display = 'block';

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
            const imgElement = document.createElement('img');
            imgElement.src = imageUrl;
            imgElement.alt = `AI generated image for: ${prompt}`;
            imageContainer.appendChild(imgElement);
        } else {
            throw new Error('No images were generated. Please try a different prompt.');
        }

    } catch (error) {
        console.error(error);
        const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
        errorMessage.textContent = `Error: ${message}`;
        errorMessage.style.display = 'block';
    } finally {
        // UI updates to end loading state
        loadingSpinner.style.display = 'none';
        generateBtn.disabled = false;
    }
});