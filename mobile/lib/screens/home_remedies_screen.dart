import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../theme/app_theme.dart';

class HomeRemediesScreen extends StatefulWidget {
  const HomeRemediesScreen({super.key});

  @override
  State<HomeRemediesScreen> createState() => _HomeRemediesScreenState();
}

class _HomeRemediesScreenState extends State<HomeRemediesScreen> {
  // Simple state for expanded cards (mocking functionality)
  final Set<int> _expandedCards = {};
  final Set<int> _favorites = {};

  void _toggleExpanded(int index) {
    setState(() {
      if (_expandedCards.contains(index)) {
        _expandedCards.remove(index);
      } else {
        _expandedCards.add(index);
      }
    });
  }

  void _toggleFavorite(int index) {
    setState(() {
      if (_favorites.contains(index)) {
        _favorites.remove(index);
      } else {
        _favorites.add(index);
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8FCFA), // Very light mint/white
      body: SafeArea(
        bottom: false,
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(24, 60, 24, 120), // Bottom padding for docked nav
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              Text(
                "Home Remedies",
                style: GoogleFonts.poppins(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  color: const Color(0xFF0F172A),
                ),
              ).animate().fadeIn().slideX(),
              const SizedBox(height: 4),
              Text(
                "Natural healing solutions",
                style: GoogleFonts.inter(
                  fontSize: 16,
                  color: const Color(0xFF64748B),
                ),
              ).animate().fadeIn(delay: 200.ms).slideX(),
              
              const SizedBox(height: 32),

              // Remedy Cards
              _buildRemedyCard(
                index: 0,
                title: "Herbal Tea Therapy",
                description: "Soothing herbal teas can help reduce inflammation and boost immunity.",
                icon: Icons.coffee_rounded, // Tea cup-ish
                tags: ["Anti-inflammatory", "Boosts immunity"],
                gradientColors: [const Color(0xFF10B981), const Color(0xFF34D399)],
                delay: 300,
              ),
              const SizedBox(height: 20),
              _buildRemedyCard(
                index: 1,
                title: "Steam Inhalation",
                description: "Clear nasal passages and relieve congestion naturally.",
                icon: Icons.air_rounded,
                tags: ["Clears sinuses", "Relieves congestion"],
                gradientColors: [const Color(0xFF059669), const Color(0xFF10B981)],
                delay: 400,
              ),
              const SizedBox(height: 20),
              _buildRemedyCard(
                index: 2,
                title: "Hydration Boost",
                description: "Proper hydration is essential for recovery and maintaining body temp.",
                icon: Icons.water_drop_rounded,
                tags: ["Flushes toxins", "Maintains body temp"],
                gradientColors: [const Color(0xFF0F766E), const Color(0xFF14B8A6)],
                delay: 500,
              ),
               const SizedBox(height: 20),
               _buildRemedyCard(
                index: 3,
                title: "Honey & Ginger",
                description: "A powerful combination to soothe sore throats and suppress coughs.",
                icon: Icons.medication_liquid_rounded,
                tags: ["Soothes throat", "Natural antibiotic"],
                gradientColors: [const Color(0xFFD97706), const Color(0xFFF59E0B)],
                delay: 600,
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildRemedyCard({
    required int index,
    required String title,
    required String description,
    required IconData icon,
    required List<String> tags,
    required List<Color> gradientColors,
    required int delay,
  }) {
    bool isExpanded = _expandedCards.contains(index);
    bool isFav = _favorites.contains(index);

    return AnimatedContainer(
      duration: 300.ms,
      curve: Curves.easeOut,
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(22),
        boxShadow: [
          BoxShadow(
            color: const Color(0xFF10B981).withOpacity(0.08), // Mint shadow
            blurRadius: 20,
            offset: const Offset(0, 8),
          ),
        ],
        border: Border.all(
          color: const Color(0xFF10B981).withOpacity(0.1),
          width: 1,
        ),
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: () => _toggleExpanded(index),
          borderRadius: BorderRadius.circular(22),
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // Icon
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          colors: gradientColors,
                          begin: Alignment.topLeft,
                          end: Alignment.bottomRight,
                        ),
                        shape: BoxShape.circle,
                        boxShadow: [
                            BoxShadow(
                                color: gradientColors.last.withOpacity(0.3),
                                blurRadius: 8,
                                offset: const Offset(0,4)
                            )
                        ]
                      ),
                      child: Icon(icon, color: Colors.white, size: 24),
                    ),
                    const SizedBox(width: 16),
                    // Title & Description
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            title,
                            style: GoogleFonts.poppins(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                              color: const Color(0xFF0F172A),
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            description,
                            style: GoogleFonts.inter(
                              fontSize: 13,
                              color: const Color(0xFF64748B),
                              height: 1.4,
                            ),
                          ),
                        ],
                      ),
                    ),
                    // Actions
                    Column(
                      children: [
                        IconButton(
                          onPressed: () => _toggleFavorite(index),
                          icon: Icon(
                            isFav ? Icons.favorite_rounded : Icons.favorite_border_rounded,
                            color: isFav ? const Color(0xFFEF4444) : Colors.grey.shade400,
                            size: 20,
                          ),
                          padding: EdgeInsets.zero,
                          constraints: const BoxConstraints(),
                          style: IconButton.styleFrom(tapTargetSize: MaterialTapTargetSize.shrinkWrap),
                        ).animate(target: isFav ? 1 : 0).scale(begin: const Offset(1,1), end: const Offset(1.2,1.2), duration: 200.ms, curve: Curves.bounceOut),
                        const SizedBox(height: 12),
                        Icon(
                          isExpanded ? Icons.keyboard_arrow_up_rounded : Icons.keyboard_arrow_down_rounded,
                          color: Colors.grey.shade400,
                          size: 20,
                        ),
                      ],
                    ),
                  ],
                ),
                
                // Tags (Always visible or toggle? Request says "below description". Let's show them always)
                const SizedBox(height: 16),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: tags.map((tag) => Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: const Color(0xFFECFDF5), // Pastel green
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: const Color(0xFFD1FAE5)),
                    ),
                    child: Text(
                      tag,
                      style: GoogleFonts.inter(
                        fontSize: 11,
                        fontWeight: FontWeight.w600,
                        color: const Color(0xFF047857), // Darker green text
                      ),
                    ),
                  ).animate().scale(delay: (delay + 100).ms)).toList(),
                ),

                // Expanded Details (Mocking deeper content)
                AnimatedCrossFade(
                  firstChild: const SizedBox.shrink(),
                  secondChild: Padding(
                    padding: const EdgeInsets.only(top: 16),
                    child: Container(
                        padding: const EdgeInsets.all(12),
                        width: double.infinity,
                        decoration: BoxDecoration(
                            color: Colors.grey.shade50,
                            borderRadius: BorderRadius.circular(12)
                        ),
                        child: Text(
                            "Tap for detailed steps on preparation and usage...",
                            style: GoogleFonts.inter(fontSize: 12, fontStyle: FontStyle.italic, color: Colors.grey)
                        )
                    ),
                  ),
                  crossFadeState: isExpanded ? CrossFadeState.showSecond : CrossFadeState.showFirst,
                  duration: 200.ms,
                ),
              ],
            ),
          ),
        ),
      ),
    ).animate().fadeIn(delay: delay.ms).slideY(begin: 0.1, end: 0);
  }
}
