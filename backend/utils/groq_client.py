import os
from groq import Groq
from typing import List, Dict, Any, Optional
from dotenv import load_dotenv

load_dotenv()

class GroqClient:
    def __init__(self):
        self.client = Groq(
            api_key=os.getenv("GROQ_API_KEY")
        )
        self.model = os.getenv("MODEL_NAME", "openai/gpt-oss-20b")
        self.temperature = float(os.getenv("TEMPERATURE", 1))
        self.max_tokens = int(os.getenv("MAX_COMPLETION_TOKENS", 8192))
        self.top_p = float(os.getenv("TOP_P", 1))
        self.reasoning_effort = os.getenv("REASONING_EFFORT", "medium")
    
    async def generate_completion(
        self, 
        messages: List[Dict[str, str]], 
        stream: bool = False,
        custom_temperature: Optional[float] = None
    ) -> str:
        """Generate completion using Groq client"""
        try:
            completion = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=custom_temperature or self.temperature,
                max_completion_tokens=self.max_tokens,
                top_p=self.top_p,
                reasoning_effort=self.reasoning_effort,
                stream=stream,
                stop=None
            )
            
            if stream:
                result = ""
                for chunk in completion:
                    if chunk.choices[0].delta.content:
                        result += chunk.choices[0].delta.content
                return result
            else:
                return completion.choices[0].message.content
        
        except Exception as e:
            raise Exception(f"Groq API error: {str(e)}")
    
    async def generate_structured_response(
        self, 
        system_prompt: str, 
        user_prompt: str,
        context: Optional[str] = None
    ) -> str:
        """Generate structured response with system and user prompts"""
        messages = [
            {"role": "system", "content": system_prompt}
        ]
        
        if context:
            messages.append({"role": "user", "content": f"Context: {context}"})
        
        messages.append({"role": "user", "content": user_prompt})
        
        return await self.generate_completion(messages)

# Global client instance
groq_client = GroqClient()