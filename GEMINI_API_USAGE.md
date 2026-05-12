# Teste da API Gemini

Este arquivo demonstra a sintaxe correta da API Google GenAI v2.

## Importação (ES Modules)

```javascript
import { GoogleGenAI } from "@google/genai";
```

## Inicialização

```javascript
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});
```

## Método CORRETO ( versão atual )

```javascript
const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview", // ou outro modelo
    contents: [
        {
            role: "user",
            parts: [{ text: "Sua mensagem aqui" }]
        }
    ],
    systemInstruction: `Instruções do sistema...`,
});
```

## Método INCORRETO (versões antigas)

```javascript
// NÃO FUNCIONA na versão atual:
const model = ai.getGenerativeModel({ model: "..." });
const response = await model.generateContent({...});
```

## Instalação

```bash
npm install @google/genai dotenv express
```

## Notas importantes:
- Sempre use `ai.models.generateContent()` diretamente
- Não use `getGenerativeModel()` - método removido na versão mais recente
- O parâmetro `systemInstruction` vai no nível raiz do objeto de configuração
- `contents` espera array de objetos com `role` e `parts`
