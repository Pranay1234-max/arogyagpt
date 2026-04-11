package com.arogya.gpt.util;

import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class SeverityClassifier {
    
    // High severity keywords - require immediate medical attention
    private static final List<String> HIGH_SEVERITY_KEYWORDS = Arrays.asList(
        "chest pain", "heart attack", "stroke", "unconscious", "unresponsive",
        "severe bleeding", "heavy bleeding", "can't breathe", "difficulty breathing",
        "shortness of breath", "suicide", "suicidal", "overdose", "poisoning",
        "severe burn", "broken bone", "fracture", "head injury", "concussion",
        "seizure", "convulsion", "paralysis", "vision loss", "sudden blindness",
        "severe abdominal pain", "coughing blood", "vomiting blood", "blood in stool",
        "severe allergic reaction", "anaphylaxis", "choking", "intense pain",
        "crushing pain", "radiating pain", "numbness in face", "slurred speech",
        "confusion", "disorientation", "high fever", "fever above 103", "severe dehydration",
        "meet a doctor immediately", "consult a doctor immediately", "see a doctor immediately",
        "त्वरित डॉक्टरांना भेटा", "डॉक्टरांचा सल्ला घ्या", "तुरंत डॉक्टर से मिलें", "डॉक्टर को दिखाएं"
    );
    
    // Medium severity keywords - should consult doctor
    private static final List<String> MEDIUM_SEVERITY_KEYWORDS = Arrays.asList(
        "persistent pain", "chronic pain", "fever", "infection", "wound",
        "swelling", "inflammation", "rash", "skin condition", "persistent cough",
        "wheezing", "asthma", "diabetes", "blood pressure", "hypertension",
        "migraine", "severe headache", "dizziness", "vertigo", "nausea",
        "vomiting", "diarrhea", "constipation", "urinary issues", "back pain",
        "joint pain", "muscle pain", "fatigue", "weakness", "loss of appetite",
        "weight loss", "weight gain", "anxiety", "depression", "insomnia",
        "sleep disorder", "allergies", "sinus", "ear infection", "sore throat"
    );
    
    // Low severity keywords - can try home remedies
    private static final List<String> LOW_SEVERITY_KEYWORDS = Arrays.asList(
        "common cold", "runny nose", "stuffy nose", "sneezing", "mild headache",
        "slight fever", "minor cut", "scratch", "bruise", "muscle soreness",
        "stiffness", "dry skin", "chapped lips", "minor burn", "sunburn",
        "indigestion", "acidity", "gas", "bloating", "hiccups", "cough",
        "dry cough", "itching", "dry eyes", "tiredness", "stress",
        "minor insect bite", "hangnail", "bad breath", "body odor"
    );
    
    public String classifySeverity(String message) {
        if (message == null || message.trim().isEmpty()) {
            return "LOW";
        }
        
        String lowerCaseMessage = message.toLowerCase();
        
        // Check for high severity
        for (String keyword : HIGH_SEVERITY_KEYWORDS) {
            if (lowerCaseMessage.contains(keyword)) {
                return "HIGH";
            }
        }
        
        // Check for medium severity
        for (String keyword : MEDIUM_SEVERITY_KEYWORDS) {
            if (lowerCaseMessage.contains(keyword)) {
                return "MEDIUM";
            }
        }
        
        // Check for low severity
        for (String keyword : LOW_SEVERITY_KEYWORDS) {
            if (lowerCaseMessage.contains(keyword)) {
                return "LOW";
            }
        }
        
        // Default to MEDIUM if no keywords matched (safer approach)
        return "MEDIUM";
    }
    
    public boolean isEmergency(String message) {
        return "HIGH".equals(classifySeverity(message));
    }
    
    public String getSeverityDescription(String severityLevel) {
        switch (severityLevel) {
            case "HIGH":
                return "⚠️ URGENT: These symptoms require immediate medical attention. Please consult a doctor or visit the nearest hospital right away.";
            case "MEDIUM":
                return "⚕️ CAUTION: Please consult a healthcare professional if symptoms persist or worsen.";
            case "LOW":
                return "✅ MILD: You may try home remedies, but consult a doctor if symptoms don't improve.";
            default:
                return "Please consult a healthcare professional for proper guidance.";
        }
    }
}