// Frontend AI provider API calls

export interface GenerateRequest {
  provider: string;
  apiKey?: string;
  accessKey?: string;
  secretKey?: string;
  region?: string;
  sessionToken?: string;
  prompt: string;
}

export async function generateWithAI(request: GenerateRequest): Promise<string> {
  const { provider, prompt, apiKey, accessKey, secretKey, region, sessionToken } = request;

  switch (provider) {
    case 'openai':
      return await callOpenAI(prompt, apiKey!);
    case 'claude':
      return await callClaude(prompt, apiKey!);
    case 'gemini':
      return await callGemini(prompt, apiKey!);
    case 'bedrock':
      return await callBedrock(prompt, accessKey!, secretKey!, region!, sessionToken);
    default:
      throw new Error('Invalid provider');
  }
}

async function callOpenAI(prompt: string, apiKey: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      max_tokens: 2200,
      temperature: 0.78,
      messages: [
        {
          role: 'system',
          content: 'You are an elite career coach and cold outreach copywriter. You help software engineers write messages that senior engineers and HRs actually want to respond to.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || 'OpenAI API error');
  }

  return data.choices?.[0]?.message?.content || '';
}

async function callClaude(prompt: string, apiKey: string): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-opus-4-5',
      max_tokens: 2200,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || 'Anthropic API error');
  }

  return data.content?.[0]?.text || '';
}

async function callGemini(prompt: string, apiKey: string): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          maxOutputTokens: 2200,
          temperature: 0.78,
        },
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error?.message || 'Gemini API error');
  }

  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

async function callBedrock(
  prompt: string,
  accessKey: string,
  secretKey: string,
  region: string,
  sessionToken?: string
): Promise<string> {
  const modelId = 'anthropic.claude-3-5-sonnet-20241022-v2:0';
  const path = `/model/${encodeURIComponent(modelId)}/invoke`;
  const url = `https://bedrock-runtime.${region}.amazonaws.com${path}`;
  const body = JSON.stringify({
    anthropic_version: 'bedrock-2023-05-31',
    max_tokens: 2200,
    messages: [{ role: 'user', content: prompt }],
  });

  const encoder = new TextEncoder();

  const hashFn = async (data: string | Uint8Array): Promise<string> => {
    const buffer = typeof data === 'string' ? encoder.encode(data) : data;
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer as BufferSource);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  };

  const hmacFn = async (key: string | ArrayBuffer, data: string): Promise<ArrayBuffer> => {
    const keyBuffer = typeof key === 'string' ? encoder.encode(key) : key;
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyBuffer,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    return crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(data));
  };

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:\-]|\.\d{3}/g, '').slice(0, 15) + 'Z';
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = await hashFn(body);

  const headers: Record<string, string> = {
    'content-type': 'application/json',
    'host': `bedrock-runtime.${region}.amazonaws.com`,
    'x-amz-date': amzDate,
    'x-amz-content-sha256': payloadHash,
  };

  if (sessionToken) {
    headers['x-amz-security-token'] = sessionToken;
  }

  const signedHeaderKeys = Object.keys(headers).sort();
  const canonicalHeaders = signedHeaderKeys.map((k) => `${k}:${headers[k]}`).join('\n') + '\n';
  const signedHeaders = signedHeaderKeys.join(';');
  const canonicalRequest = ['POST', path, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');

  const credentialScope = `${dateStamp}/${region}/bedrock/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    await hashFn(canonicalRequest),
  ].join('\n');

  const kDate = await hmacFn('AWS4' + secretKey, dateStamp);
  const kRegion = await hmacFn(kDate, region);
  const kService = await hmacFn(kRegion, 'bedrock');
  const kSigning = await hmacFn(kService, 'aws4_request');
  const signatureBuffer = await hmacFn(kSigning, stringToSign);
  const signature = Array.from(new Uint8Array(signatureBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  const authorizationHeader = `AWS4-HMAC-SHA256 Credential=${accessKey}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      ...headers,
      'Authorization': authorizationHeader,
    },
    body,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || JSON.stringify(data) || 'Bedrock error');
  }

  return data.content?.[0]?.text || '';
}
