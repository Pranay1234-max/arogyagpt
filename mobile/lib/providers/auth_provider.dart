import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/user.dart';
import '../services/api_service.dart';

class AuthProvider with ChangeNotifier {
  User? _user;
  bool _isLoading = false;
  final ApiService _apiService = ApiService();

  User? get user => _user;
  bool get isLoading => _isLoading;
  bool get isAuthenticated => _user != null;

  Future<void> login(String email, String password) async {
    _isLoading = true;
    notifyListeners();

    try {
      final response = await _apiService.login(email, password);
      
      if (response['success'] == true) {
        _user = User(
          email: response['email'] ?? email,
          fullName: response['fullName'] ?? 'User',
          token: response['token'],
        );
        
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('token', _user!.token);
        await prefs.setString('user_email', _user!.email);
        await prefs.setString('user_name', _user!.fullName);
      }
    } catch (e) {
      rethrow;
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> register(String fullName, String email, String password) async {
    _isLoading = true;
    notifyListeners();

    try {
      final response = await _apiService.register(fullName, email, password);
      if (response['success'] != true) {
        throw Exception(response['message'] ?? 'Registration failed');
      }

      // Auto-login after successful registration
      await login(email, password);
    } catch (e) {
      rethrow;
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> logout() async {
    _user = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
    notifyListeners();
  }

  Future<bool> tryAutoLogin() async {
    final prefs = await SharedPreferences.getInstance();
    if (!prefs.containsKey('token')) return false;

    final token = prefs.getString('token')!;
    final email = prefs.getString('user_email') ?? '';
    final fullName = prefs.getString('user_name') ?? '';
    
    // In a real app, verify token validity with backend here
    _user = User(email: email, fullName: fullName, token: token);
    notifyListeners();
    return true;
  }
}
