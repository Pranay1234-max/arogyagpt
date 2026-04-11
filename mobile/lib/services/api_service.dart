import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class ApiService {
  // Use 10.0.2.2 for Android Emulator, localhost for iOS Simulator/Web
  // For physical device, use your machine's local IP address
  static const String baseUrl = 'http://localhost:8080/api'; 
  
  static const Map<String, String> _headers = {
    'Content-Type': 'application/json',
  };

  // --- Auth ---

  Future<Map<String, dynamic>> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: _headers,
      body: jsonEncode({'email': email, 'password': password}),
    );
    return _processResponse(response);
  }

  Future<Map<String, dynamic>> register(String fullName, String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/register'),
      headers: _headers,
      body: jsonEncode({'fullName': fullName, 'email': email, 'password': password}),
    );
    return _processResponse(response);
  }

  // --- Chat ---

  Future<Map<String, dynamic>> sendMessage(String message, String sessionId) async {
    final token = await _getToken();
    if (token == null) throw Exception('No token found');

    final response = await http.post(
      Uri.parse('$baseUrl/chat/send'),
      headers: {
        ..._headers,
        'Authorization': 'Bearer $token',
      },
      body: jsonEncode({
        'message': message,
        'sessionId': sessionId,
        // 'image': imageBase64 // Optional, add if needed
      }),
    );
    return _processResponse(response);
  }

  Future<List<dynamic>> getChatHistory() async {
    final token = await _getToken();
    if (token == null) throw Exception('No token found');

    final response = await http.get(
      Uri.parse('$baseUrl/chat/history'),
      headers: {
        ..._headers,
        'Authorization': 'Bearer $token',
      },
    );
    
    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Failed to load chat history');
    }
  }

  // --- Helpers ---

  Future<String?> _getToken() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString('token');
  }

  Map<String, dynamic> _processResponse(http.Response response) {
    final body = jsonDecode(response.body);
    if (response.statusCode >= 200 && response.statusCode < 300) {
      return body;
    } else if (response.statusCode == 401) {
      throw Exception('Unauthorized');
    } else {
      throw Exception(body['message'] ?? 'Something went wrong');
    }
  }
}
