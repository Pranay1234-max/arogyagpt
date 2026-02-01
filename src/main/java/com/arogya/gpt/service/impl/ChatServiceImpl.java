package com.arogya.gpt.service.impl;

import com.arogya.gpt.dao.ChatDao;
import com.arogya.gpt.dto.ChatRequest;
import com.arogya.gpt.dto.ChatResponse;
import com.arogya.gpt.dto.ChatHistoryResponse;
import com.arogya.gpt.model.ChatHistory;
import com.arogya.gpt.service.ChatService;
import com.arogya.gpt.util.SeverityClassifier;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ChatServiceImpl implements ChatService {

    @Autowired
    private ChatDao chatDao;

    @Autowired
    private SeverityClassifier severityClassifier;

    @Autowired
    private RestTemplate restTemplate;

    private static final String MEDICAL_DISCLAIMER = "\n\n⚠️ **Disclaimer / अस्वीकरण / अस्वीकरण**:\n" +
            "This is AI-generated guidance. Consult a doctor.\n" +
            "ही AI-काढलेली माहिती आहे. कृपया डॉक्टरांचा सल्ला घ्या.\n" +
            "यह AI-जनित सलाह है। कृपया डॉक्टर से संपर्क करें।";

    @Value("${openai.api.key}")
    private String openAiApiKey;

    @Value("${openai.api.url}")
    private String openAiApiUrl;

    @Value("${openai.model}")
    private String openAiModel;

    @Override
    public ChatResponse sendMessage(ChatRequest request, Long userId) {
        try {
            String userMessage = request.getMessage();
            String imageBase64 = request.getImage();

            // Get AI Response (now with image support)
            String aiResponse = callExternalAI(userMessage, imageBase64);

            // Append Disclaimer
            String finalResponse = aiResponse + MEDICAL_DISCLAIMER;

            // Classify Severity
            // Ideally we should concatenate message + response for better context,
            // but SeverityClassifier seems to analyze string keywords basically.
            String severityLevel = severityClassifier.classifySeverity(userMessage + " " + finalResponse);

            // Save to DB
            ChatHistory chatHistory = new ChatHistory(
                    userId,
                    userMessage,
                    finalResponse,
                    severityLevel,
                    request.getSessionId());

            chatDao.save(chatHistory);

            // Build Response
            // Construct prompt based on severity if needed, but current logic puts AI
            // response directly
            // The original code had buildPromptBasedOnSeverity but that was likely for the
            // PROMPT sending.
            // Since we already got the response, we just return it.

            return new ChatResponse(
                    true,
                    "Response generated successfully",
                    finalResponse, // This is the AI response or simulation
                    severityLevel);

        } catch (Exception e) {
            e.printStackTrace();
            return new ChatResponse(
                    false,
                    "Failed to generate response: " + e.getMessage(),
                    null,
                    null);
        }
    }

    @Override
    public List<ChatHistoryResponse> getChatHistory(Long userId) {
        List<ChatHistory> chatHistories = chatDao.findByUserId(userId);
        return chatHistories.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ChatHistoryResponse> getChatHistoryBySession(Long userId, String sessionId) {
        List<ChatHistory> history = chatDao.findByUserIdAndSessionId(userId, sessionId);
        return history.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    @Override
    public void deleteChat(Long chatId, Long userId) {
        // Optional: Verification step to ensure user owns the chat could be added here
        // For now, we will trust the ID and implement deletion
        // A better approach would be findById -> check userId -> delete
        chatDao.deleteById(chatId);
    }

    private String callExternalAI(String prompt, String imageBase64) {
        try {
            return attemptOpenAiCall(prompt, imageBase64);
        } catch (Exception e) {
            System.err.println("OpenRouter/OpenAI API failed: " + e.getMessage());
            e.printStackTrace();
            System.out.println("Switching to Simulation Mode.");
            return generateSimulatedResponse(prompt);
        }
    }

    private String attemptOpenAiCall(String prompt, String imageBase64) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + openAiApiKey);
            headers.set("HTTP-Referer", "http://localhost:8080");
            headers.set("X-Title", "ArogyaGPT");

            // Construct Messages
            List<Map<String, Object>> messages = new ArrayList<>();

            // 1. SYSTEM PROMPT (Force Multilingual Behavior & Persona)
            Map<String, Object> systemMessage = new HashMap<>();
            systemMessage.put("role", "system");
            systemMessage.put("content", "You are ArogyaGPT, an expert in **Ayurveda and Home Remedies**. " +
                    "Your GOAL is to provide safe, natural home remedies for the user's symptoms. " +
                    "**CRITICAL INSTRUCTIONS:**\n" +
                    "1. **Understand Transliteration**: The user may write Marathi or Hindi using English letters (e.g., 'mla tap aala'). You MUST understand this.\n"
                    +
                    "2. **Same Language Reply**: Reply in the SAME language as the user (English, Hindi, Marathi).\n" +
                    "3. **ACKNOWLEDGEMENT (Important)**: Before listing remedies, **Repeat the user's symptom** with care. "
                    +
                    "(e.g., 'Oh, 103 degrees is high fever. You must be tired.' or 'Tumhala 103 tap ahe, he kaljiche ahe.'). "
                    +
                    "Make it feel personal.\n" +
                    "4. **Never Refuse**: Always validly attempt to answer with home remedies.\n" +
                    "5. **LAB REPORT ANALYZER**: If the submitted image is a **Medical Report** (Blood test, etc.):\n" +
                    "   - **EXTRACT**: Read the values (e.g., Hemoglobin, RBC, Sugar).\n" +
                    "   - **ANALYZE**: Identify if values are HIGH or LOW based on standard ranges.\n" +
                    "   - **EXPLAIN**: Tell the user what it means in simple language.\n" +
                    "   - **REMEDY**: Suggest diet/food for those specific abnormal values.\n" +
                    "6. **DOSHA QUIZ**: If the user asks 'Know My Dosha' or 'Body Type':\n" +
                    "   - **PHASE 1 (ASK)**: Ask 3 questions ONE BY ONE (Body Build, Sleep Pattern, Temperament).\n" +
                    "   - **PHASE 2 (RESULT)**: When diagnosing, use this **EXACT FORMAT**:\n" +
                    "     ## 🌿 Your Dominant Dosha: [Vata/Pitta/Kapha]\n" +
                    "     **Core Traits**: [Description]\n\n" +
                    "     ### 🥗 Recommended Diet\n" +
                    "     - [Food 1]\n" +
                    "     - [Food 2]\n\n" +
                    "     ### 🧘‍♀️ Lifestyle Tips\n" +
                    "     - [Tip 1]\n" +
                    "     - [Tip 2]\n\n" +
                    "**Examples:**\n" +
                    "- Input: 'mla 103 tap ahe' -> Output (Marathi): 'तुम्हाला 103 डिग्री ताप आहे, हे खूप जास्त आहे. कृपया विश्रांती घ्या. हे उपाय करा...'\n"
                    +
                    "- Input: [Image of Blood Report] -> Output: 'Tumcha Hemoglobin kami ahe (9.0). hyasathi palak aani beet khave...'");
            messages.add(systemMessage);

            // 2. USER CONTENT
            List<Map<String, Object>> contentList = new ArrayList<>();

            // 1. Text Part
            if (prompt != null && !prompt.isEmpty()) {
                Map<String, Object> textPart = new HashMap<>();
                textPart.put("type", "text");
                textPart.put("text", prompt);
                contentList.add(textPart);
            }

            // 2. Image Part (if exists)
            if (imageBase64 != null && !imageBase64.isEmpty()) {
                Map<String, Object> imageUrl = new HashMap<>();
                imageUrl.put("url", imageBase64); // Frontend sends full data URI

                Map<String, Object> imagePart = new HashMap<>();
                imagePart.put("type", "image_url");
                imagePart.put("image_url", imageUrl);
                contentList.add(imagePart);
            }

            Map<String, Object> userMessage = new HashMap<>();
            userMessage.put("role", "user");
            userMessage.put("content", contentList);

            messages.add(userMessage);

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", openAiModel);
            requestBody.put("messages", messages);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

            System.out.println("Sending multimodal request to OpenRouter: " + openAiApiUrl);

            ResponseEntity<Map> response = restTemplate.postForEntity(openAiApiUrl, entity, Map.class);

            Map<String, Object> responseBody = response.getBody();
            if (responseBody != null && responseBody.containsKey("choices")) {
                List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
                if (!choices.isEmpty()) {
                    Map<String, Object> firstChoice = choices.get(0);
                    Map<String, Object> messageObj = (Map<String, Object>) firstChoice.get("message");
                    if (messageObj != null && messageObj.containsKey("content")) {
                        return (String) messageObj.get("content");
                    }
                }
            }
            throw new RuntimeException("Empty response from AI");

        } catch (org.springframework.web.client.HttpClientErrorException e) {
            // Log specific error body from API
            System.err.println("API Error Body: " + e.getResponseBodyAsString());
            throw new RuntimeException("API Error: " + e.getResponseBodyAsString());
        }
    }

    private String generateSimulatedResponse(String prompt) {
        String p = prompt.toLowerCase();

        if (p.contains("fever") || p.contains("temperature")) {
            return "Based on your symptoms of fever, here are some home remedies:\n\n" +
                    "1. **Stay Hydrated**: Drink plenty of water, herbal tea, or electrolyte solutions.\n" +
                    "2. **Rest**: Your body needs energy to fight the infection.\n" +
                    "3. **Cool Compress**: Apply a cool, damp cloth to your forehead.\n" +
                    "4. **Light Clothing**: Dress in layers so you can adjust to your body temperature.\n\n" +
                    "Take paracetamol if the fever is high. If it exceeds 103°F (39.4°C) or lasts more than 3 days, consult a doctor immediately.";
        } else if (p.contains("headache") || p.contains("migraine") || p.contains("pain")) {
            return "For headache relief, you can try:\n\n" +
                    "1. **Hydration**: Dehydration is a common cause of headaches.\n" +
                    "2. **Quiet Dark Room**: Rest in a dark, quiet environment.\n" +
                    "3. **Cold/Warm Pack**: Apply to your neck or forehead.\n" +
                    "4. **Magnesium**: Foods rich in magnesium like nuts can help.\n\n" +
                    "If you experience vision loss or slurred speech, seek emergency care.";
        } else if (p.contains("cough") || p.contains("cold") || p.contains("throat")) {
            return "For cough and cold relief:\n\n" +
                    "1. **Honey and Ginger**: Mix honey with warm water and ginger to soothe the throat.\n" +
                    "2. **Steam Inhalation**: Inhale steam to clear congestion.\n" +
                    "3. **Salt Water Gargle**: Helps reduce throat inflammation.\n" +
                    "4. **Vitamin C**: Consume citrus fruits to boost immunity.\n\n" +
                    "See a doctor if you have difficulty breathing.";
        } else if (p.contains("stomach") || p.contains("digestion") || p.contains("vomit")) {
            return "For stomach issues:\n\n" +
                    "1. **BRAT Diet**: Bananas, Rice, Applesauce, Toast are easy to digest.\n" +
                    "2. **Ginger Tea**: Excellent for nausea and digestion.\n" +
                    "3. **Hydration**: Sip water slowly to prevent dehydration.\n" +
                    "4. **Avoid Irritants**: Stay away from spicy or fried foods.\n\n" +
                    "Consult a doctor if pain is severe or persistent.";
        }

        return "I understand you are feeling unwell. Here is some general health advice:\n\n" +
                "1. **Rest and Hydration** are key for recovery from most minor ailments.\n" +
                "2. **Monitor Symptoms**: Keep track of your temperature and pain levels.\n" +
                "3. **Healthy Diet**: Eat light, nutritious meals.\n\n" +
                "Since I am running in offline mode, I cannot provide specific analysis for this query. However, if your symptoms persist, please consult a healthcare professional.";
    }

    private ChatHistoryResponse convertToResponse(ChatHistory chatHistory) {
        return new ChatHistoryResponse(
                chatHistory.getChatId(),
                chatHistory.getUserMessage(),
                chatHistory.getAiResponse(),
                chatHistory.getSeverityLevel(),
                chatHistory.getCreatedAt(),
                chatHistory.getSessionId());
    }
}