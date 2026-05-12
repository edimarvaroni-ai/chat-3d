# Solução do Erro: `ai.getGenerativeModel is not a function`

## Problema Identificado

Na versão atual do `@google/genai` (v2+), a API mudou:
- ❌ **ANTIGO (v1)**: `ai.getGenerativeModel()` + `model.generateContent()`
- ✅ **NOVO (v2+)**: `ai.models.generateContent()` diretamente

## Correções Aplicadas

### 1. Sintaxe Correta (v2+)

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

// NÃO use: ai.getGenerativeModel()
// USE: ai.models.generateContent()
const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: contents,
    systemInstruction: systemInstruction,
});

// Acesso ao texto:
const answer = result.text;  // <-- PROPRIEDADE, não método
```

### 2. Estrutura da Resposta

```javascript
// result é um GenerateContentResponse
// ✅ CORRETO:
const answer = result.text;  // getter property

// ❌ INCORRETO:
const answer = result.text();  // não é uma função
const answer = result.response.text;  // não existe response aninhado
```

### 3. Histórico da Conversa

```javascript
const contents = [
    ...history,  // array de { role, parts: [{text}] }
    {
        role: "user",
        parts: [{ text: userMessage }],
    },
];
```

## Verificação

Execute para testar a instalação:

```bash
npm list @google/genai
```

Deve retornar versão `^3.0.0` ou superior.

Se estiver em versão antiga (v1.x), atualize:

```bash
npm install @google/genai@latest
```

## Referência

- [Docs oficiais](https://ai.google.dev/gemini-api/docs/generate?hl=pt-br)
- Classe `GoogleGenAI` → método `models` → `generateContent()`
- Retorna `GenerateContentResponse` com getter `.text`
