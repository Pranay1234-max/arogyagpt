class User {
  final String email;
  final String fullName;
  final String token;

  User({required this.email, required this.fullName, required this.token});

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      email: json['email'] ?? '',
      fullName: json['fullName'] ?? '',
      token: json['token'] ?? '',
    );
  }
}
